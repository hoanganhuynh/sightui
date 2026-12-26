import * as THREE from "three"
import { arcPoints, type FlatPoint } from "@/registry/sightui/lib/scene-kit"

export type HeatSpot = {
  /** 0 to 1 across and down the surface, seen from above. */
  at: [x: number, y: number]
  /** 0 is nothing, 1 is the busiest place. */
  value: number
  /** Reach as a share of the surface width. */
  radius?: number
}

export type HeatSurfaceKind = "football" | "basketball" | "tennis" | "pickleball" | "badminton" | "floor"

export type SurfacePlan = { width: number; depth: number; border: FlatPoint[]; lines: FlatPoint[][] }

/** Every surface is drawn 10 units wide; markings use real proportions. */
const WIDTH = 10

function mirrored(lines: FlatPoint[][]): FlatPoint[][] {
  return [...lines, ...lines.map((line) => line.map(([x, z]): FlatPoint => [-x, z]))]
}

function box(x1: number, z1: number, x2: number, z2: number): FlatPoint[] {
  return [[x1, z1], [x2, z1], [x2, z2], [x1, z2], [x1, z1]]
}

function plan(metresWide: number, metresDeep: number, draw: (m: (v: number) => number, w: number, d: number) => FlatPoint[][]): SurfacePlan {
  const m = (v: number) => (v * WIDTH) / metresWide
  const [w, d] = [WIDTH / 2, m(metresDeep) / 2]
  return { width: WIDTH, depth: d * 2, border: [[-w, -d], [w, -d], [w, d], [-w, d]], lines: draw(m, w, d) }
}

export const SURFACES: Record<HeatSurfaceKind, (aspect: number) => SurfacePlan> = {
  football: () =>
    plan(105, 68, (m, w, d) => [
      [[0, -d], [0, d]],
      arcPoints(0, 0, m(9.15), 0, 360, 72),
      ...mirrored([
        [[-w, -m(20.16)], [-w + m(16.5), -m(20.16)], [-w + m(16.5), m(20.16)], [-w, m(20.16)]],
        [[-w, -m(9.16)], [-w + m(5.5), -m(9.16)], [-w + m(5.5), m(9.16)], [-w, m(9.16)]],
        arcPoints(-w + m(11), 0, m(9.15), -53, 53, 24),
      ]),
    ]),
  basketball: () =>
    plan(28, 15, (m, w, d) => [
      [[0, -d], [0, d]],
      arcPoints(0, 0, m(1.8), 0, 360, 48),
      ...mirrored([
        [[-w, -m(2.45)], [-w + m(5.8), -m(2.45)], [-w + m(5.8), m(2.45)], [-w, m(2.45)]],
        arcPoints(-w + m(5.8), 0, m(1.8), -90, 90, 24),
        [[-w, -m(6.6)], [-w + m(2.99), -m(6.6)], ...arcPoints(-w + m(1.575), 0, m(6.75), -77.8, 77.8, 48), [-w + m(2.99), m(6.6)], [-w, m(6.6)]],
      ]),
    ]),
  tennis: () =>
    plan(23.77, 10.97, (m, w, d) => [
      [[0, -d], [0, d]],
      [[-w, -m(4.115)], [w, -m(4.115)]],
      [[-w, m(4.115)], [w, m(4.115)]],
      [[-m(6.4), 0], [m(6.4), 0]],
      ...mirrored([[[-m(6.4), -m(4.115)], [-m(6.4), m(4.115)]]]),
    ]),
  pickleball: () =>
    plan(13.41, 6.1, (m, w, d) => [
      [[0, -d], [0, d]],
      ...mirrored([
        [[-m(2.13), -d], [-m(2.13), d]],
        [[-w, 0], [-m(2.13), 0]],
      ]),
    ]),
  badminton: () =>
    plan(13.4, 6.1, (m, w, d) => [
      [[0, -d], [0, d]],
      [[-w, -m(2.59)], [w, -m(2.59)]],
      [[-w, m(2.59)], [w, m(2.59)]],
      ...mirrored([
        [[-m(1.98), -d], [-m(1.98), d]],
        [[-w, 0], [-m(1.98), 0]],
        [[-w + m(0.76), -d], [-w + m(0.76), d]],
      ]),
    ]),
  floor: (aspect) => {
    const depth = WIDTH / aspect
    return { width: WIDTH, depth, border: box(-WIDTH / 2, -depth / 2, WIDTH / 2, depth / 2).slice(0, 4), lines: [] }
  },
}

const COLUMNS = 168
const DEFAULT_RADIUS = 0.11

