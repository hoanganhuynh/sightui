import SwiftUI

public struct EventListLabels: Sendable {
    public var critical = "Critical"
    public var warning = "Warning"
    public var info = "Info"
    public var loading = "Loading events"
    public var newEvents: @Sendable (Int) -> String = { "\($0) new events" }

    public init() {}
}

/// Newest-first camera events. While someone reads older rows, new events wait behind a
/// button instead of pushing the list down.
public struct EventList: View {
    private let sorted: [CameraEvent]
    private let loading: Bool
    private let cameraNames: [String: String]
    private let typeLabels: [String: String]
    private let timeZone: TimeZone
    private let selectedId: String?
    private let onSelect: ((CameraEvent) -> Void)?
    private let emptyMessage: String
    private let labels: EventListLabels

    @State private var frozen: [CameraEvent]?

    public init(
        events: [CameraEvent],
        loading: Bool = false,
        cameraNames: [String: String] = [:],
        typeLabels: [String: String] = [:],
        timeZone: TimeZone = .gmt,
        selectedId: String? = nil,
        onSelect: ((CameraEvent) -> Void)? = nil,
        emptyMessage: String = "No events yet",
        labels: EventListLabels = .init()
    ) {
        self.sorted = events.sorted { $0.startedAt > $1.startedAt }
        self.loading = loading
        self.cameraNames = cameraNames
        self.typeLabels = typeLabels
        self.timeZone = timeZone
        self.selectedId = selectedId
        self.onSelect = onSelect
        self.emptyMessage = emptyMessage
        self.labels = labels
    }

    public var body: some View {
        if loading {
            VStack(spacing: 8) {
                ForEach(0..<3, id: \.self) { _ in
                    RoundedRectangle(cornerRadius: 12).fill(.fill.tertiary).frame(height: 72)
                }
            }
            .accessibilityElement()
            .accessibilityLabel(labels.loading)
        } else if sorted.isEmpty {
            Text(emptyMessage)
                .font(.subheadline)
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, minHeight: 160)
        } else {
            list
        }
    }

    private var list: some View {
        let feed = EventFeed(sorted: sorted, frozen: frozen)
        return ScrollViewReader { scroller in
            ScrollView {
                LazyVStack(spacing: 8) {
                    ForEach(feed.rows) { row($0) }
                }
                .onGeometryChange(for: Bool.self) { proxy in
                    proxy.frame(in: .scrollView).minY < -8
                } action: { isReadingOlder in
                    frozen = isReadingOlder ? sorted : nil
                }
            }
            .overlay(alignment: .top) {
                if feed.pending > 0 {
                    Button(labels.newEvents(feed.pending)) {
                        frozen = nil
                        if let first = sorted.first { scroller.scrollTo(first.id, anchor: .top) }
                    }
                    .font(.subheadline.weight(.medium))
                    .buttonStyle(.borderedProminent)
                    .buttonBorderShape(.capsule)
                    .tint(SightColor.active)
                    .padding(.top, 8)
                }
            }
        }
    }

    @ViewBuilder
    private func row(_ event: CameraEvent) -> some View {
        let isSelected = event.id == selectedId
        let content = HStack(spacing: 12) {
            thumbnail(event)
            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(typeLabels[event.type] ?? event.type)
                        .font(.subheadline.weight(.medium))
                    Spacer()
                    HStack(spacing: 6) {
                        Circle().fill(color(event.severity)).frame(width: 8, height: 8)
                        Text(text(event.severity))
                    }
                    .font(.caption)
                    .foregroundStyle(.secondary)
                }
                HStack {
                    Text(cameraNames[event.cameraId] ?? event.cameraId)
                    Spacer()
                    Text(clock(event.startedAt)).monospacedDigit()
                }
                .font(.caption)
                .foregroundStyle(.secondary)
            }
            .lineLimit(1)
        }
        .padding(10)
        .background(isSelected ? AnyShapeStyle(.fill.tertiary) : AnyShapeStyle(.fill.quinary), in: .rect(cornerRadius: 12))
        .overlay {
            RoundedRectangle(cornerRadius: 12)
                .strokeBorder(isSelected ? AnyShapeStyle(SightColor.active) : AnyShapeStyle(.separator))
        }
        .contentShape(.rect)
        .accessibilityElement(children: .combine)

        if let onSelect {
            Button { onSelect(event) } label: { content }
                .buttonStyle(.plain)
                .accessibilityAddTraits(isSelected ? .isSelected : [])
        } else {
            content
        }
    }

    private func thumbnail(_ event: CameraEvent) -> some View {
        AsyncImage(url: event.snapshotUrl) { image in
            image.resizable().scaledToFill()
        } placeholder: {
            Image(systemName: "photo")
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(.fill.tertiary)
        }
        .frame(width: 64, height: 48)
        .clipShape(.rect(cornerRadius: 8))
        .accessibilityHidden(true)
    }

    private func text(_ severity: CameraEvent.Severity) -> String {
        switch severity {
        case .critical: labels.critical
        case .warning: labels.warning
        case .info: labels.info
        }
    }

    private func color(_ severity: CameraEvent.Severity) -> Color {
        switch severity {
        case .critical: SightColor.critical
        case .warning: SightColor.warning
        case .info: SightColor.active
        }
    }

    private func clock(_ date: Date) -> String {
        var style = Date.FormatStyle(date: .omitted, time: .standard)
        style.timeZone = timeZone
        return date.formatted(style)
    }
}

/// Rows to show, and how many newer events are waiting.
nonisolated struct EventFeed {
    let rows: [CameraEvent]
    let pending: Int

    init(sorted: [CameraEvent], frozen: [CameraEvent]?) {
        guard let frozen else {
            rows = sorted
            pending = 0
            return
        }
        let latest = Dictionary(sorted.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
        let known = Set(frozen.map(\.id))
        // Keep the reading order, but show updated status and drop removed events.
        rows = frozen.compactMap { latest[$0.id] }
        pending = sorted.count { !known.contains($0.id) }
    }
}
