import type { Detection, DetectionFrame, Size } from "@/registry/sightui/lib/sightui"

export class DetectionFormatError extends Error {
  path: string

  constructor(path: string, message: string) {
    super(`${path}: ${message}`)
    this.name = "DetectionFormatError"
    this.path = path
  }
}

type UltralyticsOptions = Size | { normalized: true }

type SupervisionOptions = Size & {
  fps: number
  frameKey?: string
  classNames?: Record<number, string>
  defaultConfidence?: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function requireRecord(value: unknown, path: string): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new DetectionFormatError(path, `expected an object, got ${JSON.stringify(value)}`)
  }
  return value
}

function requireFiniteNumber(value: unknown, path: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new DetectionFormatError(path, `expected a number, got ${JSON.stringify(value)}`)
  }
  return value
}

function requirePositiveSize(size: Size, pathPrefix = "opts"): void {
  if (
    typeof size.width !== "number" ||
    !Number.isFinite(size.width) ||
    size.width <= 0
  ) {
    throw new DetectionFormatError(
      `${pathPrefix}.width`,
      `expected a positive number, got ${JSON.stringify(size.width)}`
    )
  }
  if (
    typeof size.height !== "number" ||
    !Number.isFinite(size.height) ||
    size.height <= 0
  ) {
    throw new DetectionFormatError(
      `${pathPrefix}.height`,
      `expected a positive number, got ${JSON.stringify(size.height)}`
    )
  }
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n))
}

function normalizeBox(
  minX: number,
  minY: number,
  maxX: number,
  maxY: number,
  opts: UltralyticsOptions,
  path: string
): Detection["box"] | null {
  let rx1: number
  let ry1: number
  let rx2: number
  let ry2: number

  if ("normalized" in opts && opts.normalized) {
    if (
      Math.max(Math.abs(minX), Math.abs(maxX), Math.abs(minY), Math.abs(maxY)) > 1.5
    ) {
      throw new DetectionFormatError(
        path,
        "coordinates look like pixels; pass width and height instead of { normalized: true }"
      )
    }
    rx1 = minX
    ry1 = minY
    rx2 = maxX
    ry2 = maxY
  } else {
    const size = opts as Size
    if (
      size.width > 1 &&
      size.height > 1 &&
      minX >= 0 &&
      minY >= 0 &&
      maxX <= 1 &&
      maxY <= 1 &&
      (maxX > minX || maxY > minY)
    ) {
      throw new DetectionFormatError(
        path,
        "coordinates appear already normalized (0-1); pass { normalized: true }"
      )
    }
    rx1 = minX / size.width
    ry1 = minY / size.height
    rx2 = maxX / size.width
    ry2 = maxY / size.height
  }

  const cx1 = clamp01(rx1)
  const cy1 = clamp01(ry1)
  const cx2 = clamp01(rx2)
  const cy2 = clamp01(ry2)
  const w = cx2 - cx1
  const h = cy2 - cy1
  if (w <= 0 || h <= 0) {
    return null
  }
  return [cx1, cy1, w, h]
}

/**
 * Convert Ultralytics YOLO `result.summary()` JSON rows into SightUI `Detection[]`.
 */
export function fromUltralytics(
  rows: unknown,
  opts: UltralyticsOptions
): Detection[] {
  if (!Array.isArray(rows)) {
    throw new DetectionFormatError("rows", "expected an array")
  }
  if (!("normalized" in opts && opts.normalized)) {
    requirePositiveSize(opts as Size)
  }

  const detections: Detection[] = []
  for (let i = 0; i < rows.length; i++) {
    const rowPath = `rows[${i}]`
    const row = requireRecord(rows[i], rowPath)

    if (typeof row.name !== "string" || row.name.trim().length === 0) {
      throw new DetectionFormatError(
        `${rowPath}.name`,
        `expected a non-empty string, got ${JSON.stringify(row.name)}`
      )
    }

    const confidence = requireFiniteNumber(row.confidence, `${rowPath}.confidence`)
    const rawBox = requireRecord(row.box, `${rowPath}.box`)

    const x1 = requireFiniteNumber(rawBox.x1, `${rowPath}.box.x1`)
    const y1 = requireFiniteNumber(rawBox.y1, `${rowPath}.box.y1`)
    const x2 = requireFiniteNumber(rawBox.x2, `${rowPath}.box.x2`)
    const y2 = requireFiniteNumber(rawBox.y2, `${rowPath}.box.y2`)

    const xs = [x1, x2]
    const ys = [y1, y2]
    for (const key of ["x3", "x4"] as const) {
      if (rawBox[key] !== undefined) {
        xs.push(requireFiniteNumber(rawBox[key], `${rowPath}.box.${key}`))
      }
    }
    for (const key of ["y3", "y4"] as const) {
      if (rawBox[key] !== undefined) {
        ys.push(requireFiniteNumber(rawBox[key], `${rowPath}.box.${key}`))
      }
    }

    const box = normalizeBox(
      Math.min(...xs),
      Math.min(...ys),
      Math.max(...xs),
      Math.max(...ys),
      opts,
      `${rowPath}.box`
    )
    if (!box) continue

    const detection: Detection = {
      label: row.name,
      confidence,
      box,
    }
    if (
      row.track_id !== undefined &&
      row.track_id !== null &&
      String(row.track_id) !== ""
    ) {
      detection.id = String(row.track_id)
    }
    detections.push(detection)
  }

  return detections
}

