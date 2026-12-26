import * as THREE from "three"
import { createRoadUser, type RoadUserKind } from "@/registry/sightui/lib/road-models"
import { SCENE_TONE, type SceneTone } from "@/registry/sightui/lib/scene-kit"

export type SiteBlock = {
  /** Middle of the footprint, in metres: x to the right, z towards the viewer. */
  at: [x: number, z: number]
  size: [width: number, height: number, depth: number]
  /** Turn in degrees. */
  turn?: number
  look?: "building" | "rack" | "low"
  /** Height of its underside above the ground, for upper floors, beams and crane arms. */
  lift?: number
}

/** A parked car, a person, a box: anything that stands still on the site. */
export type SiteThing = {
  at: [x: number, z: number]
  kind: RoadUserKind
  /** Which way it faces, in degrees: 0 is away from the viewer, 90 is to the right. */
  turn?: number
  tone?: SceneTone
  /** Puts a rider on a motorbike or bicycle. Without it the bike is parked. */
  hasRider?: boolean
}

/** A painted line on the ground: bay lines, stop lines, the bars of a crossing. */
export type SiteMark = { from: [x: number, z: number]; to: [x: number, z: number]; width?: number }

export type SiteRoad = { from: [x: number, z: number]; to: [x: number, z: number]; width?: number }

export type SitePlan = {
  /** Half the width and depth of the site in metres. */
  half: [x: number, z: number]
  blocks: SiteBlock[]
  roads?: SiteRoad[]
  marks?: SiteMark[]
  things?: SiteThing[]
}

/** Small repeatable random numbers, so a generated site looks the same on every visit. */
export function seeded(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const STREET = 9
const LOT = 27

/** City streets: lots split into a few buildings, taller towards the middle, parks left open. */
export function cityPlan(seed = 7, half = 110): SitePlan {
  const random = seeded(seed)
  const step = LOT + STREET
  const count = Math.ceil(half / step)
  const blocks: SiteBlock[] = []
  for (let gx = -count; gx < count; gx++) {
    for (let gz = -count; gz < count; gz++) {
      const [cx, cz] = [(gx + 0.5) * step, (gz + 0.5) * step]
      if (Math.abs(cx) > half || Math.abs(cz) > half || random() < 0.08) continue
      const middle = 1 - Math.min(1, Math.hypot(cx, cz) / (half * 1.05))
      const isSplit = random() > 0.3
      const cuts = isSplit ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, 0]]
      cuts.forEach(([sx, sz]) => {
        if (isSplit && random() < 0.1) return
        const base = isSplit ? LOT / 2 - 1.2 : LOT
        const [w, d] = [base * (0.76 + random() * 0.24), base * (0.76 + random() * 0.24)]
        const tower = random() > 0.8 ? 1.7 : 1
        const h = (5 + random() * 9 + middle * middle * 28 * random()) * tower
        const at: [number, number] = [cx + (sx * LOT) / 4, cz + (sz * LOT) / 4]
        blocks.push({ at, size: [w, h, d] })
        // A set-back top floor gives the skyline some shape.
        if (h > 16 && random() > 0.35) blocks.push({ at, size: [w * 0.62, h * (1.14 + random() * 0.14), d * 0.62] })
      })
    }
  }
  const lines = Array.from({ length: count * 2 + 1 }, (_, i) => (i - count) * step).filter((v) => Math.abs(v) <= half)
  const roads = lines.flatMap((v): SiteRoad[] => [
    { from: [v, -half], to: [v, half], width: v === 0 ? 11 : 7 },
    { from: [-half, v], to: [half, v], width: v === 0 ? 11 : 7 },
  ])
  return { half: [half, half], blocks, roads }
}

/** Rows of racks with aisles between them, for warehouses, stores and stock rooms. */
export function rackPlan(rows = 6, columns = 2, half: [number, number] = [34, 22]): SitePlan {
  const blocks: SiteBlock[] = []
  const [bay, gap] = [(half[0] * 2 - 14) / columns, (half[1] * 2 - 8) / rows]
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      blocks.push({ at: [-half[0] + 7 + bay * (c + 0.5), -half[1] + 4 + gap * (r + 0.5)], size: [bay - 6, 5.2, 2.5], look: "rack" })
    }
  }
  return { half, blocks }
}

