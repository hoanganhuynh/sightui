import SwiftUI

nonisolated public struct Cue: Codable, Hashable, Identifiable, Sendable {
    public enum Level: String, Codable, Sendable { case info, caution, urgent }
    public enum Direction: String, Codable, Sendable { case left, right, ahead, behind }

    public var id: String
    /// Five words or fewer.
    public var text: String
    public var level: Level
    public var direction: Direction?

    public init(id: String, text: String, level: Level, direction: Direction? = nil) {
        self.id = id
        self.text = text
        self.level = level
        self.direction = direction
    }

    /// Most urgent cue that has not been dismissed. The earlier cue wins a tie.
    static func active(in cues: [Cue], dismissed: Set<String>) -> Cue? {
        let rank: [Level: Int] = [.info: 0, .caution: 1, .urgent: 2]
        var best: Cue?
        for cue in cues where !dismissed.contains(cue.id) {
            if best.map({ rank[cue.level]! > rank[$0.level]! }) ?? true { best = cue }
        }
        return best
    }
}

public struct GlanceCueLabels: Sendable {
    public var left = "Left"
    public var right = "Right"
    public var ahead = "Ahead"
    public var behind = "Behind"

    public init() {}
}

/// One large cue for drivers and glasses wearers. Info and caution clear on their own;
/// urgent stays until you remove it.
///
/// Assistive only. It does not replace a certified safety system.
public struct GlanceCue: View {
    private let cues: [Cue]
    private let info: Duration
    private let caution: Duration
    private let labels: GlanceCueLabels
    @State private var dismissed: Set<String> = []
    @ScaledMetric(relativeTo: .largeTitle) private var size = 32.0

    public init(
        cues: [Cue],
        info: Duration = .seconds(4),
        caution: Duration = .seconds(6),
        labels: GlanceCueLabels = .init()
    ) {
        self.cues = cues
        self.info = info
        self.caution = caution
        self.labels = labels
    }

    public var body: some View {
        let cue = Cue.active(in: cues, dismissed: dismissed)
        ZStack {
            if let cue { pill(cue) }
        }
        .task(id: cue) {
            guard let cue else { return }
            announce(cue)
            guard cue.level != .urgent else { return }
            let visible = cue.level == .caution ? caution : info
            guard (try? await Task.sleep(for: visible)) != nil else { return }
            dismissed.insert(cue.id)
        }
        .onChange(of: cues.map(\.id)) { _, ids in
            // A cue id can be shown again once the caller has removed it.
            dismissed.formIntersection(ids)
        }
    }

    private func pill(_ cue: Cue) -> some View {
        HStack(spacing: 12) {
            if let direction = cue.direction {
                Image(systemName: symbol(direction))
                    .fontWeight(.semibold)
                    .foregroundStyle(color(cue.level))
                    .padding(8)
                    .background(color(cue.level).opacity(0.18), in: .circle)
            }
            Text(cue.text)
                .fontWeight(.medium)
                .foregroundStyle(.white)
                .lineLimit(2)
        }
        // Never below 32 pt: it has to be read in a glance.
        .font(.system(size: max(32, size)))
        .dynamicTypeSize(...DynamicTypeSize.accessibility1)
        .padding(.horizontal, 18)
        .padding(.vertical, 10)
        .background(SightColor.plate, in: .capsule)
        .overlay { Capsule().strokeBorder(color(cue.level).opacity(0.5)) }
        .environment(\.colorScheme, .dark)
        .accessibilityElement()
        .accessibilityLabel(spoken(cue))
    }

    private func spoken(_ cue: Cue) -> String {
        [cue.direction.map(name), cue.text].compactMap(\.self).joined(separator: ", ")
    }

    private func announce(_ cue: Cue) {
        var text = AttributedString(spoken(cue))
        text.accessibilitySpeechAnnouncementPriority = cue.level == .urgent ? .high : .default
        AccessibilityNotification.Announcement(text).post()
    }

    private func name(_ direction: Cue.Direction) -> String {
        switch direction {
        case .left: labels.left
        case .right: labels.right
        case .ahead: labels.ahead
        case .behind: labels.behind
        }
    }

    private func symbol(_ direction: Cue.Direction) -> String {
        switch direction {
        case .left: "arrow.left"
        case .right: "arrow.right"
        case .ahead: "arrow.up"
        case .behind: "arrow.down"
        }
    }

    private func color(_ level: Cue.Level) -> Color {
        switch level {
        case .info: .white
        case .caution: SightColor.warning
        case .urgent: SightColor.critical
        }
    }
}
