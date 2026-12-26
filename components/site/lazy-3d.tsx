"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState, type ComponentType } from "react"
import { cn } from "@/lib/utils"
import type { BodyMap3DProps } from "@/registry/sightui/ui/body-map-3d"
import type { DriveView3DProps } from "@/registry/sightui/ui/drive-view-3d"
import type { HeatField3DProps } from "@/registry/sightui/ui/heat-field-3d"
import type { SiteMap3DProps } from "@/registry/sightui/ui/site-map-3d"

/** How far below the fold a scene starts loading. */
const NEAR = "320px"
const FILL = "absolute inset-0 aspect-auto h-full w-full rounded-none"

const BodyScene = dynamic(() => import("@/registry/sightui/ui/body-map-3d").then((m) => m.BodyMap3D), { ssr: false })
const HeatScene = dynamic(() => import("@/registry/sightui/ui/heat-field-3d").then((m) => m.HeatField3D), { ssr: false })
const SiteScene = dynamic(() => import("@/registry/sightui/ui/site-map-3d").then((m) => m.SiteMap3D), { ssr: false })
const DriveScene = dynamic(() => import("@/registry/sightui/ui/drive-view-3d").then((m) => m.DriveView3D), { ssr: false })

/** Holds the space with a dark stage, and only fetches three.js once the scene is about to be seen. */
export function whenNear<P extends { className?: string }>(Scene: ComponentType<P>, shape: string) {
  return function NearScene(props: P) {
    const ref = useRef<HTMLDivElement | null>(null)
    const [isNear, setNear] = useState(false)

    useEffect(() => {
      const node = ref.current
      if (!node || isNear) return
      const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: NEAR })
      seen.observe(node)
      return () => seen.disconnect()
    }, [isNear])

    return (
      <div
        ref={ref}
        className={cn("relative w-full overflow-hidden rounded-[20px] bg-[radial-gradient(120%_90%_at_50%_20%,#262a2e,#15181a_52%,#0c0e10)]", shape, props.className)}
      >
        {isNear && <Scene {...props} className={FILL} />}
      </div>
    )
  }
}

export const LazyBodyMap3D = whenNear<BodyMap3DProps>(BodyScene, "aspect-[4/5]")
export const LazyHeatField3D = whenNear<HeatField3DProps>(HeatScene, "aspect-video")
export const LazySiteMap3D = whenNear<SiteMap3DProps>(SiteScene, "aspect-video")
export const LazyDriveView3D = whenNear<DriveView3DProps>(DriveScene, "aspect-video")
