/* eslint-disable @next/next/no-img-element */
"use client"

import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Detection, Fit } from "@/registry/sightui/lib/sightui"
import { ArLayer } from "@/registry/sightui/ui/ar-layer"

/** A photo with an AR layer glued to it, shared by the overlay demos and their cards. */
export function PhotoStage({
  src,
  alt,
  detections,
  fit = "cover",
  className,
  children,
}: {
  src: string
  alt: string
  detections?: Detection[]
  fit?: Fit
  className?: string
  children: ReactNode
}) {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className={cn("relative w-full overflow-hidden rounded-xl bg-black", className)}>
      <img ref={image} src={src} alt={alt} className="h-full w-full" style={{ objectFit: fit }} />
      <ArLayer media={image} detections={detections} fit={fit}>
        {children}
      </ArLayer>
    </div>
  )
}
