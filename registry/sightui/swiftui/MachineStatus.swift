import SwiftUI

nonisolated public enum MachineMode: String, Codable, Sendable { case auto, awaiting, manual, stopped, lost }

nonisolated public struct MachineRequest: Codable, Hashable, Identifiable, Sendable {
    public var id: String
    public var title: String
    public var detail: String?
    public var expiresAt: Date?

    public init(id: String, title: String, detail: String? = nil, expiresAt: Date? = nil) {
        self.id = id
        self.title = title
        self.detail = detail
        self.expiresAt = expiresAt
    }

    func isExpired(at now: Date) -> Bool { expiresAt.map { $0 <= now } ?? false }
}

public struct MachineStatusLabels: Sendable {
    public var auto = "Autonomous"
    public var awaiting = "Needs approval"
    public var manual = "Manual control"
    public var stopped = "Stopped"
    public var lost = "Connection lost"
    public var nextPrefix = "Next:"
    public var approve = "Approve"
    public var deny = "Deny"
    public var expired = "Expired"
    public var stop = "Stop"
    public var stopLost = "Stop (may not reach the machine)"
    public var lastSeenPrefix = "Last seen"

    public init() {}
}

/// What a robot, drone or vehicle is doing, with human approval and a stop command.
///
/// The stop button is a software request. It does not replace a certified emergency stop.
public struct MachineStatus: View {
    private let name: String
    private let mode: MachineMode
    private let doing: String
    private let next: String?
    private let reason: String?
    private let request: MachineRequest?
    private let onApprove: ((String) -> Void)?
    private let onDeny: ((String) -> Void)?
    private let onStop: (() -> Void)?
    private let lastSeen: Date?
    private let battery: Double?
    private let latencyMs: Double?
    private let labels: MachineStatusLabels

    public init(
        name: String,
        mode: MachineMode,
        doing: String,
        next: String? = nil,
        reason: String? = nil,
        request: MachineRequest? = nil,
        onApprove: ((String) -> Void)? = nil,
        onDeny: ((String) -> Void)? = nil,
        onStop: (() -> Void)? = nil,
        lastSeen: Date? = nil,
        battery: Double? = nil,
        latencyMs: Double? = nil,
        labels: MachineStatusLabels = .init()
    ) {
        self.name = name
        self.mode = mode
        self.doing = doing
        self.next = next
        self.reason = reason
        self.request = request
        self.onApprove = onApprove
        self.onDeny = onDeny
        self.onStop = onStop
        self.lastSeen = lastSeen
        self.battery = battery
        self.latencyMs = latencyMs
        self.labels = labels
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            header
            VStack(alignment: .leading, spacing: 4) {
                Text(doing).font(.body)
                if let next, mode != .stopped {
                    Text("\(labels.nextPrefix) \(next)")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }
                if let reason, mode == .stopped {
                    Text(reason).font(.subheadline).foregroundStyle(SightColor.critical)
                }
                if let lastSeen, mode == .lost {
                    TimelineView(.periodic(from: .now, by: 1)) { context in
                        Text("\(labels.lastSeenPrefix) \(age(of: lastSeen, at: context.date))")
                            .font(.subheadline)
                            .monospacedDigit()
                            .foregroundStyle(SightColor.critical)
                    }
                }
            }
            if let request, mode == .awaiting || mode == .lost {
                TimelineView(.periodic(from: .now, by: 1)) { context in
                    approval(request, isExpired: request.isExpired(at: context.date))
                }
            }
            if let onStop {
                Button(mode == .lost ? labels.stopLost : labels.stop, action: onStop)
                    .buttonStyle(SightButtonStyle(kind: .critical, fullWidth: true))
            }
        }
        .modifier(SightCard())
    }

    private var header: some View {
        HStack(spacing: 8) {
            Text(name).font(.headline).accessibilityAddTraits(.isHeader)
            HStack(spacing: 6) {
                Circle().fill(dotColor).frame(width: 8, height: 8)
                Text(modeText)
            }
            .font(.caption.weight(.medium))
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
            .overlay { Capsule().strokeBorder(.separator) }
            Spacer(minLength: 0)
            HStack(spacing: 10) {
                if let battery {
                    Label("\(Int(battery.rounded()))%", systemImage: "battery.75percent")
                }
                if let latencyMs { Text("\(Int(latencyMs.rounded())) ms") }
            }
            .font(.caption)
            .monospacedDigit()
            .foregroundStyle(.secondary)
        }
        .lineLimit(1)
    }

    private func approval(_ request: MachineRequest, isExpired: Bool) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Divider()
            HStack {
                Text(request.title).font(.subheadline.weight(.semibold))
                Spacer()
                if isExpired {
                    Text(labels.expired)
                        .font(.caption.weight(.medium))
                        .foregroundStyle(SightColor.warning)
                }
            }
            if let detail = request.detail {
                Text(detail).font(.subheadline).foregroundStyle(.secondary)
            }
            HStack {
                Button(labels.approve) { answer(request, with: onApprove) }
                    .buttonStyle(SightButtonStyle(kind: .primary))
                Button(labels.deny) { answer(request, with: onDeny) }
                    .buttonStyle(SightButtonStyle())
            }
            .disabled(isExpired || mode == .lost)
        }
    }

    /// The view refreshes once a second, so check the deadline again at the moment of the tap.
    private func answer(_ request: MachineRequest, with action: ((String) -> Void)?) {
        guard !request.isExpired(at: .now) else { return }
        action?(request.id)
    }

    private func age(of date: Date, at now: Date) -> String {
        let formatter = RelativeDateTimeFormatter()
        formatter.unitsStyle = .abbreviated
        return formatter.localizedString(for: min(date, now), relativeTo: now)
    }

    private var modeText: String {
        switch mode {
        case .auto: labels.auto
        case .awaiting: labels.awaiting
        case .manual: labels.manual
        case .stopped: labels.stopped
        case .lost: labels.lost
        }
    }

    private var dotColor: Color {
        switch mode {
        case .auto: SightColor.ok
        case .awaiting: SightColor.warning
        case .manual: SightColor.active
        case .stopped, .lost: SightColor.critical
        }
    }
}
