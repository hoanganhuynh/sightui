/** Keeps on-camera labels readable: they step aside for each other and for fixed controls, and the least important ones give way. */

export interface LabelBox {
  x: number
  y: number
  width: number
  height: number
}

export interface PlacedLabel extends LabelBox {
  /** Higher numbers are placed first. */
  priority?: number
}

export interface LabelSpot {
  dx: number
  dy: number
  isHidden: boolean
}

export interface LabelLayoutOptions {
  /** Areas labels must stay out of, such as buttons and inset pictures. */
  keepOut?: readonly LabelBox[]
  gap?: number
  /** How far a label may move from its object before it is hidden instead. */
  maxShift?: number
  maxVisible?: number
}

const HIDDEN: LabelSpot = { dx: 0, dy: 0, isHidden: true }
const EDGE = 4

const touches = (a: LabelBox, b: LabelBox, gap: number) =>
  a.x < b.x + b.width + gap && b.x < a.x + a.width + gap && a.y < b.y + b.height + gap && b.y < a.y + a.height + gap

function candidates(label: LabelBox, taken: readonly LabelBox[], gap: number): [dx: number, dy: number][] {
  const step = gap + 0.5
  const sideways = [0]
  const upright = [0]
  for (const box of taken) {
    upright.push(box.y - label.height - step - label.y, box.y + box.height + step - label.y)
    sideways.push(box.x - label.width - step - label.x, box.x + box.width + step - label.x)
  }
  return [
    ...upright.map((dy): [number, number] => [0, dy]),
    ...sideways.map((dx): [number, number] => [dx, 0]),
  ]
}

/** Returns one spot per label, in the order given. */
export function layoutLabels(
  labels: readonly PlacedLabel[],
  view: { width: number; height: number },
  { keepOut = [], gap = 3, maxShift = 64, maxVisible = Infinity }: LabelLayoutOptions = {}
): LabelSpot[] {
  const order = labels.map((_, i) => i).sort((a, b) => (labels[b].priority ?? 0) - (labels[a].priority ?? 0) || a - b)
  const spots: LabelSpot[] = labels.map(() => HIDDEN)
  const placed: LabelBox[] = []

  for (const i of order) {
    if (placed.length >= maxVisible) break
    const label = labels[i]
    const taken = [...keepOut, ...placed]
    const isInside = (box: LabelBox) =>
      box.x >= Math.min(EDGE, label.x) &&
      box.y >= Math.min(EDGE, label.y) &&
      box.x + box.width <= Math.max(view.width - EDGE, label.x + label.width) &&
      box.y + box.height <= Math.max(view.height - EDGE, label.y + label.height)
    const free = candidates(label, taken, gap)
      .filter(([dx, dy]) => Math.abs(dx) + Math.abs(dy) <= maxShift)
      .sort((a, b) => Math.abs(a[0]) + Math.abs(a[1]) - Math.abs(b[0]) - Math.abs(b[1]))
      .find(([dx, dy]) => {
        const box = { ...label, x: label.x + dx, y: label.y + dy }
        return isInside(box) && !taken.some((other) => touches(box, other, gap))
      })
    if (!free) continue
    const [dx, dy] = free
    spots[i] = { dx, dy, isHidden: false }
    placed.push({ x: label.x + dx, y: label.y + dy, width: label.width, height: label.height })
  }
  return spots
}

const NARROW = 480

const readBox = (rect: Element | null): LabelBox | null => {
  if (!rect) return null
  const [x, y, width, height] = ["x", "y", "width", "height"].map((name) => Number(rect.getAttribute(name)))
  return [x, y, width, height].every(Number.isFinite) && width > 0 ? { x, y, width, height } : null
}

/**
 * Lays out every `[data-badge]` in an overlay whose viewBox is its own size in pixels.
 * Anything marked `data-keep-out` beside the overlay (or inside the nearest `data-label-area`) is left clear.
 * `data-priority` on a badge decides who stays; `data-lead` marks a line that only fits the original spot.
 */
export function arrangeLabels(svg: SVGSVGElement | null, view: { width: number; height: number }): void {
  if (!svg || view.width <= 0) return
  const badges = [...svg.querySelectorAll<SVGGElement>("[data-badge]")]
  if (badges.length === 0) return
  const frame = svg.getBoundingClientRect()
  if (frame.width <= 0) return

  const scale = view.width / frame.width
  const keepOut = [...((svg.closest("[data-label-area]") ?? svg.parentElement)?.querySelectorAll("[data-keep-out]") ?? [])]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0)
    .map((r) => ({
      x: (r.left - frame.left) * scale,
      y: (r.top - frame.top) * scale,
      width: r.width * scale,
      height: r.height * scale,
    }))
  const items = badges.flatMap((el) => {
    const box = readBox(el.querySelector("[data-badge-box]") ?? el.querySelector("rect"))
    return box ? [{ el, box: { ...box, priority: Number(el.dataset.priority ?? 0) } }] : []
  })
  const isNarrow = view.width < NARROW
  const spots = layoutLabels(items.map((item) => item.box), view, {
    keepOut,
    maxShift: isNarrow ? 44 : 96,
    maxVisible: isNarrow ? 3 : Infinity,
  })

  items.forEach(({ el }, i) => {
    const { dx, dy, isHidden } = spots[i]
    const hasMoved = dx !== 0 || dy !== 0
    el.style.visibility = isHidden ? "hidden" : ""
    el.style.transform = hasMoved ? `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)` : ""
    const lead = el.parentElement?.querySelector<SVGGElement>(":scope > [data-lead]")
    if (lead) lead.style.visibility = isHidden || hasMoved ? "hidden" : ""
  })
}

const FALLBACK_LETTER = 0.58
/** Labels set their digits in equal widths, which is a little wider than a plain measurement. */
const DIGIT_EXTRA = 0.12
const widths = new Map<string, number>()
let pen: CanvasRenderingContext2D | null | undefined

/** Real width of a line of text in the page's own font, so a label is exactly as wide as its words. */
export function textWidth(text: string, size: number, weight = 500): number {
  if (typeof document === "undefined") return text.length * size * FALLBACK_LETTER
  pen ??= document.createElement("canvas").getContext("2d")
  if (!pen) return text.length * size * FALLBACK_LETTER
  const key = `${weight}|${size}|${text}`
  const known = widths.get(key)
  if (known !== undefined) return known
  pen.font = `${weight} ${size}px ${getComputedStyle(document.body).fontFamily || "sans-serif"}`
  const digits = text.match(/\d/g)?.length ?? 0
  const width = pen.measureText(text).width + digits * size * DIGIT_EXTRA
  // Before the page font arrives the width is only a stand-in, so it is not kept.
  if (document.fonts?.status === "loaded") widths.set(key, width)
  return width
}