/**
 * Convert Roboflow Supervision `JSONSink` rows into time-ordered `DetectionFrame[]`.
 */
export function fromSupervision(
  rows: unknown,
  opts: SupervisionOptions
): DetectionFrame[] {
  if (!Array.isArray(rows)) {
    throw new DetectionFormatError("rows", "expected an array")
  }
  requirePositiveSize(opts)
  if (typeof opts.fps !== "number" || !Number.isFinite(opts.fps) || opts.fps <= 0) {
    throw new DetectionFormatError(
      "opts.fps",
      `expected a positive number, got ${JSON.stringify(opts.fps)}`
    )
  }

  const frameKey = opts.frameKey ?? "frame_index"
  const grouped = new Map<number, Detection[]>()

  for (let i = 0; i < rows.length; i++) {
    const rowPath = `rows[${i}]`
    const row = requireRecord(rows[i], rowPath)

    const xMin = requireFiniteNumber(row.x_min, `${rowPath}.x_min`)
    const yMin = requireFiniteNumber(row.y_min, `${rowPath}.y_min`)
    const xMax = requireFiniteNumber(row.x_max, `${rowPath}.x_max`)
    const yMax = requireFiniteNumber(row.y_max, `${rowPath}.y_max`)

    let label: string
    if (typeof row.class_name === "string" && row.class_name.trim().length > 0) {
      label = row.class_name
    } else if (
      typeof row.class_id === "number" &&
      Number.isFinite(row.class_id) &&
      opts.classNames &&
      Object.prototype.hasOwnProperty.call(opts.classNames, row.class_id)
    ) {
      label = opts.classNames[row.class_id]
    } else {
      throw new DetectionFormatError(
        `${rowPath}.class_name`,
        "missing class_name; pass classNames option to map class_id"
      )
    }

    let confidence: number
    if (typeof row.confidence === "number" && Number.isFinite(row.confidence)) {
      confidence = row.confidence
    } else if (
      row.confidence === "" ||
      row.confidence === undefined ||
      row.confidence === null
    ) {
      if (
        typeof opts.defaultConfidence === "number" &&
        Number.isFinite(opts.defaultConfidence)
      ) {
        confidence = opts.defaultConfidence
      } else {
        throw new DetectionFormatError(
          `${rowPath}.confidence`,
          "missing confidence; pass defaultConfidence option"
        )
      }
    } else {
      throw new DetectionFormatError(
        `${rowPath}.confidence`,
        `expected a number, got ${JSON.stringify(row.confidence)}`
      )
    }

    const frameIndex = requireFiniteNumber(row[frameKey], `${rowPath}.${frameKey}`)
    const time = frameIndex / opts.fps

    const box = normalizeBox(
      Math.min(xMin, xMax),
      Math.min(yMin, yMax),
      Math.max(xMin, xMax),
      Math.max(yMin, yMax),
      { width: opts.width, height: opts.height },
      rowPath
    )
    if (!box) continue

    const detection: Detection = {
      label,
      confidence,
      box,
    }
    if (
      row.tracker_id !== undefined &&
      row.tracker_id !== null &&
      String(row.tracker_id) !== ""
    ) {
      detection.id = String(row.tracker_id)
    }

    const list = grouped.get(time)
    if (list) {
      list.push(detection)
    } else {
      grouped.set(time, [detection])
    }
  }

  return Array.from(grouped.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([time, detections]) => ({ time, detections }))
}
