"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import type { Rect } from "@/registry/sightui/lib/sightui"
import { AR_GLASS, AR_TONE, ArSheet, ArStroke, useArLayer, type ArAnchor, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArLoupeProps = {
  at: ArAnchor
  label?: string
  dock?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
  size?: number
  padding?: number
  tone?: ArTone
  className?: string
}

const MARGIN_PX = 16
const POINT_REGION_PX = 48

/** Square region around the anchor, in layer pixels. */
function regionOf(box: Rect, padding: number): Rect {
  const side = Math.max(POINT_REGION_PX / 2, box.width, box.height) * (1 + padding * 2)
  return { x: box.x + box.width / 2 - side / 2, y: box.y + box.height / 2 - side / 2, width: side, height: side }
}

/** Four rounded corners around a region, like a camera focus frame. */
function cornerTicks({ x, y, width, height }: Rect): string {
  const [x2, y2] = [x + width, y + height]
  const arm = Math.min(width, height) * 0.22
  const q = arm * 0.5
  return [
    `M${x} ${y + arm}V${y + q}Q${x} ${y} ${x + q} ${y}H${x + arm}`,
    `M${x2 - arm} ${y}H${x2 - q}Q${x2} ${y} ${x2} ${y + q}V${y + arm}`,
    `M${x2} ${y2 - arm}V${y2 - q}Q${x2} ${y2} ${x2 - q} ${y2}H${x2 - arm}`,
    `M${x + arm} ${y2}H${x + q}Q${x} ${y2} ${x} ${y2 - q}V${y2 - arm}`,
  ].join("")
}

/** A magnifier fed by the running video, parked in a corner and tied to the spot it shows. */
export function ArLoupe({
  at,
  label,
  dock = "top-right",
  size = 128,
  padding = 0.15,
  tone = "info",
  className,
}: ArLoupeProps) {
  const { locate, frame, view, media } = useArLayer()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const box = locate(at)
  const region = box ? regionOf(box, padding) : null
  const regionRef = useRef<{ region: Rect; frame: Rect } | null>(null)

  useEffect(() => {
    regionRef.current = region ? { region, frame } : null
  })

  const isShown = region !== null
  useEffect(() => {
    const el = media.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!isShown || !el || !canvas || !ctx) return
    let raf = 0
    const draw = () => {
      const now = regionRef.current
      const isVideo = "videoWidth" in el
      const mediaWidth = isVideo ? el.videoWidth : el.naturalWidth
      const isReady = isVideo ? el.readyState >= 2 : el.complete
      if (now && isReady && mediaWidth > 0) {
        const k = mediaWidth / now.frame.width
        ctx.drawImage(
          el,
          (now.region.x - now.frame.x) * k,
          (now.region.y - now.frame.y) * k,
          now.region.width * k,
          now.region.height * k,
          0,
          0,
          canvas.width,
          canvas.height
        )
      }
      cancelAnimationFrame(raf)
      if (isVideo && !el.paused) raf = requestAnimationFrame(draw)
    }
    draw()
    const events = ["play", "seeked", "loadeddata", "load"]
    events.forEach((name) => el.addEventListener(name, draw))
    return () => {
      cancelAnimationFrame(raf)
      events.forEach((name) => el.removeEventListener(name, draw))
    }
  }, [media, isShown])

  if (!region) return null

  const isLeft = dock.endsWith("left")
  const isTop = dock.startsWith("top")
  const side = Math.min(size, view.width * 0.4, view.height * 0.6)
  const cx = isLeft ? MARGIN_PX + side / 2 : view.width - MARGIN_PX - side / 2
  const cy = isTop ? MARGIN_PX + side / 2 : view.height - MARGIN_PX - side / 2
  const [rx, ry, r] = [region.x + region.width / 2, region.y + region.height / 2, region.width / 2]
  const distance = Math.hypot(cx - rx, cy - ry) || 1
  const [ux, uy] = [(cx - rx) / distance, (cy - ry) / distance]
  const start = [rx + ux * r, ry + uy * r]
  const end = [cx - ux * (side / 2), cy - uy * (side / 2)]

  return (
    <div data-ar-loupe="" className="contents">
      <ArSheet>
        <ArStroke d={cornerTicks(region)} tone={tone} width={1.75} />
        {distance > r + side / 2 && <ArStroke d={`M${start[0]} ${start[1]}L${end[0]} ${end[1]}`} tone="neutral" width={1.25} flow />}
      </ArSheet>
      <figure
        className={cn(
          "absolute m-0 flex flex-col items-center",
          isLeft ? "left-4" : "right-4",
          isTop ? "top-4" : "bottom-4",
          className
        )}
        style={{ width: side, height: side }}
      >
        <canvas
          ref={canvasRef}
          width={size * 2}
          height={size * 2}
          aria-hidden="true"
          className="h-full w-full rounded-[26%] bg-[#111315] shadow-[0_0_0_1px_rgba(255,255,255,.55),0_0_0_5px_rgba(30,32,34,.62),0_0_0_6px_rgba(255,255,255,.16),0_18px_36px_-6px_rgba(0,0,0,.6)]"
        />
        {label && (
          <figcaption
            className={cn(
              "absolute bottom-2 inline-flex w-max max-w-[calc(100%-16px)] items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-semibold leading-none",
              AR_GLASS
            )}
          >
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: AR_TONE[tone] }} />
            <span className="truncate">{label}</span>
          </figcaption>
        )}
      </figure>
    </div>
  )
}
