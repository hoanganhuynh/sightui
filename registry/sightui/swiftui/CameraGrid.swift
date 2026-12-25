import SwiftUI

nonisolated public struct CameraGridItem: Identifiable, Hashable, Sendable {
    public var id: String
    public var label: String

    public init(id: String, label: String) {
        self.id = id
        self.label = label
    }
}

public struct CameraGridLabels: Sendable {
    public var empty = "No camera"
    public var previous = "Previous"
    public var next = "Next"
    public var expand = "Expand"
    public var collapse = "Collapse"

    public init() {}
}

/// Camera wall with 1, 4 or 9 cells per page. Any cell can be expanded.
public struct CameraGrid<Content: View>: View {
    public enum GridLayout: Int, Sendable { case one = 1, four = 4, nine = 9 }

    private let cameras: [CameraGridItem]
    private let layout: GridLayout
    private let labels: CameraGridLabels
    private let content: (CameraGridItem) -> Content

    @State private var page = 0
    @State private var expandedId: String?
    @State private var width: CGFloat = 0
    @AccessibilityFocusState private var focusedId: String?

    public init(
        cameras: [CameraGridItem],
        layout: GridLayout,
        labels: CameraGridLabels = .init(),
        @ViewBuilder content: @escaping (CameraGridItem) -> Content
    ) {
        self.cameras = cameras
        self.layout = layout
        self.labels = labels
        self.content = content
    }

    private var pageCount: Int { max(1, (cameras.count + layout.rawValue - 1) / layout.rawValue) }
    private var currentPage: Int { min(page, pageCount - 1) }

    private var visible: ArraySlice<CameraGridItem> {
        cameras.dropFirst(currentPage * layout.rawValue).prefix(layout.rawValue)
    }

    private var columns: [GridItem] {
        let count = switch layout {
        case .one: 1
        case .four: width < 480 ? 1 : 2
        case .nine: width < 480 ? 1 : width < 840 ? 2 : 3
        }
        return Array(repeating: GridItem(.flexible(), spacing: 12, alignment: .top), count: count)
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if let camera = cameras.first(where: { $0.id == expandedId }) {
                expanded(camera)
            } else {
                LazyVGrid(columns: columns, spacing: 12) {
                    ForEach(visible) { cell($0) }
                    ForEach(visible.count..<layout.rawValue, id: \.self) { _ in emptyCell }
                }
                if pageCount > 1 { pager }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .onGeometryChange(for: CGFloat.self, of: \.size.width) { width = $0 }
    }

    private func cell(_ camera: CameraGridItem) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text(camera.label)
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                Spacer()
                if layout != .one {
                    Button {
                        expandedId = camera.id
                    } label: {
                        Label(labels.expand, systemImage: "arrow.up.left.and.arrow.down.right")
                            .labelStyle(.iconOnly)
                            .frame(minWidth: 44, minHeight: 44)
                            .contentShape(.rect)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("\(labels.expand) \(camera.label)")
                    .accessibilityFocused($focusedId, equals: camera.id)
                }
            }
            content(camera)
        }
    }

    private func expanded(_ camera: CameraGridItem) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text(camera.label).font(.headline)
                Spacer()
                Button(labels.collapse, action: collapse)
                    .buttonStyle(SightButtonStyle())
                    .keyboardShortcut(.cancelAction)
            }
            content(camera)
        }
        .accessibilityAction(.escape, collapse)
    }

    private var emptyCell: some View {
        Text(labels.empty)
            .font(.subheadline)
            .foregroundStyle(.secondary)
            .frame(maxWidth: .infinity)
            .aspectRatio(16 / 9, contentMode: .fit)
            .overlay {
                RoundedRectangle(cornerRadius: 12)
                    .strokeBorder(.separator, style: StrokeStyle(lineWidth: 1, dash: [5, 4]))
            }
    }

    private var pager: some View {
        HStack {
            Text("\(currentPage * layout.rawValue + 1)–\(currentPage * layout.rawValue + visible.count) / \(cameras.count)")
                .font(.subheadline)
                .monospacedDigit()
                .foregroundStyle(.secondary)
            Spacer()
            Button(labels.previous) { page = currentPage - 1 }
                .disabled(currentPage == 0)
            Button(labels.next) { page = currentPage + 1 }
                .disabled(currentPage >= pageCount - 1)
        }
        .buttonStyle(SightButtonStyle())
    }

    private func collapse() {
        let previous = expandedId
        expandedId = nil
        focusedId = previous
    }
}
