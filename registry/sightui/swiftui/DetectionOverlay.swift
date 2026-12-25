import SwiftUI

/// Draws normalized detections on top of a video or image. Place it in `.overlay { }`
/// on the media view and pass the size of the source media in pixels.
public struct DetectionOverlay: View {
    public enum FrameStyle: Sendable { case box, corners }

    private let detections: [Detection]
    private let mediaSize: CGSize
    private let fit: MediaFit
    private let frameStyle: FrameStyle
    private let strokeWidth: CGFloat
    private let showLabel: Bool
    private let showIcon: Bool
    private let showConfidence: Bool
    private let lowConfidence: Double
    private let isWarning: (Detection) -> Bool
    private let selectedId: String?
    private let onSelect: ((Detection) -> Void)?
    private let labels: [String: String]

    public init(
        detections: [Detection],
        mediaSize: CGSize,
        fit: MediaFit = .contain,
        frameStyle: FrameStyle = .box,
        strokeWidth: CGFloat = 1.5,
        showLabel: Bool = true,
        showIcon: Bool = true,
        showConfidence: Bool = true,
        lowConfidence: Double = 0.5,
        isWarning: @escaping (Detection) -> Bool = { _ in false },
        selectedId: String? = nil,
        onSelect: ((Detection) -> Void)? = nil,
        labels: [String: String] = [:]
    ) {
        self.detections = detections
        self.mediaSize = mediaSize
        self.fit = fit
        self.frameStyle = frameStyle
        self.strokeWidth = strokeWidth
        self.showLabel = showLabel
        self.showIcon = showIcon
        self.showConfidence = showConfidence
        self.lowConfidence = lowConfidence
        self.isWarning = isWarning
        self.selectedId = selectedId
        self.onSelect = onSelect
        self.labels = labels
    }

    public var body: some View {
        GeometryReader { proxy in
            if let frame = fitRect(media: mediaSize, view: proxy.size, fit: fit) {
                ZStack(alignment: .topLeading) {
                    ForEach(rows, id: \.key) { row in
                        item(row.detection, rect: row.detection.box.rect(in: frame), view: proxy.size)
                    }
                }
                .frame(width: proxy.size.width, height: proxy.size.height, alignment: .topLeading)
            }
        }
        .clipped()
        // Boxes must stay locked to the moving object, so they never animate.
        .transaction { $0.animation = nil }
        .environment(\.colorScheme, .dark)
        .accessibilityElement(children: .contain)
    }

    private var rows: [(key: String, detection: Detection)] {
        detections.enumerated().map { index, detection in
            (detection.id.map { "id-\($0)" } ?? "\(detection.label)-\(index)", detection)
        }
    }

    @ViewBuilder
    private func item(_ detection: Detection, rect: CGRect, view: CGSize) -> some View {
        let isSelected = detection.id != nil && detection.id == selectedId
        let isUncertain = detection.confidence < lowConfidence
        let warns = isUncertain || isWarning(detection)
        let color = isSelected ? SightColor.active : warns ? SightColor.warning : SightColor.ok
        let title = labels[detection.label] ?? detection.label
        let corners = isSelected || frameStyle == .corners

        let shape = ZStack {
            Rectangle().fill(color.opacity(isSelected ? 0.10 : 0.04))
            if !corners {
                Rectangle().strokeBorder(
                    color.opacity(0.55),
                    style: StrokeStyle(lineWidth: strokeWidth, dash: isUncertain ? [5, 4] : [])
                )
            }
            CornerMarks().stroke(
                color,
                style: StrokeStyle(lineWidth: strokeWidth + (isSelected ? 1 : 0.5), lineCap: .square)
            )
        }

        Group {
            if let onSelect, detection.id != nil {
                Button { onSelect(detection) } label: { shape }
                    .buttonStyle(.plain)
                    // Small, distant objects still get a 44 pt touch target.
                    .contentShape(.rect.inset(by: min(0, (min(rect.width, rect.height) - 44) / 2)))
                    .accessibilityLabel(title)
                    .accessibilityValue(detection.confidence.formatted(.percent.precision(.fractionLength(0))))
                    .accessibilityAddTraits(isSelected ? .isSelected : [])
            } else {
                shape
                    .allowsHitTesting(false)
                    .accessibilityHidden(true)
            }
        }
        .frame(width: max(0, rect.width), height: max(0, rect.height))
        .offset(x: rect.minX, y: rect.minY)

        if showLabel || showConfidence {
            badge(detection, title: title, color: color, warns: warns)
                .visualEffect { content, badge in
                    let above = rect.minY - badge.size.height - 3
                    return content.offset(
                        x: max(0, min(rect.minX, view.width - badge.size.width)),
                        y: above >= 0 ? above : rect.minY + 3
                    )
                }
                .allowsHitTesting(false)
                .accessibilityHidden(true)
        }
    }

