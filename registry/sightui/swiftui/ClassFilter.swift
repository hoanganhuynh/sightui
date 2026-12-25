import SwiftUI

public struct ClassFilterLabels: Sendable {
    public var heading = "Classes"
    public var selectAll = "Select all"
    public var emptySelection = "No classes selected"
    public var minConfidence = "Confidence"
    /// Display names keyed by the raw model class.
    public var classes: [String: String] = [:]

    public init() {}
}

/// Choose which object classes are visible and the minimum confidence.
public struct ClassFilter: View {
    private let classes: [LabelCount]
    @Binding private var value: DetectionFilter
    private let labels: ClassFilterLabels

    public init(classes: [LabelCount], value: Binding<DetectionFilter>, labels: ClassFilterLabels = .init()) {
        self.classes = classes
        self._value = value
        self.labels = labels
    }

    private var allHidden: Bool {
        !classes.isEmpty && classes.allSatisfy { value.hidden.contains($0.label) }
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text(labels.heading)
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(.secondary)
                    .accessibilityAddTraits(.isHeader)
                Spacer()
                if allHidden {
                    Button(labels.selectAll) { value.hidden = [] }
                        .buttonStyle(SightButtonStyle())
                }
            }
            if allHidden {
                Text(labels.emptySelection)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            }
            WrapLayout {
                ForEach(classes, id: \.label) { chip($0) }
            }
            VStack(spacing: 4) {
                HStack {
                    Text(labels.minConfidence).foregroundStyle(.secondary)
                    Spacer()
                    Text(value.minConfidence, format: .percent.precision(.fractionLength(0)))
                        .fontWeight(.medium)
                        .monospacedDigit()
                }
                .font(.subheadline)
                .accessibilityHidden(true)
                Slider(value: $value.minConfidence, in: 0...1, step: 0.05) {
                    Text(labels.minConfidence)
                }
                .labelsHidden()
                .tint(SightColor.active)
            }
        }
        .modifier(SightCard())
    }

    private func chip(_ item: LabelCount) -> some View {
        let isOn = !value.hidden.contains(item.label)
        return Button {
            if isOn { value.hidden.insert(item.label) } else { value.hidden.remove(item.label) }
        } label: {
            HStack(spacing: 6) {
                Image(systemName: isOn ? "checkmark.circle.fill" : "circle")
                    .foregroundStyle(isOn ? AnyShapeStyle(SightColor.active) : AnyShapeStyle(.secondary))
                Text(labels.classes[item.label] ?? item.label)
                Text(item.count, format: .number)
                    .foregroundStyle(.secondary)
                    .monospacedDigit()
            }
            .font(.subheadline)
            .foregroundStyle(isOn ? .primary : .secondary)
            .padding(.horizontal, 14)
            .frame(minHeight: 44)
            .overlay { Capsule().strokeBorder(.separator) }
            .contentShape(.capsule)
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(isOn ? .isSelected : [])
    }
}
