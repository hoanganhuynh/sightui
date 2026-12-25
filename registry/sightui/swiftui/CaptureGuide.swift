import SwiftUI

nonisolated public enum CaptureState: String, Sendable { case requesting, denied, unavailable, aligning, ready }

nonisolated public enum CaptureHint: String, Hashable, Sendable {
    case moveCloser = "move-closer"
    case moveBack = "move-back"
    case center
    case holdStill = "hold-still"
    case moreLight = "more-light"
}

public struct CaptureGuideLabels: Sendable {
    public var requesting = "Waiting for camera permission"
    public var denied = "Camera access is off. Turn it on in Settings to continue."
    public var unavailable = "No camera found"
    public var ready = "Got it"
    public var tryAgain = "Open Settings"
    public var progress = "Capture progress"
    public var hints: [CaptureHint: String] = [
        .moveCloser: "Move closer",
        .moveBack: "Move back",
        .center: "Center in frame",
        .holdStill: "Hold still",
        .moreLight: "More light needed",
    ]

    public init() {}
}

/// Framing guide over a live camera preview, with one short hint at a time.
public struct CaptureGuide<Content: View>: View {
    public enum GuideShape: Sendable { case rect, square, circle }

    private let state: CaptureState
    private let hint: CaptureHint?
    private let shape: GuideShape
    private let progress: Double?
    private let onRetry: (() -> Void)?
    private let labels: CaptureGuideLabels
    private let content: Content

    public init(
        state: CaptureState,
        hint: CaptureHint? = nil,
        shape: GuideShape = .rect,
        progress: Double? = nil,
        onRetry: (() -> Void)? = nil,
        labels: CaptureGuideLabels = .init(),
        @ViewBuilder content: () -> Content
    ) {
        self.state = state
        self.hint = hint
        self.shape = shape
        self.progress = progress
        self.onRetry = onRetry
        self.labels = labels
        self.content = content()
    }

    private var message: String {
        switch state {
        case .requesting: labels.requesting
        case .denied: labels.denied
        case .unavailable: labels.unavailable
        case .aligning: hint.flatMap { labels.hints[$0] } ?? ""
        case .ready: labels.ready
        }
    }

    public var body: some View {
        ZStack {
            Color.black
            content
            VStack(spacing: 12) {
                if let progress, progress.isFinite {
                    ProgressView(value: min(1, max(0, progress)))
                        .tint(SightColor.active)
                        .frame(maxWidth: 320)
                        .accessibilityLabel(labels.progress)
                }
                Spacer(minLength: 0)
                switch state {
                case .aligning, .ready:
                    reticle
                    Spacer(minLength: 0)
                    hintPill
                case .requesting, .denied, .unavailable:
                    permission
                    Spacer(minLength: 0)
                }
            }
            .padding(16)
        }
        .clipShape(.rect(cornerRadius: 12))
        .environment(\.colorScheme, .dark)
        .task(id: message) {
            // Hints can flicker several times a second. Only speak one that stays.
            guard !message.isEmpty, (try? await Task.sleep(for: .milliseconds(300))) != nil else { return }
            AccessibilityNotification.Announcement(message).post()
        }
    }

    private var reticle: some View {
        let color = state == .ready ? SightColor.ok : Color.white.opacity(0.75)
        let style = StrokeStyle(lineWidth: 2, dash: state == .ready ? [] : [7, 5])
        return Group {
            switch shape {
            case .rect:
                RoundedRectangle(cornerRadius: 16).strokeBorder(color, style: style)
                    .aspectRatio(4 / 3, contentMode: .fit)
            case .square:
                RoundedRectangle(cornerRadius: 16).strokeBorder(color, style: style)
                    .aspectRatio(1, contentMode: .fit)
            case .circle:
                Circle().strokeBorder(color, style: style)
                    .aspectRatio(1, contentMode: .fit)
            }
        }
        .frame(maxWidth: 280, maxHeight: 280)
        .accessibilityHidden(true)
    }

    private var hintPill: some View {
        HStack(spacing: 8) {
            if state == .ready {
                Image(systemName: "checkmark.circle.fill").foregroundStyle(SightColor.ok)
            }
            Text(message)
        }
        .font(.subheadline.weight(.medium))
        .foregroundStyle(.white)
        .padding(.horizontal, 16)
        .padding(.vertical, 9)
        .background(SightColor.plate, in: .capsule)
        .opacity(message.isEmpty ? 0 : 1)
    }

    private var permission: some View {
        VStack(spacing: 14) {
            Text(message)
                .font(.subheadline)
                .foregroundStyle(.white)
                .multilineTextAlignment(.center)
            if state == .denied, let onRetry {
                Button(labels.tryAgain, action: onRetry)
                    .buttonStyle(SightButtonStyle(kind: .primary))
            }
        }
        .padding(20)
        .frame(maxWidth: 360)
        .background(SightColor.plate, in: .rect(cornerRadius: 20))
    }
}
