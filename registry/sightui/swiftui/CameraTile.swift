import SwiftUI

nonisolated public enum CameraStatus: String, Codable, Sendable { case loading, live, recording, delayed, offline }

public struct CameraTileLabels: Sendable {
    public var loading = "Connecting"
    public var live = "Live"
    public var recording = "Recording"
    public var delayed = "Delayed"
    public var offline = "Offline"
    public var retry = "Retry"

    public init() {}
}

/// One camera feed with its name, status, wall-clock time and offline retry.
public struct CameraTile<Content: View>: View {
    private let name: String
    private let status: CameraStatus
    private let timestamp: Date?
    private let timeZone: TimeZone
    private let latencyMs: Double?
    private let onRetry: (() -> Void)?
    private let labels: CameraTileLabels
    private let content: Content

    public init(
        name: String,
        status: CameraStatus,
        timestamp: Date? = nil,
        timeZone: TimeZone = .gmt,
        latencyMs: Double? = nil,
        onRetry: (() -> Void)? = nil,
        labels: CameraTileLabels = .init(),
        @ViewBuilder content: () -> Content
    ) {
        self.name = name
        self.status = status
        self.timestamp = timestamp
        self.timeZone = timeZone
        self.latencyMs = latencyMs
        self.onRetry = onRetry
        self.labels = labels
        self.content = content()
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Color.black
                .aspectRatio(16 / 9, contentMode: .fit)
                .overlay {
                    content
                        .opacity(status == .offline ? 0.35 : 1)
                        .grayscale(status == .offline ? 1 : 0)
                }
                .clipped()
                .overlay(alignment: .top) { header }
                .overlay {
                    if status == .offline, let onRetry {
                        Button(labels.retry, action: onRetry)
                            .buttonStyle(SightButtonStyle())
                            .background(SightColor.plate, in: .capsule)
                            .environment(\.colorScheme, .dark)
                    }
                }
            if let timestamp {
                Text(clock(timestamp))
                    .font(.caption)
                    .monospacedDigit()
                    .foregroundStyle(.secondary)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
            }
        }
        .background(.fill.quinary)
        .clipShape(.rect(cornerRadius: 12))
        .overlay { RoundedRectangle(cornerRadius: 12).strokeBorder(.separator) }
        .accessibilityElement(children: .contain)
    }

    private var header: some View {
        HStack(alignment: .top) {
            Text(name).modifier(Plate())
            Spacer(minLength: 8)
            HStack(spacing: 6) {
                Circle().fill(dotColor).frame(width: 8, height: 8)
                Text(statusText).monospacedDigit()
            }
            .modifier(Plate())
        }
        .lineLimit(1)
        .padding(10)
        .environment(\.colorScheme, .dark)
        .accessibilityElement(children: .combine)
    }

    private var statusText: String {
        switch status {
        case .loading: labels.loading
        case .live: labels.live
        case .recording: labels.recording
        case .delayed:
            if let latencyMs, latencyMs.isFinite {
                "\(labels.delayed) \(Int((latencyMs / 1000).rounded())) s"
            } else {
                labels.delayed
            }
        case .offline: labels.offline
        }
    }

    private var dotColor: Color {
        switch status {
        case .live: SightColor.ok
        case .loading, .delayed: SightColor.warning
        case .recording, .offline: SightColor.critical
        }
    }

    private func clock(_ date: Date) -> String {
        var style = Date.FormatStyle(date: .omitted, time: .standard)
        style.timeZone = timeZone
        return "\(date.formatted(style)) \(timeZone.abbreviation(for: date) ?? timeZone.identifier)"
    }
}

private struct Plate: ViewModifier {
    func body(content: Content) -> some View {
        content
            .font(.caption.weight(.medium))
            .foregroundStyle(.white)
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .background(SightColor.plate, in: .rect(cornerRadius: 6))
    }
}