const MAX_SECTORS = 8

export type SectorUniform = {
  uSectorAt: { value: THREE.Vector4[] }
  uSectorAim: { value: THREE.Vector4[] }
  uSectorColor: { value: THREE.Color[] }
  uSectorCount: { value: number }
}

export function sectorUniforms(): SectorUniform {
  return {
    uSectorAt: { value: Array.from({ length: MAX_SECTORS }, () => new THREE.Vector4()) },
    uSectorAim: { value: Array.from({ length: MAX_SECTORS }, () => new THREE.Vector4()) },
    uSectorColor: { value: Array.from({ length: MAX_SECTORS }, () => new THREE.Color()) },
    uSectorCount: { value: 0 },
  }
}

export { MAX_SECTORS }

/** Adds up the light every camera throws on a point on the ground or on a wall. */
const sectorLight = /* glsl */ `
  uniform vec4 uSectorAt[${MAX_SECTORS}];
  uniform vec4 uSectorAim[${MAX_SECTORS}];
  uniform vec3 uSectorColor[${MAX_SECTORS}];
  uniform int uSectorCount;
  uniform float uTime;
  uniform float uIntro;
  vec4 sectorLight(vec3 p) {
    vec4 sum = vec4(0.0);
    for (int i = 0; i < ${MAX_SECTORS}; i++) {
      if (i >= uSectorCount) break;
      vec2 to = p.xz - uSectorAt[i].xy;
      float d = length(to);
      float range = uSectorAt[i].w * smoothstep(0.35, 1.0, uIntro);
      float side = acos(clamp(dot(to / max(d, 0.001), uSectorAim[i].xy), -1.0, 1.0));
      float px = fwidth(d) + 0.0001;
      float in_ = smoothstep(uSectorAim[i].z, uSectorAim[i].z - 0.03, side) * smoothstep(range, range - px * 2.0, d);
      float fade = 0.22 + 0.5 * (1.0 - d / max(range, 0.01));
      float rim = (1.0 - smoothstep(0.0, px * 2.2, abs(d - range + px * 2.0))) * step(side, uSectorAim[i].z);
      float edge = (1.0 - smoothstep(0.0, px * 1.6, abs(side - uSectorAim[i].z) * d)) * step(d, range);
      float ring = exp(-pow((fract(uTime * 0.16 + float(i) * 0.37) * range - d) / (range * 0.035 + 0.01), 2.0)) * 0.55;
      float a = in_ * (fade + ring) + max(rim, edge) * 0.85;
      sum.rgb += uSectorColor[i] * a;
      sum.a = max(sum.a, a);
    }
    return sum;
  }
`

