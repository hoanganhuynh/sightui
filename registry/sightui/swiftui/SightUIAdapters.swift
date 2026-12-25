import Foundation

nonisolated public struct DetectionFormatError: LocalizedError, Equatable {
    public var path: String
    public var message: String
    public var errorDescription: String? { "\(path): \(message)" }
}

/// Coordinate space of the model output.
nonisolated public enum SourceSpace: Sendable {
    case pixels(width: Double, height: Double)
    case normalized
}

nonisolated extension [Detection] {
    /// Reads the JSON of Ultralytics YOLO `result.summary()`, including rotated boxes.
    public init(ultralytics json: Data, space: SourceSpace) throws {
        let rows = try decodeRows([UltralyticsRow].self, from: json)
        self = try rows.enumerated().compactMap { index, row in
            let box = row.box
            let xs = [box.x1, box.x2, box.x3, box.x4].compactMap(\.self)
            let ys = [box.y1, box.y2, box.y3, box.y4].compactMap(\.self)
            let normalized = try normalize(
                minX: xs.min()!, minY: ys.min()!, maxX: xs.max()!, maxY: ys.max()!,
                space: space, path: "rows[\(index)].box"
            )
            return normalized.map {
                Detection(id: row.track_id.map(String.init), label: row.name, confidence: row.confidence, box: $0)
            }
        }
    }
}

nonisolated extension [DetectionFrame] {
    /// Reads the rows of Roboflow Supervision `JSONSink` into frames sorted by time.
    public init(
        supervision json: Data, width: Double, height: Double, fps: Double,
        frameKey: String = "frame_index", classNames: [Int: String] = [:], defaultConfidence: Double? = nil
    ) throws {
        guard fps > 0, fps.isFinite else {
            throw DetectionFormatError(path: "fps", message: "expected a positive number")
        }
        guard let rows = try JSONSerialization.jsonObject(with: json) as? [[String: Any]] else {
            throw DetectionFormatError(path: "rows", message: "expected an array of objects")
        }
        var frames: [Double: [Detection]] = [:]
        for (index, row) in rows.enumerated() {
            let path = "rows[\(index)]"
            func number(_ key: String) throws -> Double {
                guard let value = row[key] as? Double else {
                    throw DetectionFormatError(path: "\(path).\(key)", message: "expected a number")
                }
                return value
            }
            let className = (row["class_name"] as? String).flatMap { $0.isEmpty ? nil : $0 }
            guard let label = className ?? (row["class_id"] as? Int).flatMap({ classNames[$0] }) else {
                throw DetectionFormatError(
                    path: "\(path).class_name", message: "missing class_name; pass classNames to map class_id"
                )
            }
            guard let confidence = row["confidence"] as? Double ?? defaultConfidence else {
                throw DetectionFormatError(
                    path: "\(path).confidence", message: "missing confidence; pass defaultConfidence"
                )
            }
            let (x1, x2) = (try number("x_min"), try number("x_max"))
            let (y1, y2) = (try number("y_min"), try number("y_max"))
            let box = try normalize(
                minX: Swift.min(x1, x2), minY: Swift.min(y1, y2),
                maxX: Swift.max(x1, x2), maxY: Swift.max(y1, y2),
                space: .pixels(width: width, height: height), path: path
            )
            guard let box else { continue }
            let id = row["tracker_id"].map { "\($0)" }.flatMap { ["", "<null>"].contains($0) ? nil : $0 }
            frames[try number(frameKey) / fps, default: []]
                .append(Detection(id: id, label: label, confidence: confidence, box: box))
        }
        self = frames.sorted { $0.key < $1.key }.map { DetectionFrame(time: $0.key, detections: $0.value) }
    }
}

nonisolated private struct UltralyticsRow: Decodable {
    struct Box: Decodable {
        var x1, y1, x2, y2: Double
        var x3, y3, x4, y4: Double?
    }
    var name: String
    var confidence: Double
    var box: Box
    var track_id: Int?
}

nonisolated private func decodeRows<T: Decodable>(_ type: T.Type, from json: Data) throws -> T {
    do {
        return try JSONDecoder().decode(type, from: json)
    } catch let error as DecodingError {
        let context: DecodingError.Context? = switch error {
        case .typeMismatch(_, let context), .valueNotFound(_, let context),
            .keyNotFound(_, let context), .dataCorrupted(let context): context
        @unknown default: nil
        }
        let path = (context?.codingPath ?? []).map { key in
            key.intValue.map { "[\($0)]" } ?? ".\(key.stringValue)"
        }
        throw DetectionFormatError(path: "rows" + path.joined(), message: context?.debugDescription ?? "invalid JSON")
    }
}

/// Clamped 0–1 box, or nil when nothing of it is inside the frame.
nonisolated private func normalize(
    minX: Double, minY: Double, maxX: Double, maxY: Double, space: SourceSpace, path: String
) throws -> NormalizedBox? {
    var scale = (x: 1.0, y: 1.0)
    switch space {
    case .normalized:
        guard max(abs(minX), abs(minY), abs(maxX), abs(maxY)) <= 1.5 else {
            throw DetectionFormatError(path: path, message: "coordinates look like pixels; use .pixels(width:height:)")
        }
    case .pixels(let width, let height):
        guard width > 0, height > 0, width.isFinite, height.isFinite else {
            throw DetectionFormatError(path: "space", message: "expected a positive width and height")
        }
        let looksNormalized = minX >= 0 && minY >= 0 && maxX <= 1 && maxY <= 1 && (maxX > minX || maxY > minY)
        guard !looksNormalized || width <= 1 || height <= 1 else {
            throw DetectionFormatError(path: path, message: "coordinates are already 0–1; use .normalized")
        }
        scale = (width, height)
    }
    func clamp(_ value: Double) -> Double { min(1, max(0, value)) }
    let (x1, y1) = (clamp(minX / scale.x), clamp(minY / scale.y))
    let (x2, y2) = (clamp(maxX / scale.x), clamp(maxY / scale.y))
    guard x2 > x1, y2 > y1 else { return nil }
    return NormalizedBox(x1, y1, x2 - x1, y2 - y1)
}
