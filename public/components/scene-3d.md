# 3D Stage

The base for every 3D view: camera, drag to turn, labels pinned to points in space, and a render loop that rests when nobody is looking.

- Mode: `scene`
- Domains: Security & Perimeter, Manufacturing QC, Robotics & Drones, Automotive & Glasses

## Important Warnings

- Everything added to the scene is freed for you when the component goes away.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/scene-3d
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | What the scene shows, for screen readers. |
| `view` | `SceneView` | — | Where the camera stands: target, distance, azimuth, elevation, fov, and fit, the stage shape the distance was picked for. |
| `setup` | `(stage: SceneStage) => SceneModel` | — | Builds the scene once and returns frame and dispose. Keep it stable between renders. |
| `turn` | `number` | `180` | How far people can turn each way, in degrees. 180 is all the way round. |
| `sway` | `number` | `5` | Slow idle movement in degrees. 0 keeps the camera still. |
| `hint` | `string` | `"Drag to turn"` | Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it. |
| `fallback` | `ReactNode` | — | Shown when the device cannot draw 3D. |
| `children` | `ReactNode` | — | Anything to lay over the scene: panels, buttons or your own ScenePin. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import * as THREE from "three"
import { Scene3D, ScenePin, type SceneStage } from "@/components/ui/scene-3d"

const VIEW = { target: [0, 0.5, 0] as [number, number, number], distance: 5, azimuth: 30, elevation: 20 }

function setup({ scene }: SceneStage) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial())
  box.position.y = 0.5
  scene.add(box)
  return { frame: (time: number) => { box.rotation.y = time * 0.3 } }
}

export default function Example() {
  return (
    <Scene3D label="One package" view={VIEW} setup={setup} className="aspect-video">
      <ScenePin at={[0, 1, 0]} offset={[60, -40]} align="left">Package A12</ScenePin>
    </Scene3D>
  )
}
```

## When to use

- Building your own 3D view with three.js and keeping the same feel as the others.
- Pinning real HTML labels, cards or buttons to moving 3D points.

## When not to use

- When a ready-made scene fits: body, heat, site or drive view.
- Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.

## Accessibility

- The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.
- With reduced motion on, the scene stands still and only redraws when something changes.
