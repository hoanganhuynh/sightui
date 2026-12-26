"use client"

import { useEffect, useState, type RefObject } from "react"
import { useLang } from "@/lib/i18n"
import type { Detection, Point } from "@/registry/sightui/lib/sightui"
import { MiniMap, type MapMarker, type MapZone } from "@/registry/sightui/ui/mini-map"

/** The robot's way round the pallet, as one curve through the aisle. Shares of the map's width and height. */
const CURVE: [Point, Point, Point, Point] = [[0.5, 0.9], [0.51, 0.7], [0.64, 0.52], [0.52, 0.28]]
const TRAIL_STEPS = 14
const LIDAR_REACH = 0.15
const BAYS = [
  { top: 0.74, cartons: 28 },
  { top: 0.57, cartons: 28 },
  { top: 0.4, cartons: 28 },
  { top: 0.23, cartons: 28 },
]
const BAY_HEIGHT = 0.14
const TOTAL = BAYS.reduce((sum, bay) => sum + bay.cartons, 0)

const along = (t: number, axis: 0 | 1) => {
  const [a, b, c, d] = CURVE.map((p) => p[axis])
  const m = 1 - t
  return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d
}
const poseAt = (t: number): Point => [along(t, 0), along(t, 1)]

function headingAt(t: number): number {
  const [from, to] = [poseAt(Math.max(0, t - 0.02)), poseAt(Math.min(1, t + 0.02))]
  return (Math.atan2((to[0] - from[0]) * 1.56, from[1] - to[1]) * 180) / Math.PI
}

/** 0 to 1 through the clip, read from the video itself so the map never drifts away from the picture. */
function useClipProgress(videoRef: RefObject<HTMLVideoElement | null> | undefined): number | null {
  const [progress, setProgress] = useState<number | null>(null)
  useEffect(() => {
    const el = videoRef?.current
    if (!el) return
    let frame = 0
    const read = () => {
      if (el.duration > 0 && Number.isFinite(el.duration)) setProgress(Math.max(0, Math.min(1, el.currentTime / el.duration)))
    }
    const tick = () => {
      read()
      if (!el.paused && !el.ended) frame = requestAnimationFrame(tick)
    }
    const play = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(tick)
    }
    read()
    if (!el.paused) play()
    el.addEventListener("play", play)
    el.addEventListener("timeupdate", read)
    el.addEventListener("seeked", read)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener("play", play)
      el.removeEventListener("timeupdate", read)
      el.removeEventListener("seeked", read)
    }
  }, [videoRef])
  return progress
}

/** Top view of aisle 12 over the robot's camera: racks light up as the robot passes and counts them. */
export function WarehouseMiniMap({
  videoRef,
  detections,
}: {
  videoRef?: RefObject<HTMLVideoElement | null>
  detections?: Detection[]
}) {
  const isVi = useLang() === "vi"
  const clip = useClipProgress(videoRef)
  const pallet = detections?.find((d) => /pallet/i.test(d.label))
  const progress = clip ?? (pallet ? Math.max(0, Math.min(1, (pallet.box[1] - 0.39) / 0.3)) : 0.52)
  const robot = poseAt(progress)
  const isSeen = (top: number) => top + BAY_HEIGHT / 2 >= robot[1] - LIDAR_REACH
  const isInFront = (top: number) => isSeen(top) && top + BAY_HEIGHT / 2 <= robot[1] + 0.06
  const counted = BAYS.reduce((sum, bay) => (isSeen(bay.top) ? sum + bay.cartons : sum), 0)

  const zones: MapZone[] = [
    ...BAYS.flatMap(({ top }, i): MapZone[] =>
      ([["L", 0.05], ["R", 0.69]] as const).map(([side, x]) => ({
        id: `${side}${i}`,
        box: [x, top, 0.26, BAY_HEIGHT],
        tone: isInFront(top) ? "active" : isSeen(top) ? "ok" : "neutral",
      }))
    ),
    { id: "pallet", box: [0.34, 0.54, 0.15, 0.12], label: "Pallet", tone: "warn" },
  ]
  const markers: MapMarker[] = [
    { id: "staff", at: [0.52, 0.12], kind: "person", label: isVi ? "Ẩn" : "Anthony" },
    { id: "robot", at: robot, kind: "robot", heading: headingAt(progress) },
  ]
  const steps = Array.from({ length: TRAIL_STEPS + 1 }, (_, i) => i / TRAIL_STEPS)

  return (
    <div data-warehouse-minimap="" data-keep-out="" className="pointer-events-none absolute bottom-3 left-3 z-20 hidden w-[232px] sm:block">
      <MiniMap
        label={isVi ? "Bản đồ lối 12 và vị trí robot" : "Map of aisle 12 with the robot's position"}
        aspect={1.56}
        zones={zones}
        path={steps.map((s) => poseAt(s * progress))}
        route={steps.map((s) => poseAt(progress + s * (1 - progress)))}
        markers={markers}
      />
      <span className="absolute bottom-2 right-2.5 rounded-full bg-[rgba(16,18,20,.82)] px-2 py-0.5 text-[11.5px] font-medium text-white tabular-nums">
        {`${counted}/${TOTAL} ${isVi ? "thùng" : "boxes"}`}
      </span>
    </div>
  )
}
