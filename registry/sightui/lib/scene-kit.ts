import * as THREE from "three"

export type SceneTone = "neutral" | "info" | "ok" | "warn" | "critical"

/** Light colours that hold up on a dark stage. The same names are used by every 3D component. */
export const SCENE_TONE: Record<SceneTone, string> = {
  neutral: "#E6EAED",
  info: "#58B9FF",
  ok: "#5FE3A1",
  warn: "#FFB84D",
  critical: "#FF5A4A",
}

export type FlatPoint = [x: number, z: number]

export type LabelBox = { left: number; top: number; width: number; height: number }

const LABEL_GAP = 6
const LABEL_EDGE = 10
const SPREAD_PASSES = 14

/**
 * New top edges for labels that would cover each other. Two that meet each give way by half, the higher one going up,
 * so the result changes smoothly while the scene turns. `fixed` boxes, such as a legend, never move.
 */
export function spreadLabels(labels: LabelBox[], stageHeight: number, fixed: LabelBox[] = []): number[] {
  const tops = labels.map((label) => label.top)
  const middle = (box: LabelBox) => box.top + box.height / 2
  const keepInside = (top: number, height: number) => Math.max(LABEL_EDGE, Math.min(stageHeight - height - LABEL_EDGE, top))
  const sharesColumn = (a: LabelBox, b: LabelBox) =>
    a.left < b.left + b.width + LABEL_GAP && b.left < a.left + a.width + LABEL_GAP
  const overlap = (aTop: number, a: LabelBox, bTop: number, b: LabelBox) =>
    Math.min(aTop + a.height, bTop + b.height) + LABEL_GAP - Math.max(aTop, bTop)

  for (let pass = 0; pass < SPREAD_PASSES; pass += 1) {
    let hasMoved = false
    labels.forEach((a, i) => {
      labels.slice(i + 1).forEach((b, step) => {
        const j = i + 1 + step
        const shared = sharesColumn(a, b) ? overlap(tops[i], a, tops[j], b) : 0
        if (shared <= 0.5) return
        const way = middle(a) <= middle(b) ? -1 : 1
        tops[i] = keepInside(tops[i] + (way * shared) / 2, a.height)
        tops[j] = keepInside(tops[j] - (way * shared) / 2, b.height)
        hasMoved = true
      })
      fixed.forEach((block) => {
        if (!sharesColumn(a, block) || overlap(tops[i], a, block.top, block) <= 0.5) return
        const above = block.top - LABEL_GAP - a.height
        tops[i] = above >= LABEL_EDGE && middle(a) < middle(block) ? above : block.top + block.height + LABEL_GAP
        hasMoved = true
      })
    })
    if (!hasMoved) break
  }
  return tops
}

const glowVertex = /* glsl */ `
  attribute float across;
  attribute float along;
  varying float vAcross;
  varying float vAlong;
  void main() {
    vAcross = across;
    vAlong = along;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const glowFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uCore;
  uniform float uTime;
  uniform float uFlow;
  uniform float uDash;
  uniform float uReveal;
  varying float vAcross;
  varying float vAlong;
  void main() {
    float d = abs(vAcross);
    // Far away a line is thinner than a pixel: widen the core there so it stays whole, and dim it to match.
    float pixel = fwidth(vAcross);
    float wide = max(uCore, pixel * 0.9);
    float core = (1.0 - smoothstep(wide * 0.6, wide + pixel * 0.35, d)) * mix(1.0, 0.7, step(uCore, pixel * 0.9));
    float halo = pow(max(0.0, 1.0 - d), 3.2) * 0.42;
    float dash = uDash > 0.0 ? smoothstep(0.42, 0.5, abs(fract(vAlong * uDash) - 0.5) * 2.0) : 1.0;
    float pulse = uFlow > 0.0 ? exp(-pow((fract(vAlong - uTime * uFlow) - 0.5) * 9.0, 2.0)) : 0.0;
    float strength = (core * (0.75 + pulse) + halo * (1.0 + pulse)) * dash * uPower * step(vAlong, uReveal);
    vec3 color = mix(uColor, vec3(1.0), core * 0.55 + pulse * 0.4);
    gl_FragColor = vec4(color * strength, strength);
    #include <colorspace_fragment>
  }
`

export type GlowLineOptions = {
  color?: string
  /** Full width of the light, halo included, in scene units. */
  width?: number
  /** Share of the width that is the bright core. */
  core?: number
  power?: number
  /** Pulses per second running along the line. */
  flow?: number
  /** Dashes along the whole line. 0 is solid. */
  dash?: number
  y?: number
  isClosed?: boolean
}

export type GlowLine = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>

