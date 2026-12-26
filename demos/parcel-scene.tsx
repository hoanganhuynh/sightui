"use client"

import * as THREE from "three"
import { useTr } from "@/demos/tr"
import { glowLine, SCENE_TONE, type FlatPoint } from "@/registry/sightui/lib/scene-kit"
import { AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"
import { cn } from "@/lib/utils"

const BOX = { width: 2.4, height: 1.5, depth: 1.7 }
const VIEW: SceneView = { target: [0, 0.72, 0], distance: 6.4, azimuth: 34, elevation: 24 }

/** Rectangle of light a little larger than the parcel. */
function outline(grow: number): FlatPoint[] {
  const x = BOX.width / 2 + grow
  const z = BOX.depth / 2 + grow
  return [[-x, -z], [x, -z], [x, z], [-x, z], [-x, -z]]
}

function setup({ scene }: SceneStage): SceneModel {
  scene.add(new THREE.HemisphereLight("#dfe8ef", "#1a1d20", 1.5))
  const key = new THREE.DirectionalLight("#ffffff", 2.4)
  key.position.set(3, 5, 4)
  scene.add(key)

  const shape = new THREE.BoxGeometry(BOX.width, BOX.height, BOX.depth)
  const shell = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ color: "#59636c", roughness: 0.55, transparent: true, opacity: 0.4, depthWrite: false }))
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(shape), new THREE.LineBasicMaterial({ color: "#dfe9f0", transparent: true, opacity: 0.75 }))
  const parcel = new THREE.Group()
  parcel.position.y = BOX.height / 2
  parcel.add(shell, edges)

  const lamp = new THREE.MeshStandardMaterial({ color: "#d9e2e8", roughness: 0.35, metalness: 0.15 })
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.14, 48), lamp)
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.62, 24), lamp)
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.46, 0.44, 48, 1, true), new THREE.MeshStandardMaterial({ color: "#ffb84d", emissive: "#ff8a1f", emissiveIntensity: 0.45, side: THREE.DoubleSide }))
  base.position.y = 0.12
  stem.position.y = 0.46
  shade.position.y = 0.92
  scene.add(parcel, base, stem, shade)

  const sweep = glowLine([outline(0.06)], { color: SCENE_TONE.info, width: 0.34, power: 1.5 })
  const floor = glowLine([outline(0.5)], { color: SCENE_TONE.neutral, width: 0.14, power: 0.5 })
  floor.position.y = 0.01
  scene.add(sweep, floor)

  return {
    frame: (time, _dt, intro) => {
      sweep.position.y = BOX.height * (0.5 - 0.5 * Math.cos(time * 0.9)) * intro
    },
  }
}

export default function ParcelScene({ sway, isLabelled, className }: { sway: number; isLabelled: boolean; className?: string }) {
  const t = useTr()
  const card = cn("block rounded-[12px] px-3 py-2 text-[12.5px] font-semibold leading-none tabular-nums", AR_GLASS)
  return (
    <Scene3D label={t("Parcel with a lamp inside", "Kiện hàng có chiếc đèn bên trong")} view={VIEW} setup={setup} sway={sway} hint={t("Drag to turn", "Kéo để xoay")} className={className}>
      {isLabelled && (
        <>
          <ScenePin at={[0, 1.1, 0]} offset={[96, -70]} align="left" color={SCENE_TONE.warn}>
            <span className={card}>{t("Table lamp, glass", "Đèn bàn, thuỷ tinh")}</span>
          </ScenePin>
          <ScenePin at={[-BOX.width / 2, 0.2, BOX.depth / 2]} offset={[-54, 46]} align="right">
            <span className={card}>48 × 34 × 30 cm</span>
          </ScenePin>
        </>
      )}
    </Scene3D>
  )
}
