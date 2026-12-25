import SwiftUI

/// Passes live detections to its content and clears them when the stream stalls,
/// so a stale box is never shown on top of a moving scene.
public struct LiveDetections<Content: View>: View {
    private let frame: DetectionFrame?
    private let staleAfter: Duration
    private let content: ([Detection]) -> Content
    @State private var expired: DetectionFrame?

    public init(
        frame: DetectionFrame?,
        staleAfter: Duration = .milliseconds(500),
        @ViewBuilder content: @escaping ([Detection]) -> Content
    ) {
        self.frame = frame
        self.staleAfter = staleAfter
        self.content = content
    }

    public var body: some View {
        content(frame == expired ? [] : frame?.detections ?? [])
            .task(id: frame) {
                do {
                    try await Task.sleep(for: staleAfter)
                    expired = frame
                } catch {
                    // Cancelled because a newer frame arrived.
                }
            }
    }
}