/** Flat ribbon of light lying on the ground. Overlaps never add up to hot spots. */
export function glowLine(lines: FlatPoint[][], options: GlowLineOptions = {}): GlowLine {
  const { color = "#ffffff", width = 0.12, core = 0.16, power = 1, flow = 0, dash = 0, y = 0.01, isClosed = false } = options
  const position: number[] = []
  const across: number[] = []
  const along: number[] = []
  const index: number[] = []
  for (const raw of lines) {
    const points = isClosed ? [...raw, raw[0]] : raw
    const lengths = points.map((p, i) => (i === 0 ? 0 : Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1])))
    const total = lengths.reduce((a, b) => a + b, 0) || 1
    let walked = 0
    const base = position.length / 3
    points.forEach((p, i) => {
      walked += lengths[i]
      const before = points[i - 1] ?? (isClosed ? points[points.length - 2] : null)
      const after = points[i + 1] ?? (isClosed ? points[1] : null)
      const dir = (a: FlatPoint, b: FlatPoint) => {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      }
      const one = before ? dir(before, p) : dir(p, after ?? p)
      const two = after ? dir(p, after) : one
      const normal = [-(one[1] + two[1]), one[0] + two[0]]
      const size = Math.hypot(normal[0], normal[1]) || 1
      const n = [normal[0] / size, normal[1] / size]
      // Sharp corners need a longer mitre to keep the same width.
      const mitre = Math.min(2.2, 1 / Math.max(0.3, n[0] * -one[1] + n[1] * one[0]))
      for (const s of [-1, 1]) {
        position.push(p[0] + n[0] * s * mitre * (width / 2), y, p[1] + n[1] * s * mitre * (width / 2))
        across.push(s)
        along.push(walked / total)
      }
      if (i > 0) {
        const k = base + i * 2
        index.push(k - 2, k - 1, k, k - 1, k + 1, k)
      }
    })
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute("across", new THREE.Float32BufferAttribute(across, 1))
  geometry.setAttribute("along", new THREE.Float32BufferAttribute(along, 1))
  geometry.setIndex(index)
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uPower: { value: power },
      uCore: { value: core },
      uTime: { value: 0 },
      uFlow: { value: flow },
      uDash: { value: dash },
      uReveal: { value: 1 },
    },
    vertexShader: glowVertex,
    fragmentShader: glowFragment,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendEquation: THREE.MaxEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
  })
  return new THREE.Mesh(geometry, material)
}

/** Points on part of a circle, for pitch markings and coverage arcs. Angles in degrees, 0 along +x. */
export function arcPoints(cx: number, cz: number, radius: number, from: number, to: number, steps = 48): FlatPoint[] {
  return Array.from({ length: steps + 1 }, (_, i): FlatPoint => {
    const a = THREE.MathUtils.degToRad(from + ((to - from) * i) / steps)
    return [cx + Math.cos(a) * radius, cz + Math.sin(a) * radius]
  })
}

export type Lit = { object: THREE.Object3D; frame: (time: number, intro: number) => void }

/** A column of light with rings spreading at its foot. Height tells how serious it is. */
export function lightColumn(color: string, height: number, radius: number): Lit {
  const object = new THREE.Group()
  const uniforms = { uColor: { value: new THREE.Color(color) }, uTime: { value: 0 }, uIntro: { value: 1 } }
  const common = { uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.2, radius * 0.34, height, 32, 1, true).translate(0, height / 2, 0),
    new THREE.ShaderMaterial({
      ...common,
      uniforms: { ...uniforms, uPower: { value: 1.7 } },
      vertexShader: /* glsl */ `
        uniform float uIntro;
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          vUv = uv;
          vec3 p = position; p.y *= uIntro;
          vec4 world = modelMatrix * vec4(p, 1.0);
          vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - world.xyz);
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uTime; uniform float uPower;
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          float middle = pow(abs(dot(vN, vV)), 1.6);
          float up = pow(1.0 - vUv.y, 1.5);
          float rise = 0.82 + 0.18 * sin(vUv.y * 16.0 - uTime * 4.0);
          float a = (middle * 0.75 + pow(middle, 7.0) * 1.1) * mix(up, 1.0, 0.18) * rise * smoothstep(1.0, 0.8, vUv.y) * uPower;
          gl_FragColor = vec4(mix(uColor, vec3(1.0), pow(middle, 5.0) * 0.75) * a, a);
          #include <colorspace_fragment>
        }`,
    })
  )
  // The same beam once more, faint, drawn through whatever stands in front, so an incident is never fully hidden.
  const ghost = new THREE.Mesh(beam.geometry, (beam.material as THREE.ShaderMaterial).clone())
  ghost.material.uniforms = { ...uniforms, uPower: { value: 0.5 } }
  ghost.material.depthTest = false
  ghost.renderOrder = 5
  const rings = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 4, radius * 4).rotateX(-Math.PI / 2).translate(0, 0.03, 0),
    new THREE.ShaderMaterial({
      ...common,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uTime; uniform float uIntro;
        varying vec2 vUv;
        void main() {
          float d = length(vUv);
          float w = fwidth(d) * 1.6;
          float a = pow(max(0.0, 1.0 - d), 3.0) * 0.75;
          for (int i = 0; i < 3; i++) {
            float r = fract(uTime * 0.28 + float(i) / 3.0);
            a += (1.0 - smoothstep(0.0, w, abs(d - r))) * (1.0 - r) * 0.8;
          }
          a += (1.0 - smoothstep(0.0, w, abs(d - 0.3))) * 0.7;
          a *= uIntro;
          gl_FragColor = vec4(uColor * a, a);
          #include <colorspace_fragment>
        }`,
    })
  )
  object.add(beam, ghost, rings)
  return {
    object,
    frame: (time, intro) => {
      uniforms.uTime.value = time
      uniforms.uIntro.value = THREE.MathUtils.smoothstep(intro, 0.45, 1)
    },
  }
}
