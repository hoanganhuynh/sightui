import SwiftUI

// MARK: - Wire contract (same JSON as the web and React Native versions)

/// Normalized box, 0 to 1 of the source frame. JSON form: `[x, y, width, height]`.
nonisolated public struct NormalizedBox: Codable, Hashable, Sendable {
    public var x: Double
    public var y: Double
    public var width: Double
    public var height: Double

    public init(_ x: Double, _ y: Double, _ width: Double, _ height: Double) {
        self.x = x
        self.y = y
        self.width = width
        self.height = height
    }

    public init(from decoder: any Decoder) throws {
        var values = try decoder.unkeyedContainer()
        x = try values.decode(Double.self)
        y = try values.decode(Double.self)
        width = try values.decode(Double.self)
        height = try values.decode(Double.self)
    }

    public func encode(to encoder: any Encoder) throws {
        var values = encoder.unkeyedContainer()
        try values.encode(x)
        try values.encode(y)
        try values.encode(width)
        try values.encode(height)
    }

    /// Map the box into view points using the fitted media frame.
    public func rect(in frame: CGRect) -> CGRect {
        CGRect(
            x: frame.minX + x * frame.width,
            y: frame.minY + y * frame.height,
            width: width * frame.width,
            height: height * frame.height
        )
    }

    func intersects(_ other: NormalizedBox) -> Bool {
        x < other.x + other.width && x + width > other.x
            && y < other.y + other.height && y + height > other.y
    }
}

nonisolated public struct Detection: Codable, Hashable, Sendable {
    public var id: String?
    public var label: String
    public var confidence: Double
    public var box: NormalizedBox

    public init(id: String? = nil, label: String, confidence: Double, box: NormalizedBox) {
        self.id = id
        self.label = label
        self.confidence = confidence
        self.box = box
    }
}

nonisolated public struct DetectionFrame: Codable, Hashable, Sendable {
    /// Seconds from the start of the video.
    public var time: Double
    public var detections: [Detection]

    public init(time: Double, detections: [Detection]) {
        self.time = time
        self.detections = detections
    }
}

nonisolated public struct CameraEvent: Codable, Hashable, Identifiable, Sendable {
    public enum Severity: String, Codable, Sendable { case info, warning, critical }
    public enum Status: String, Codable, Sendable { case new, confirmed, rejected, escalated }

    public var id: String
    public var cameraId: String
    public var type: String
    public var severity: Severity
    public var status: Status
    public var startedAt: Date
    public var endedAt: Date?
    public var snapshotUrl: URL?
    public var detections: [Detection]

    public init(
        id: String, cameraId: String, type: String, severity: Severity, status: Status = .new,
        startedAt: Date, endedAt: Date? = nil, snapshotUrl: URL? = nil, detections: [Detection] = []
    ) {
        self.id = id
        self.cameraId = cameraId
        self.type = type
        self.severity = severity
        self.status = status
        self.startedAt = startedAt
        self.endedAt = endedAt
        self.snapshotUrl = snapshotUrl
        self.detections = detections
    }
}

nonisolated public struct Evidence: Codable, Hashable, Sendable {
    public var time: Double
    public var cameraId: String?
    public var box: NormalizedBox?
    public var imageUrl: URL?

    public init(time: Double, cameraId: String? = nil, box: NormalizedBox? = nil, imageUrl: URL? = nil) {
        self.time = time
        self.cameraId = cameraId
        self.box = box
        self.imageUrl = imageUrl
    }
}

nonisolated public struct VisionAnswerData: Codable, Hashable, Sendable {
    public enum Certainty: String, Codable, Sendable { case sure, unsure }

    public var question: String
    public var answer: String
    public var certainty: Certainty
    public var evidence: [Evidence]

    public init(question: String, answer: String, certainty: Certainty, evidence: [Evidence]) {
        self.question = question
        self.answer = answer
        self.certainty = certainty
        self.evidence = evidence
    }
}

nonisolated extension JSONDecoder {
    /// Decoder for SightUI JSON. Reads ISO 8601 dates with or without fractional seconds.
    public static var sightUI: JSONDecoder {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .custom { decoder in
            let text = try decoder.singleValueContainer().decode(String.self)
            if let date = try? Date(text, strategy: .iso8601) { return date }
            let fractional = Date.ISO8601FormatStyle(includingFractionalSeconds: true)
            return try Date(text, strategy: fractional)
        }
        return decoder
    }
}

// MARK: - Geometry, frame matching and filtering

nonisolated public enum MediaFit: Sendable { case contain, cover, fill }

/// Rendered media rectangle inside a container. Returns nil until both sizes are known.
nonisolated public func fitRect(media: CGSize, view: CGSize, fit: MediaFit) -> CGRect? {
    guard media.width > 0, media.height > 0, view.width > 0, view.height > 0 else { return nil }
    if fit == .fill { return CGRect(origin: .zero, size: view) }
    let ratios = (view.width / media.width, view.height / media.height)
    let scale = fit == .contain ? min(ratios.0, ratios.1) : max(ratios.0, ratios.1)
    let size = CGSize(width: media.width * scale, height: media.height * scale)
    return CGRect(
        x: (view.width - size.width) / 2,
        y: (view.height - size.height) / 2,
        width: size.width,
        height: size.height
    )
}

nonisolated extension [DetectionFrame] {
    /// Latest frame at or before `time`, or nil when it is older than `maxAge` seconds.
    /// Frames must be sorted by time.
    public func frame(at time: Double, maxAge: Double = 0.5) -> DetectionFrame? {
        var low = 0
        var high = count
        while low < high {
            let middle = (low + high) / 2
            if self[middle].time <= time { low = middle + 1 } else { high = middle }
        }
        guard low > 0, time - self[low - 1].time <= maxAge else { return nil }
        return self[low - 1]
    }
}

