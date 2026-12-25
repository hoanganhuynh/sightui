import SwiftUI

/// Covers faces and license plates with solid blocks, and holds each block for a moment
/// when the detector drops a frame.
///
/// This only hides pixels on screen. The video itself is unchanged, so redact on the server
/// whenever privacy is a requirement.
public struct PrivacyMask: View {
    private let detections: [Detection]
    private let mediaSize: CGSize
    private let fit: MediaFit
    private let maskedLabels: Set<String>
    private let padding: Double
    private let hold: Duration
    @State private var tracker = MaskTracker()

    public init(
        detections: [Detection],
        mediaSize: CGSize,
        fit: MediaFit = .contain,
        maskedLabels: Set<String> = ["face", "plate"],
        padding: Double = 0.1,
        hold: Duration = .seconds(1)
    ) {
        self.detections = detections
        self.mediaSize = mediaSize
        self.fit = fit
        self.maskedLabels = maskedLabels
        self.padding = padding
        self.hold = hold
    }

    public var body: some View {
        let active = detections.filter { maskedLabels.contains($0.label) }
        // `next` already includes boxes that vanished in this very frame, so no face
        // is uncovered while SwiftUI commits the new state.
        let next = tracker.updated(with: active, now: .now, hold: hold)

        GeometryReader { proxy in
            if let frame = fitRect(media: mediaSize, view: proxy.size, fit: fit) {
                ForEach(Array(next.boxes.enumerated()), id: \.offset) { _, box in
                    let rect = box.rect(in: frame)
                    let covered = rect.insetBy(dx: -rect.width * padding, dy: -rect.height * padding)
                    RoundedRectangle(cornerRadius: 4)
                        .fill(Color(red: 0.07, green: 0.07, blue: 0.07))
                        .frame(width: covered.width, height: covered.height)
                        .offset(x: covered.minX, y: covered.minY)
                }
            }
        }
        .clipped()
        .transaction { $0.animation = nil }
        .allowsHitTesting(false)
        .accessibilityHidden(true)
        .onChange(of: active, initial: true) { tracker = next }
        .task(id: next.held.last?.since) {
            // Frames may stop arriving, so the last block also needs a timer of its own.
            guard !next.held.isEmpty, (try? await Task.sleep(for: hold)) != nil else { return }
            tracker = tracker.updated(with: tracker.active, now: .now, hold: hold)
        }
    }
}

/// Keeps the last known box of a masked object after the detector loses it.
nonisolated struct MaskTracker: Equatable {
    struct Held: Equatable {
        var detection: Detection
        var since: ContinuousClock.Instant
    }

    private(set) var active: [Detection] = []
    private(set) var held: [Held] = []

    var boxes: [NormalizedBox] { active.map(\.box) + held.map(\.detection.box) }

    func updated(with incoming: [Detection], now: ContinuousClock.Instant, hold: Duration) -> MaskTracker {
        var next = self
        if incoming != active {
            let lost = active.filter { old in !incoming.contains { Self.isSame($0, old) } }
            next.held.removeAll { old in incoming.contains { Self.isSame($0, old.detection) } }
            next.held += lost.map { Held(detection: $0, since: now) }
            next.active = incoming
        }
        next.held.removeAll { now - $0.since >= hold }
        return next
    }

    /// Same tracked id, or overlapping boxes when the model has no tracker.
    private static func isSame(_ lhs: Detection, _ rhs: Detection) -> Bool {
        guard lhs.label == rhs.label else { return false }
        if lhs.id != nil || rhs.id != nil { return lhs.id == rhs.id }
        return lhs.box.intersects(rhs.box)
    }
}