const noise = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
`

export type SiteUniforms = SectorUniform & { uTime: { value: number }; uIntro: { value: number } }

/** Every block in one draw call: clay walls, faint window grid, bright roof edge, lit by the cameras around it. */
export function createBlocks(plan: SitePlan, uniforms: SiteUniforms): THREE.InstancedMesh {
  const geometry = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const looks = new Float32Array(plan.blocks.map((b) => (b.look === "rack" ? 1 : b.look === "low" ? 2 : 0)))
  geometry.setAttribute("look", new THREE.InstancedBufferAttribute(looks, 1))
  const material = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uHalf: { value: new THREE.Vector2(...plan.half) } },
    vertexShader: /* glsl */ `
      attribute float look;
      uniform float uIntro;
      varying vec3 vWorld; varying vec3 vNormal; varying vec3 vLocal; varying vec3 vSize; varying float vLook; varying vec2 vBase;
      void main() {
        vec3 size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vec2 base = instanceMatrix[3].xz;
        // Buildings rise in a wave from the middle outwards.
        float wait = clamp(length(base) / 160.0, 0.0, 0.45);
        float grow = smoothstep(wait, wait + 0.5, uIntro);
        vec3 p = position; p.y *= max(0.001, grow);
        vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWorld = world.xyz; vLocal = position; vSize = size; vLook = look; vBase = base;
        vNormal = normalize(mat3(instanceMatrix) * (normal / (size * size)));
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      ${sectorLight}
      ${noise}
      uniform vec2 uHalf;
      varying vec3 vWorld; varying vec3 vNormal; varying vec3 vLocal; varying vec3 vSize; varying float vLook; varying vec2 vBase;
      void main() {
        vec3 n = normalize(vNormal);
        float isTop = step(0.9, n.y);
        float key = clamp(dot(n, normalize(vec3(-0.55, 0.75, 0.5))), 0.0, 1.0);
        float shade = 0.016 + 0.062 * key + 0.012 * hash(vBase);
        // Walls darken towards the street, as they would between neighbours.
        shade *= mix(0.42 + 0.58 * smoothstep(0.0, 16.0, vWorld.y), 1.0, isTop);
        vec3 color = vec3(0.86, 0.93, 1.0) * shade;

        vec2 wall = vec2(abs(n.x) > 0.5 ? vLocal.z * vSize.z : vLocal.x * vSize.x, vWorld.y);
        vec2 pitch = vLook > 0.5 && vLook < 1.5 ? vec2(1.6, 1.3) : vec2(1.5, 2.4);
        vec2 grid = wall / pitch;
        bool isRack = vLook > 0.5 && vLook < 1.5;
        vec2 pane = isRack ? vec2(0.43) : vec2(0.3, 0.2);
        vec2 line = 1.0 - smoothstep(vec2(0.0), fwidth(grid) * 1.2, abs(fract(grid) - 0.5) - pane);
        float far = 1.0 - smoothstep(0.25, 0.8, max(fwidth(grid).x, fwidth(grid).y));
        float isOn = step(0.8, hash(floor(grid) + floor(vBase * 3.0))) * far * (1.0 - isTop) * step(vLook, 0.5);
        color += vec3(1.0, 0.9, 0.72) * isOn * line.x * line.y * (0.12 + 0.3 * hash(floor(grid) * 1.3));
        color *= 1.0 - (1.0 - isOn) * line.x * line.y * far * (1.0 - isTop) * step(vLook, 0.5) * 0.35;
        if (isRack) {
          // Boxes on shelves: every slot has its own shade, and some are empty.
          float slot = hash(floor(grid) + vBase * 1.7);
          color += vec3(0.95, 0.97, 1.0) * min(line.x, line.y) * far * (1.0 - isTop) * step(0.2, slot) * slot * slot * 0.085;
        }

        // Hairline along the top edges.
        vec3 toEdge = (0.5 - abs(vec3(vLocal.x, vLocal.y - 0.5, vLocal.z))) * vSize;
        float px = length(fwidth(vWorld)) * 0.75;
        float roof = isTop * (1.0 - smoothstep(0.0, px * 1.5, min(toEdge.x, toEdge.z)));
        float lip = (1.0 - isTop) * step(0.5, vLocal.y) * (1.0 - smoothstep(0.0, px * 1.5, toEdge.y));
        color += vec3(0.7, 0.82, 0.92) * max(roof, lip) * 0.24;

        vec4 lit = sectorLight(vWorld);
        color += lit.rgb * mix(0.42, 0.6, isTop) * exp(-vWorld.y * 0.02) * 0.42;
        // The far side of the site melts into the background.
        vec2 rim = abs(vWorld.xz) / uHalf;
        float away = smoothstep(0.62, 1.05, max(length(rim) * 0.78, max(rim.x, rim.y)));
        gl_FragColor = vec4(color, 1.0 - away);
        #include <colorspace_fragment>
      }`,
    transparent: true,
  })
  const mesh = new THREE.InstancedMesh(geometry, material, plan.blocks.length)
  const node = new THREE.Object3D()
  plan.blocks.forEach((b, i) => {
    node.position.set(b.at[0], b.lift ?? 0, b.at[1])
    node.rotation.set(0, THREE.MathUtils.degToRad(b.turn ?? 0), 0)
    node.scale.set(...b.size)
    node.updateMatrix()
    mesh.setMatrixAt(i, node.matrix)
  })
  mesh.frustumCulled = false
  return mesh
}

/** Ground with a fine grid, soft contact shadows under the blocks and the coverage of every camera drawn on it. */
export function createGround(plan: SitePlan, uniforms: SiteUniforms, cell: number): THREE.Mesh {
  const [shadow, paint] = [shadowTexture(plan), paintTexture(plan)]
  const material = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uHalf: { value: new THREE.Vector2(...plan.half) }, uShadow: { value: shadow }, uPaint: { value: paint }, uCell: { value: cell } },
    vertexShader: "varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: /* glsl */ `
      ${sectorLight}
      uniform vec2 uHalf; uniform sampler2D uShadow; uniform sampler2D uPaint; uniform float uCell;
      varying vec3 vWorld;
      void main() {
        vec2 grid = vWorld.xz / uCell;
        vec2 l = abs(fract(grid - 0.5) - 0.5) / fwidth(grid);
        float line = 1.0 - min(min(l.x, l.y), 1.0);
        vec2 uv = vWorld.xz / (uHalf * 2.0) + 0.5;
        float dark = texture2D(uShadow, uv).r;
        vec2 paint = texture2D(uPaint, uv).gb;
        vec3 color = vec3(0.011, 0.013, 0.016) + vec3(0.6, 0.75, 0.9) * line * 0.02 * (1.0 - paint.x);
        color += vec3(0.7, 0.85, 1.0) * paint.x * 0.012 + vec3(0.9, 0.96, 1.0) * paint.y * 0.13;
        color *= 1.0 - dark * 0.8;
        vec4 lit = sectorLight(vWorld);
        color += lit.rgb * (1.0 - dark * 0.55) * 0.42;
        vec2 rim = abs(vWorld.xz) / uHalf;
        float away = smoothstep(0.62, 1.05, max(length(rim) * 0.78, max(rim.x, rim.y)));
        gl_FragColor = vec4(color, 1.0 - away);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(plan.half[0] * 2.2, plan.half[1] * 2.2).rotateX(-Math.PI / 2), material)
  mesh.renderOrder = -2
  return mesh
}