export type HeatSurface = {
  mesh: THREE.Mesh
  uniforms: Record<"uMix" | "uLift" | "uTime" | "uIntro", { value: number }>
  /** Starts from what is on screen now and heads for the new spots; raise uMix from 0 to 1 to play it. */
  setSpots: (spots: HeatSpot[]) => void
  setPalette: (low: string, middle: string, high: string) => void
  heightAt: (x: number, y: number) => number
}

function heatAt(spots: HeatSpot[], x: number, y: number, aspect: number): number {
  let calm = 1
  for (const s of spots) {
    const r = s.radius ?? DEFAULT_RADIUS
    const dx = (x - s.at[0]) / r
    const dy = (y - s.at[1]) / (r * aspect)
    const d2 = dx * dx + dy * dy
    if (d2 < 7) calm *= 1 - Math.min(0.97, Math.max(0, s.value)) * Math.exp(-d2)
  }
  return 1 - calm
}

export function createHeatSurface(width: number, depth: number): HeatSurface {
  const rows = Math.max(24, Math.round((COLUMNS * depth) / width))
  const aspect = width / depth
  const geometry = new THREE.PlaneGeometry(width, depth, COLUMNS, rows).rotateX(-Math.PI / 2)
  const count = geometry.attributes.position.count
  const from = new THREE.BufferAttribute(new Float32Array(count), 1)
  const to = new THREE.BufferAttribute(new Float32Array(count), 1)
  geometry.setAttribute("heatFrom", from)
  geometry.setAttribute("heatTo", to)
  const uniforms = {
    uMix: { value: 1 },
    uLift: { value: 1.35 },
    uTime: { value: 0 },
    uIntro: { value: 1 },
    uLow: { value: new THREE.Color("#1236D8") },
    uMiddle: { value: new THREE.Color("#3FA9FF") },
    uHigh: { value: new THREE.Color("#F4FCFF") },
  }
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float heatFrom; attribute float heatTo;
      uniform float uMix; uniform float uLift; uniform float uIntro;
      varying float vHeat; varying vec3 vWorld;
      void main() {
        vHeat = mix(heatFrom, heatTo, uMix);
        vec3 p = position;
        p.y += pow(vHeat, 1.35) * uLift * uIntro + 0.012;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uLow; uniform vec3 uMiddle; uniform vec3 uHigh; uniform float uTime;
      varying float vHeat; varying vec3 vWorld;
      void main() {
        vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        vec3 v = normalize(cameraPosition - vWorld);
        if (dot(n, v) < 0.0) n = -n;
        float light = 0.62 + 0.5 * clamp(dot(n, normalize(vec3(-0.5, 0.8, 0.45))), 0.0, 1.0);
        float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.0);
        vec3 color = mix(uLow, uMiddle, smoothstep(0.1, 0.52, vHeat));
        color = mix(color, uHigh, smoothstep(0.5, 0.92, vHeat));
        color = color * light + uMiddle * rim * 0.35;
        // Contour lines, one per tenth, the same width at any distance.
        float level = vHeat * 13.0;
        float line = 1.0 - smoothstep(0.0, fwidth(level) * 1.25, abs(fract(level - 0.5) - 0.5));
        color += mix(uMiddle, vec3(1.0), 0.45) * line * 0.5;
        float edge = 1.0 - smoothstep(0.0, fwidth(vHeat) * 2.2, abs(vHeat - 0.085));
        float alpha = smoothstep(0.075, 0.12, vHeat) * mix(0.5, 0.95, smoothstep(0.1, 0.6, vHeat));
        alpha = max(alpha, max(edge * 0.95, smoothstep(0.0, 0.085, vHeat) * 0.2));
        color += uMiddle * edge * 0.8;
        gl_FragColor = vec4(color, alpha);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  let latest: HeatSpot[] = []

  return {
    mesh,
    uniforms,
    setSpots: (spots) => {
      const amount = uniforms.uMix.value
      latest = spots
      for (let i = 0; i < count; i++) {
        from.array[i] = from.array[i] + (to.array[i] - from.array[i]) * amount
        const x = geometry.attributes.position.getX(i) / width + 0.5
        const y = geometry.attributes.position.getZ(i) / depth + 0.5
        to.array[i] = heatAt(spots, x, y, aspect)
      }
      from.needsUpdate = true
      to.needsUpdate = true
      uniforms.uMix.value = 0
    },
    setPalette: (low, middle, high) => {
      uniforms.uLow.value.set(low)
      uniforms.uMiddle.value.set(middle)
      uniforms.uHigh.value.set(high)
    },
    heightAt: (x, y) => Math.pow(heatAt(latest, x, y, aspect), 1.35) * uniforms.uLift.value,
  }
}
