"use client"

import * as THREE from "three"
import { createRoadUser } from "@/registry/sightui/lib/road-models"
import { useTr } from "@/demos/tr"
import { glowLine, SCENE_TONE, type FlatPoint } from "@/registry/sightui/lib/scene-kit"
import { AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"
import { cn } from "@/lib/utils"

const VIEW: SceneView = { target: [0, 0.72, 0], distance: 7.6, azimuth: 126, elevation: 19, fit: 1.7 }

function setup({ scene }: SceneStage): SceneModel {
  const car = createRoadUser("car", 50, "#9cbdd9")
  scene.add(car.object)

  // Keep the floor markers clear of the tyres as the camera turns.
  const corners: FlatPoint[][] = []
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      corners.push([[side * 1.15, end * 2], [side * 1.15, end * 2.55], [side * 0.65, end * 2.55]])
    }
  }
  const markers = glowLine(corners, { color: SCENE_TONE.info, width: 0.12, power: 1 })
  markers.position.y = 0.02
  scene.add(markers)

  const grid = new THREE.GridHelper(10, 20, "#46515c", "#46515c")
  grid.material.transparent = true
  grid.material.opacity = 0.24
  scene.add(grid)

  return {}
}

export default function VehicleScene({ sway, isLabelled, className }: { sway: number; isLabelled: boolean; className?: string }) {
  const t = useTr()
  const card = cn("block rounded-[12px] px-3 py-2 text-[12.5px] font-semibold leading-none tabular-nums", AR_GLASS)
  return (
    <Scene3D label={t("3D vehicle inspection", "Kiểm tra ô tô 3D")} view={VIEW} setup={setup} sway={sway} hint={t("Drag to turn", "Kéo để xoay")} className={className}>
      {isLabelled && (
        <>
          <ScenePin at={[0, 1.45, 0.3]} offset={[68, -48]} align="left" color={SCENE_TONE.info}>
            <span className={card}>{t("Sedan", "Xe sedan")}</span>
          </ScenePin>
          <ScenePin at={[0.95, 0.35, 1.426]} offset={[-46, 50]} align="right">
            <span className={card}>{t("Wheelbase · 2.85 m", "Trục cơ sở · 2,85 m")}</span>
          </ScenePin>
        </>
      )}
    </Scene3D>
  )
}