const PAINT_PX = 2048
const ROAD_FILL = "rgb(0,255,0)"
const LINE_FILL = "rgb(0,255,255)"

/** Road surfaces in the green channel, painted lines in the blue one. Drawn once, in metres. */
function paintTexture(plan: SitePlan): THREE.Texture {
  const { roads = [], marks = [] } = plan
  const size = roads.length + marks.length > 0 ? PAINT_PX : 4
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (ctx) {
    const stroke = ({ from, to }: { from: [number, number]; to: [number, number] }, width: number, color: string, dash: number[] = []) => {
      ctx.beginPath()
      ctx.setLineDash(dash)
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.moveTo(...from)
      ctx.lineTo(...to)
      ctx.stroke()
    }
    const widthOf = (road: SiteRoad) => road.width ?? 7
    ctx.fillStyle = "#000"
    ctx.fillRect(0, 0, size, size)
    ctx.setTransform(size / (plan.half[0] * 2), 0, 0, size / (plan.half[1] * 2), size / 2, size / 2)
    roads.forEach((road) => stroke(road, widthOf(road) + 0.4, LINE_FILL))
    roads.forEach((road) => stroke(road, widthOf(road), ROAD_FILL))
    roads.forEach((road) => stroke(road, 0.18, LINE_FILL, [2.6, 2.6]))
    // Lines stop where two roads meet.
    roads.forEach((road, i) => {
      const [dx, dz] = [road.to[0] - road.from[0], road.to[1] - road.from[1]]
      const long = Math.hypot(dx, dz)
      const [nx, nz] = [(-dz / long) * widthOf(road) * 0.5, (dx / long) * widthOf(road) * 0.5]
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(road.from[0] + nx, road.from[1] + nz)
      ctx.lineTo(road.to[0] + nx, road.to[1] + nz)
      ctx.lineTo(road.to[0] - nx, road.to[1] - nz)
      ctx.lineTo(road.from[0] - nx, road.from[1] - nz)
      ctx.clip()
      roads.forEach((other, k) => k !== i && stroke(other, widthOf(other), ROAD_FILL))
      ctx.restore()
    })
    marks.forEach((mark) => stroke(mark, mark.width ?? 0.18, LINE_FILL))
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false
  texture.anisotropy = 8
  return texture
}

const THING_CLAY = "#7C858D"
const NEVER_FAR = 1e6

/** Parked cars, people and boxes as small clay models. */
export function createThings(things: SiteThing[]): THREE.Object3D[] {
  return things.map((thing) => {
    const model = createRoadUser(thing.kind, NEVER_FAR, THING_CLAY, thing.hasRider ?? false)
    if (thing.tone) model.setTone(SCENE_TONE[thing.tone])
    model.object.position.set(thing.at[0], 0, thing.at[1])
    model.object.rotation.y = -THREE.MathUtils.degToRad(thing.turn ?? 0)
    return model.object
  })
}

/** Blurred footprints, drawn once. Much cheaper than live shadows and softer too. */
function shadowTexture(plan: SitePlan): THREE.Texture {
  const size = 512
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.fillStyle = "#000"
    ctx.fillRect(0, 0, size, size)
    ctx.fillStyle = "#fff"
    const [sx, sz] = [size / (plan.half[0] * 2), size / (plan.half[1] * 2)]
    ctx.filter = `blur(${Math.max(2, sx * 1.8).toFixed(1)}px)`
    plan.blocks.filter((b) => !b.lift).forEach((b) => {
      ctx.save()
      ctx.translate((b.at[0] + plan.half[0]) * sx + b.size[1] * sx * 0.16, (b.at[1] + plan.half[1]) * sz - b.size[1] * sz * 0.1)
      ctx.rotate(-THREE.MathUtils.degToRad(b.turn ?? 0))
      ctx.fillRect((-b.size[0] / 2) * sx, (-b.size[2] / 2) * sz, b.size[0] * sx, b.size[2] * sz)
      ctx.restore()
    })
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false
  return texture
}

/** Traffic as streaks of light along every road, both ways, in one draw call. */
export function createTraffic(roads: SiteRoad[], uniforms: SiteUniforms, seed = 3): THREE.InstancedMesh {
  const random = seeded(seed)
  const cars = roads.flatMap((road) => {
    const length = Math.hypot(road.to[0] - road.from[0], road.to[1] - road.from[1])
    return Array.from({ length: Math.round(length / 26) }, () => ({ road, length, isBack: random() > 0.5, start: random(), speed: 9 + random() * 9 }))
  })
  const geometry = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  const pick = (read: (car: (typeof cars)[number]) => number[], size: number) =>
    new THREE.InstancedBufferAttribute(new Float32Array(cars.flatMap(read)), size)
  geometry.setAttribute("a", pick((c) => (c.isBack ? c.road.to : c.road.from), 2))
  geometry.setAttribute("b", pick((c) => (c.isBack ? c.road.from : c.road.to), 2))
  geometry.setAttribute("ride", pick((c) => [c.start, c.speed / c.length, (c.road.width ?? 7) * 0.2, c.isBack ? 1 : 0], 4))
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec2 a; attribute vec2 b; attribute vec4 ride;
      uniform float uTime;
      varying vec2 vUv; varying float vBack; varying float vFade;
      void main() {
        vec2 dir = normalize(b - a);
        vec2 side = vec2(-dir.y, dir.x);
        float t = fract(ride.x + uTime * ride.y);
        vec2 at = mix(a, b, t) + side * ride.z + dir * position.x * 11.0 + side * position.z * 1.1;
        vUv = uv; vBack = ride.w; vFade = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.9, t);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(at.x, 0.35, at.y, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uIntro;
      varying vec2 vUv; varying float vBack; varying float vFade;
      void main() {
        float a = pow(vUv.x, 2.2) * (1.0 - pow(abs(vUv.y * 2.0 - 1.0), 2.0)) * vFade * smoothstep(0.75, 1.0, uIntro);
        vec3 color = mix(vec3(1.0, 0.97, 0.9), vec3(1.0, 0.34, 0.22), vBack);
        gl_FragColor = vec4(color * a, a);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.InstancedMesh(geometry, material, cars.length)
  mesh.frustumCulled = false
  return mesh
}