nonisolated public struct DetectionFilter: Hashable, Sendable {
    /// Hidden labels, so classes that appear later stay visible.
    public var hidden: Set<String>
    public var minConfidence: Double

    public init(hidden: Set<String> = [], minConfidence: Double = 0.5) {
        self.hidden = hidden
        self.minConfidence = minConfidence
    }
}

nonisolated public struct LabelCount: Hashable, Sendable {
    public var label: String
    public var count: Int

    public init(label: String, count: Int) {
        self.label = label
        self.count = count
    }
}

nonisolated extension [Detection] {
    public func filtered(by filter: DetectionFilter) -> [Detection] {
        self.filter { !filter.hidden.contains($0.label) && $0.confidence >= filter.minConfidence }
    }

    /// Detections per label, most frequent first.
    public func labelCounts() -> [LabelCount] {
        Dictionary(grouping: self, by: \.label)
            .map { LabelCount(label: $0.key, count: $0.value.count) }
            .sorted { $0.count == $1.count ? $0.label < $1.label : $0.count > $1.count }
    }
}

// MARK: - Shared look

/// Status colors. Edit these four values to match your brand.
public enum SightColor {
    public static let critical = Color("sight-critical", light: (0.86, 0.15, 0.15), dark: (0.97, 0.44, 0.44))
    public static let warning = Color("sight-warning", light: (0.71, 0.33, 0.04), dark: (0.98, 0.75, 0.14))
    public static let ok = Color("sight-ok", light: (0.08, 0.50, 0.24), dark: (0.29, 0.87, 0.50))
    public static let active = Color("sight-active", light: (0.15, 0.39, 0.92), dark: (0.38, 0.65, 0.98))
    /// Dark plate behind text that sits on top of video.
    static let plate = Color(red: 0.035, green: 0.035, blue: 0.043).opacity(0.92)
}

extension Color {
    fileprivate typealias RGB = (Double, Double, Double)

    fileprivate init(_ name: String, light: RGB, dark: RGB) {
        #if canImport(UIKit)
        self.init(uiColor: UIColor(name: name, light: light, dark: dark))
        #else
        self.init(nsColor: NSColor(name: NSColor.Name(name)) { appearance in
            let isDark = appearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua
            let value = isDark ? dark : light
            return NSColor(srgbRed: value.0, green: value.1, blue: value.2, alpha: 1)
        })
        #endif
    }
}

#if canImport(UIKit)
extension UIColor {
    fileprivate convenience init(
        name: String, light: (Double, Double, Double), dark: (Double, Double, Double)
    ) {
        self.init { traits in
            let value = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: value.0, green: value.1, blue: value.2, alpha: 1)
        }
    }
}
#endif

/// Capsule button with a 44 pt touch target.
struct SightButtonStyle: ButtonStyle {
    enum Kind { case primary, secondary, critical }

    var kind = Kind.secondary
    var fullWidth = false
    @Environment(\.isEnabled) private var isEnabled

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.subheadline.weight(.medium))
            .foregroundStyle(foreground)
            .padding(.horizontal, 18)
            .frame(maxWidth: fullWidth ? .infinity : nil, minHeight: 44)
            .background(kind == .primary ? AnyShapeStyle(.primary) : AnyShapeStyle(.clear), in: .capsule)
            .overlay {
                Capsule().strokeBorder(border, lineWidth: kind == .critical ? 2 : 1)
            }
            .contentShape(.capsule)
            .opacity(isEnabled ? (configuration.isPressed ? 0.7 : 1) : 0.4)
    }

    private var foreground: AnyShapeStyle {
        switch kind {
        case .primary: AnyShapeStyle(.background)
        case .secondary: AnyShapeStyle(.primary)
        case .critical: AnyShapeStyle(SightColor.critical)
        }
    }

    private var border: AnyShapeStyle {
        switch kind {
        case .primary: AnyShapeStyle(.clear)
        case .secondary: AnyShapeStyle(.separator)
        case .critical: AnyShapeStyle(SightColor.critical)
        }
    }
}

struct SightCard: ViewModifier {
    func body(content: Content) -> some View {
        content
            .padding(16)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(.fill.quinary, in: .rect(cornerRadius: 20))
            .overlay { RoundedRectangle(cornerRadius: 20).strokeBorder(.separator) }
    }
}

/// Wraps children onto new lines, like CSS `flex-wrap`.
struct WrapLayout: Layout {
    var spacing: CGFloat = 8

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        arrange(subviews, width: proposal.width ?? .infinity).size
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let limit = ProposedViewSize(width: bounds.width, height: nil)
        for (subview, origin) in zip(subviews, arrange(subviews, width: bounds.width).origins) {
            let point = CGPoint(x: bounds.minX + origin.x, y: bounds.minY + origin.y)
            subview.place(at: point, proposal: limit)
        }
    }

    private func arrange(_ subviews: Subviews, width: CGFloat) -> (origins: [CGPoint], size: CGSize) {
        var origins: [CGPoint] = []
        var cursor = CGPoint.zero
        var rowHeight: CGFloat = 0
        var usedWidth: CGFloat = 0
        for subview in subviews {
            let size = subview.sizeThatFits(ProposedViewSize(width: width.isFinite ? width : nil, height: nil))
            if cursor.x > 0, cursor.x + size.width > width {
                cursor = CGPoint(x: 0, y: cursor.y + rowHeight + spacing)
                rowHeight = 0
            }
            origins.append(cursor)
            usedWidth = max(usedWidth, cursor.x + size.width)
            cursor.x += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
        return (origins, CGSize(width: usedWidth, height: cursor.y + rowHeight))
    }
}
