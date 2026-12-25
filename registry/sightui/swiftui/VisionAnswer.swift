import SwiftUI

nonisolated public enum VisionAnswerState: Hashable, Sendable {
    case idle
    case looking
    case answered(VisionAnswerData)
    case error(String?)
}

public struct VisionAnswerLabels: Sendable {
    public var placeholder = "Ask about what happened on camera"
    public var ask = "Ask"
    public var looking = "Looking at footage"
    public var unsure = "Not sure"
    public var noEvidence = "No footage to back this up"
    public var errorFallback = "Could not inspect footage."
    public var retry = "Retry"
    public var evidencePrefix = "Frame"

    public init() {}
}

/// Ask a question about camera footage and get an answer linked to timestamped evidence.
public struct VisionAnswer: View {
    private let state: VisionAnswerState
    private let onAsk: (String) -> Void
    private let onEvidence: ((Evidence) -> Void)?
    private let onRetry: (() -> Void)?
    private let suggestions: [String]
    private let labels: VisionAnswerLabels
    @State private var question = ""

    public init(
        state: VisionAnswerState,
        onAsk: @escaping (String) -> Void,
        onEvidence: ((Evidence) -> Void)? = nil,
        onRetry: (() -> Void)? = nil,
        suggestions: [String] = [],
        labels: VisionAnswerLabels = .init()
    ) {
        self.state = state
        self.onAsk = onAsk
        self.onEvidence = onEvidence
        self.onRetry = onRetry
        self.suggestions = suggestions
        self.labels = labels
    }

    private var trimmed: String { question.trimmingCharacters(in: .whitespacesAndNewlines) }

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 8) {
                TextField(labels.placeholder, text: $question)
                    .textFieldStyle(.plain)
                    .submitLabel(.send)
                    .onSubmit(submit)
                    .padding(.horizontal, 16)
                    .frame(minHeight: 44)
                    .overlay { Capsule().strokeBorder(.separator) }
                Button(action: submit) {
                    if state == .looking {
                        ProgressView().accessibilityLabel(labels.looking)
                    } else {
                        Text(labels.ask)
                    }
                }
                .buttonStyle(SightButtonStyle(kind: state == .looking ? .secondary : .primary))
                .disabled(state == .looking || trimmed.isEmpty)
            }
            if !suggestions.isEmpty {
                WrapLayout {
                    ForEach(suggestions, id: \.self) { suggestion in
                        Button(suggestion) {
                            question = suggestion
                            onAsk(suggestion)
                        }
                        .buttonStyle(SightButtonStyle())
                        .disabled(state == .looking)
                    }
                }
            }
            result
        }
        .modifier(SightCard())
        .onChange(of: state) {
            switch state {
            case .looking: AccessibilityNotification.Announcement(labels.looking).post()
            case .answered(let data): AccessibilityNotification.Announcement(data.answer).post()
            case .error(let message): AccessibilityNotification.Announcement(message ?? labels.errorFallback).post()
            case .idle: break
            }
        }
    }

    @ViewBuilder
    private var result: some View {
        switch state {
        case .idle, .looking:
            EmptyView()
        case .error(let message):
            HStack {
                Text(message ?? labels.errorFallback)
                    .font(.subheadline)
                    .foregroundStyle(SightColor.critical)
                Spacer()
                if let onRetry {
                    Button(labels.retry, action: onRetry).buttonStyle(SightButtonStyle())
                }
            }
        case .answered(let data):
            Divider()
            if data.certainty == .unsure {
                Label(labels.unsure, systemImage: "questionmark.circle")
                    .font(.caption.weight(.medium))
                    .foregroundStyle(SightColor.warning)
            }
            Text(data.answer)
                .font(.subheadline)
                .fixedSize(horizontal: false, vertical: true)
            if data.evidence.isEmpty {
                Text(labels.noEvidence)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            } else {
                WrapLayout {
                    ForEach(data.evidence, id: \.self) { evidence in
                        Button { onEvidence?(evidence) } label: {
                            Label(title(evidence), systemImage: "play.circle").monospacedDigit()
                        }
                        .buttonStyle(SightButtonStyle())
                        .disabled(onEvidence == nil)
                    }
                }
            }
        }
    }

    private func submit() {
        guard state != .looking, !trimmed.isEmpty else { return }
        onAsk(trimmed)
    }

    private func title(_ evidence: Evidence) -> String {
        let stamp = Self.timestamp(evidence.time)
        return evidence.cameraId.map { "\($0) · \(stamp)" } ?? "\(labels.evidencePrefix) \(stamp)"
    }

    /// 65 → `1:05`, 3725 → `1:02:05`.
    static func timestamp(_ seconds: Double) -> String {
        let duration = Duration.seconds(max(0, seconds.rounded(.down)))
        return duration.formatted(.time(pattern: seconds >= 3600 ? .hourMinuteSecond : .minuteSecond))
    }
}
