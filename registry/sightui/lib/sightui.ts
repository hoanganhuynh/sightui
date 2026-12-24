export type Point = [x: number, y: number]

export type Keypoint = {
  name?: string
  x: number
  y: number
  confidence?: number
}

export type Detection = {
  id?: string
  label: string
  confidence: number
  box: [x: number, y: number, w: number, h: number]
  polygon?: Point[]
  keypoints?: Keypoint[]
  attributes?: Record<string, string | number>
}

export type DetectionFrame = {
  time: number
  detections: Detection[]
}

export type CameraEvent = {
  id: string
  cameraId: string
  type: string
  severity: "info" | "warning" | "critical"
  status: "new" | "confirmed" | "rejected" | "escalated"
  startedAt: string
  endedAt?: string
  snapshotUrl?: string
  detections: Detection[]
}

export type Evidence = {
  time: number
  cameraId?: string
  box?: Detection["box"]
  imageUrl?: string
}

export type VisionAnswerData = {
  question: string
  answer: string
  certainty: "sure" | "unsure"
  evidence: Evidence[]
}

export type Size = {
  width: number
  height: number
}

export type Rect = Size & {
  x: number
  y: number
}

export type Fit = "contain" | "cover" | "fill"

export type DetectionFilter = {
  hidden: string[]
  minConfidence: number
}

function isValidSize(s: Size): boolean {
  return (
    Number.isFinite(s.width) &&
    Number.isFinite(s.height) &&
    s.width > 0 &&
    s.height > 0
  )
}

/**
 * Compute the rendered media rectangle inside a container for `contain`, `cover`, or `fill`.
 */
export function fitRect(media: Size, view: Size, fit: Fit): Rect | null {
  if (!isValidSize(media) || !isValidSize(view)) {
    return null
  }
  if (fit === "fill") {
    return { x: 0, y: 0, width: view.width, height: view.height }
  }
  const scale =
    fit === "contain"
      ? Math.min(view.width / media.width, view.height / media.height)
      : Math.max(view.width / media.width, view.height / media.height)
  const width = media.width * scale
  const height = media.height * scale
  return {
    x: (view.width - width) / 2,
    y: (view.height - height) / 2,
    width,
    height,
  }
}

/**
 * Map a normalized [0..1] detection box into view pixel coordinates using the fitted media frame.
 */
export function boxToView(box: Detection["box"], frame: Rect): Rect {
  const [x, y, w, h] = box
  return {
    x: frame.x + x * frame.width,
    y: frame.y + y * frame.height,
    width: w * frame.width,
    height: h * frame.height,
  }
}

/**
 * Binary-search the latest frame at or before `time` whose age does not exceed `maxAge` seconds.
 */
export function frameAt(
  frames: DetectionFrame[],
  time: number,
  maxAge: number
): DetectionFrame | null {
  if (frames.length === 0 || !Number.isFinite(time) || !Number.isFinite(maxAge) || maxAge < 0) {
    return null
  }
  if (time < frames[0].time) {
    return null
  }

  let lo = 0
  let hi = frames.length - 1
  let best = -1
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1
    if (frames[mid].time <= time) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }

  if (best === -1) {
    return null
  }
  const candidate = frames[best]
  return time - candidate.time <= maxAge ? candidate : null
}

/**
 * Filter detections by hidden label list (so unseen labels remain visible) and minimum confidence.
 */
export function filterDetections(
  detections: Detection[],
  filter: DetectionFilter
): Detection[] {
  const hidden = new Set(filter.hidden)
  return detections.filter(
    (d) => !hidden.has(d.label) && d.confidence >= filter.minConfidence
  )
}

/**
 * Count detections per label, sorted by descending count then ascending label name.
 */
export function labelCounts(
  detections: Detection[]
): { label: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const d of detections) {
    counts.set(d.label, (counts.get(d.label) ?? 0) + 1)
  }
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count
      return a.label < b.label ? -1 : a.label > b.label ? 1 : 0
    })
}