    private func badge(_ detection: Detection, title: String, color: Color, warns: Bool) -> some View {
        HStack(spacing: 4) {
            if showIcon {
                Image(systemName: Self.symbol(for: detection.label))
                    .foregroundStyle(color)
            }
            if showLabel { Text(title) }
            if showConfidence {
                Text(detection.confidence, format: .number.precision(.fractionLength(2)))
                    .monospacedDigit()
            }
        }
        .font(.caption2.weight(.medium))
        .foregroundStyle(warns ? AnyShapeStyle(color) : AnyShapeStyle(.white))
        .lineLimit(1)
        .fixedSize()
        .padding(.horizontal, 7)
        .padding(.vertical, 4)
        .background(SightColor.plate, in: .rect(cornerRadius: 6))
        .overlay { RoundedRectangle(cornerRadius: 6).strokeBorder(.white.opacity(0.18)) }
        // Large text would cover the scene it describes.
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    private static let symbols: [(words: [String], symbol: String)] = [
        (["person", "worker", "pedestrian", "shopper", "face", "hand"], "person.fill"),
        (["truck", "van", "forklift"], "truck.box.fill"),
        (["car", "sedan", "vehicle", "plate", "suv", "bus"], "car.fill"),
        (["bike", "bicycle", "cyclist", "scooter", "motorcycle"], "bicycle"),
        (["box", "parcel", "carton", "pallet", "package"], "shippingbox.fill"),
        (["bag", "backpack", "wallet", "suitcase"], "handbag.fill"),
        (["phone", "laptop", "screen", "tablet"], "iphone"),
        (["cup", "drink", "bottle", "coffee"], "cup.and.saucer.fill"),
        (["food", "meal", "bowl"], "fork.knife"),
        (["fire", "smoke", "spark", "hazard", "leak"], "exclamationmark.triangle.fill"),
        (["cat", "dog", "pet"], "pawprint.fill"),
        (["leaf", "plant", "tomato"], "leaf.fill"),
        (["wrench", "tool", "valve", "bolt"], "wrench.adjustable.fill"),
        (["shirt", "helmet", "hardhat", "vest"], "tshirt.fill"),
    ]

    static func symbol(for label: String) -> String {
        let words = label.lowercased().split { !$0.isLetter }.map(String.init)
        return symbols.first { !Set($0.words).isDisjoint(with: words) }?.symbol ?? "viewfinder"
    }
}

private struct CornerMarks: Shape {
    func path(in rect: CGRect) -> Path {
        let arm = max(4, min(14, rect.width * 0.28, rect.height * 0.28))
        var path = Path()
        for (x, dx) in [(rect.minX, arm), (rect.maxX, -arm)] {
            for (y, dy) in [(rect.minY, arm), (rect.maxY, -arm)] {
                path.move(to: CGPoint(x: x, y: y + dy))
                path.addLine(to: CGPoint(x: x, y: y))
                path.addLine(to: CGPoint(x: x + dx, y: y))
            }
        }
        return path
    }
}
