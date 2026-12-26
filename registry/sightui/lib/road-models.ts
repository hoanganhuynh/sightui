import * as THREE from "three"
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js"

export type RoadUserKind = "car" | "van" | "truck" | "bus" | "motorbike" | "bicycle" | "person" | "cone" | "box"

/** One slice through a vehicle, from the back bumper (0) to the front (1). Sizes in metres. */
type Slice = { at: number; half: number; floor: number; belt: number; roof: number; roofHalf: number }
type VehicleShape = {
  length: number
  slices: Slice[]
  wheels: number[]
  wheel: number
  tyre: number
  /** Side windows, from and to along the length, and how many panes per length. */
  glass: [from: number, to: number, panes: number]
  /** Sloping rear and front screens along the length. */
  screens: [rearFrom: number, rearTo: number, frontFrom: number, frontTo: number]
  /** Upright windows on the flat ends, as shares of the height. Zero for none. */
  ends: [rearFrom: number, rearTo: number, frontFrom: number, frontTo: number]
  /** Height of the tail lamps and the headlamps as a share of the height. */
  lamps: [tail: number, head: number]
}

const slice = (at: number, half: number, floor: number, belt: number, roof: number, roofHalf: number): Slice => ({ at, half, floor, belt, roof, roofHalf })

const SHAPES: Record<"car" | "van" | "truck" | "bus", VehicleShape> = {
  car: {
    length: 4.6,
    wheels: [0.19, 0.81],
    wheel: 0.345,
    tyre: 0.24,
    glass: [0.12, 0.7, 3.05],
    screens: [0.085, 0.27, 0.55, 0.72],
    ends: [0, 0, 0, 0],
    lamps: [0.6, 0.44],
    slices: [
      slice(0, 0.7, 0.42, 0.78, 0.8, 0.62),
      slice(0.02, 0.84, 0.3, 0.94, 0.97, 0.72),
      slice(0.08, 0.91, 0.24, 0.98, 1.05, 0.72),
      slice(0.2, 0.93, 0.22, 0.96, 1.33, 0.62),
      slice(0.34, 0.93, 0.2, 0.93, 1.45, 0.6),
      slice(0.5, 0.93, 0.2, 0.91, 1.43, 0.6),
      slice(0.62, 0.93, 0.2, 0.9, 1.22, 0.63),
      slice(0.73, 0.92, 0.21, 0.88, 0.93, 0.7),
      slice(0.88, 0.9, 0.22, 0.8, 0.84, 0.68),
      slice(0.97, 0.8, 0.27, 0.66, 0.7, 0.6),
      slice(1, 0.62, 0.38, 0.54, 0.56, 0.5),
    ],
  },
  van: {
    length: 5.4,
    wheels: [0.17, 0.83],
    wheel: 0.37,
    tyre: 0.26,
    glass: [0.6, 0.84, 6],
    screens: [0, 0, 0.69, 0.84],
    ends: [0.6, 0.88, 0, 0],
    lamps: [0.42, 0.37],
    slices: [
      slice(0, 0.9, 0.4, 1.25, 2.02, 0.84),
      slice(0.02, 0.97, 0.28, 1.25, 2.12, 0.88),
      slice(0.5, 0.98, 0.24, 1.22, 2.14, 0.88),
      slice(0.68, 0.98, 0.24, 1.18, 2.06, 0.84),
      slice(0.84, 0.97, 0.24, 1.08, 1.3, 0.8),
      slice(0.96, 0.9, 0.28, 0.9, 1.0, 0.74),
      slice(1, 0.76, 0.4, 0.72, 0.76, 0.64),
    ],
  },
  truck: {
    length: 8.6,
    wheels: [0.1, 0.23, 0.87],
    wheel: 0.5,
    tyre: 0.42,
    glass: [0.8, 0.96, 0],
    screens: [0, 0, 0.955, 1],
    ends: [0, 0, 0.55, 0.78],
    lamps: [0.21, 0.24],
    slices: [
      slice(0, 1.2, 0.58, 2.2, 3.3, 1.22),
      slice(0.735, 1.2, 0.58, 2.2, 3.3, 1.22),
      slice(0.74, 0.5, 0.9, 1.0, 1.1, 0.5),
      slice(0.77, 0.5, 0.9, 1.0, 1.1, 0.5),
      slice(0.775, 1.12, 0.5, 1.6, 2.72, 1.04),
      slice(0.9, 1.14, 0.45, 1.55, 2.7, 1.04),
      slice(0.985, 1.12, 0.45, 1.45, 2.3, 1.0),
      slice(1, 1.0, 0.55, 1.3, 1.5, 0.94),
    ],
  },
  bus: {
    length: 10.5,
    wheels: [0.22, 0.8],
    wheel: 0.5,
    tyre: 0.4,
    glass: [0.02, 0.975, 7],
    screens: [0, 0, 0, 0],
    ends: [0.52, 0.86, 0.36, 0.86],
    lamps: [0.3, 0.2],
    slices: [
      slice(0, 1.14, 0.5, 1.4, 2.9, 1.08),
      slice(0.012, 1.24, 0.34, 1.4, 3.05, 1.16),
      slice(0.98, 1.24, 0.34, 1.35, 3.05, 1.16),
      slice(1, 1.12, 0.46, 1.3, 2.86, 1.06),
    ],
  },
}

const RING = 26

/** Outline of one slice as points from the bottom middle, up one side and over the roof, mirrored. */
function outline(s: Slice): [number, number][] {
  const side: [number, number][] = [
    [0, s.floor],
    [s.half * 0.7, s.floor],
    [s.half * 0.93, s.floor + 0.03],
    [s.half * 0.99, s.floor + (s.belt - s.floor) * 0.25],
    [s.half, s.floor + (s.belt - s.floor) * 0.6],
    [s.half * 0.985, s.belt - 0.04],
    [s.half * 0.95, s.belt],
    [s.roofHalf + (s.half * 0.93 - s.roofHalf) * 0.5, s.belt + (s.roof - s.belt) * 0.5],
    [s.roofHalf + (s.half * 0.93 - s.roofHalf) * 0.16, s.belt + (s.roof - s.belt) * 0.86],
    [s.roofHalf * 0.93, s.roof - (s.roof - s.belt) * 0.03],
    [s.roofHalf * 0.72, s.roof],
    [s.roofHalf * 0.36, s.roof + 0.008],
    [0, s.roof + 0.01],
  ]
  return [...side, ...side.slice(1, -1).reverse().map(([x, y]): [number, number] => [-x, y])]
}

function smoothSlices(shape: VehicleShape): Slice[] {
  const keys: (keyof Slice)[] = ["half", "floor", "belt", "roof", "roofHalf"]
  const steps = shape.slices.length > 9 ? 44 : 30
  const even = Array.from({ length: steps + 1 }, (_, i) => i / steps)
  const at = [...new Set([...even, ...shape.slices.map((s) => s.at)])].sort((a, b) => a - b)
  return at.map((t) => {
    const next = Math.max(1, shape.slices.findIndex((s) => s.at >= t))
    const [a, b] = [shape.slices[next - 1], shape.slices[next]]
    const k = (t - a.at) / (b.at - a.at || 1)
    const soft = k * k * (3 - 2 * k) * 0.5 + k * 0.5
    return Object.fromEntries([["at", t], ...keys.map((key) => [key, a[key] + (b[key] - a[key]) * soft])]) as Slice
  })
}

const bodies = new Map<VehicleShape, THREE.BufferGeometry>()

/** One body per kind of vehicle, shared by every scene on the page. */
function bodyGeometry(shape: VehicleShape): THREE.BufferGeometry {
  const known = bodies.get(shape)
  if (known) return known
  const body = skinSlices(shape)
  bodies.set(shape, body)
  return body
}

/** Skins the slices into one closed body. */
function skinSlices(shape: VehicleShape): THREE.BufferGeometry {
  const slices = smoothSlices(shape)
  const position: number[] = []
  const paint: number[] = []
  const index: number[] = []
  slices.forEach((s, i) => {
    outline(s).forEach(([x, y]) => {
      position.push(x, y, (0.5 - s.at) * shape.length)
      // Share of the way from belt to roof: tells the shader where the glass goes.
      paint.push((y - s.belt) / Math.max(0.05, s.roof - s.belt), s.at)
    })
    if (i === 0) return
    for (let k = 0; k < RING - 2; k++) {
      const [a, b] = [(i - 1) * (RING - 2) + k, (i - 1) * (RING - 2) + ((k + 1) % (RING - 2))]
      const [c, d] = [a + RING - 2, b + RING - 2]
      index.push(a, c, b, b, c, d)
    }
  })
  for (const [i, isFront] of [[0, false], [slices.length - 1, true]] as const) {
    const s = slices[i]
    const middle = position.length / 3
    position.push(0, (s.floor + s.roof) / 2, (0.5 - s.at) * shape.length)
    paint.push(((s.floor + s.roof) / 2 - s.belt) / Math.max(0.05, s.roof - s.belt), s.at)
    for (let k = 0; k < RING - 2; k++) {
      const [a, b] = [i * (RING - 2) + k, i * (RING - 2) + ((k + 1) % (RING - 2))]
      index.push(...(isFront ? [middle, b, a] : [middle, a, b]))
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute("paint", new THREE.Float32BufferAttribute(paint, 2))
  geometry.setIndex(index)
  // Smooth panels, crisp edges where the ends meet the sides.
  return toCreasedNormals(geometry, 0.62)
}

const clayVertex = /* glsl */ `
  attribute vec2 paint;
  varying vec3 vNormal; varying vec3 vView; varying vec3 vLocal; varying vec3 vWorld; varying vec2 vPaint;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = cameraPosition - world.xyz;
    vWorld = world.xyz; vLocal = position; vPaint = paint;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const clayFragment = /* glsl */ `
  uniform vec3 uTint; uniform float uTinted; uniform vec3 uBase; uniform float uPart; uniform float uBrake; uniform float uFar;
  uniform vec3 uGlass; uniform vec4 uScreens; uniform vec4 uEnds; uniform vec4 uShape;
  varying vec3 vNormal; varying vec3 vView; varying vec3 vLocal; varying vec3 vWorld; varying vec2 vPaint;
  float band(float x, float from, float to, float soft) { return smoothstep(from, from + soft, x) * smoothstep(to, to - soft, x); }
  void main() {
    vec3 n = normalize(vNormal); vec3 v = normalize(vView);
    if (dot(n, v) < 0.0) n = -n;
    float facing = clamp(dot(n, v), 0.0, 1.0);
    float rim = pow(1.0 - facing, 3.0);
    float sky = 0.5 + 0.5 * n.y;
    float key = clamp(dot(n, normalize(vec3(-0.5, 0.8, 0.45))), 0.0, 1.0);
    vec3 bounce = reflect(-v, n);
    float shine = pow(clamp(dot(bounce, normalize(vec3(-0.35, 0.85, -0.4))), 0.0, 1.0), 30.0);
    // A long soft box overhead, as in a car studio.
    float studio = smoothstep(0.55, 0.95, bounce.y) * smoothstep(0.55, 0.1, abs(bounce.x));
    vec3 paint = mix(uBase, uTint, uTinted * 0.86);
    vec3 color = paint * (0.05 + 0.2 * sky * sky + 0.34 * key) + mix(vec3(0.6, 0.68, 0.76), paint, 0.4) * rim * 0.3 + (shine * 0.16 + studio * 0.07);
    if (uPart > 0.5) {
      float y = vLocal.y / uShape.y;
      float x = abs(vLocal.x) / uShape.x;
      float pillar = 1.0;
      if (uGlass.z > 0.5) pillar = smoothstep(0.03, 0.05, abs(fract(vPaint.y * uGlass.z) - 0.5));
      float sides = band(vPaint.x, 0.1, 0.92, 0.05) * band(vPaint.y, uGlass.x, uGlass.y, 0.008) * pillar * smoothstep(0.5, 0.65, abs(n.x));
      float slope = smoothstep(0.16, 0.24, abs(n.z)) * smoothstep(0.74, 0.7, x) * smoothstep(0.05, 0.2, vPaint.x);
      float screens = max(band(vPaint.y, uScreens.x, uScreens.y, 0.006) * step(0.001, uScreens.y), band(vPaint.y, uScreens.z, uScreens.w, 0.006) * step(0.001, uScreens.w)) * slope;
      float flatEnd = smoothstep(0.8, 0.95, abs(n.z)) * smoothstep(0.84, 0.81, x);
      float ends = flatEnd * max(band(y, uEnds.x, uEnds.y, 0.012) * step(vPaint.y, 0.5) * step(0.001, uEnds.y), band(y, uEnds.z, uEnds.w, 0.012) * step(0.5, vPaint.y) * step(0.001, uEnds.w));
      float glass = max(sides, max(screens, ends));
      vec3 pane = vec3(0.006, 0.008, 0.011) + vec3(0.3, 0.4, 0.5) * pow(1.0 - facing, 2.2) * 0.4 + vec3(0.55, 0.68, 0.8) * studio * 0.12 + shine * 0.4;
      color = mix(color, pane, glass);
      // Lamps: a slim bar across the tail, two eyes at the front.
      float tail = smoothstep(0.035, 0.02, vPaint.y) * band(y, uShape.z - 0.035, uShape.z + 0.035, 0.012);
      float bar = tail * mix(0.28, 1.0, smoothstep(0.45, 0.56, x)) * smoothstep(0.99, 0.95, x);
      float head = smoothstep(0.955, 0.975, vPaint.y) * band(y, uShape.w - 0.045, uShape.w + 0.045, 0.02) * smoothstep(0.42, 0.52, x);
      color = mix(color, vec3(1.0, 0.07, 0.04) * (0.5 + uBrake * 1.3), bar);
      color = mix(color, vec3(1.0, 0.98, 0.92) * 1.2, head);
      // Bumper line, wheel arches and sills.
      float seam = band(y, 0.3, 0.312, 0.004) * smoothstep(0.8, 0.95, abs(n.z));
      color *= 1.0 - seam * 0.6;
      color *= mix(0.22, 1.0, smoothstep(0.04, 0.32, y));
    }
    float far = smoothstep(uFar * 0.55, uFar, -vWorld.z);
    gl_FragColor = vec4(color, 1.0 - far);
    #include <colorspace_fragment>
  }
`

export type ClayUniforms = Record<"uTinted" | "uBrake" | "uPart" | "uFar", { value: number }> & {
  uTint: { value: THREE.Color }
  uBase: { value: THREE.Color }
  uGlass: { value: THREE.Vector3 }
  uScreens: { value: THREE.Vector4 }
  uEnds: { value: THREE.Vector4 }
  uShape: { value: THREE.Vector4 }
}

function clay(base: string, far: number, isVehicle = false): THREE.ShaderMaterial & { uniforms: ClayUniforms } {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTint: { value: new THREE.Color("#ffffff") },
      uTinted: { value: 0 },
      uBase: { value: new THREE.Color(base) },
      uPart: { value: isVehicle ? 1 : 0 },
      uBrake: { value: 0 },
      uFar: { value: far },
      uGlass: { value: new THREE.Vector3() },
      uScreens: { value: new THREE.Vector4() },
      uEnds: { value: new THREE.Vector4() },
      uShape: { value: new THREE.Vector4(1, 1, 0.6, 0.45) },
    } satisfies ClayUniforms,
    vertexShader: clayVertex,
    fragmentShader: clayFragment,
    transparent: true,
    side: THREE.DoubleSide,
  }) as THREE.ShaderMaterial & { uniforms: ClayUniforms }
}

/** Limbs and frames: a rounded rod between two points. */
function rod(from: [number, number, number], to: [number, number, number], radius: number, material: THREE.Material): THREE.Mesh {
  const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)]
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, a.distanceTo(b), 6, 14), material)
  mesh.position.copy(a).add(b).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())
  return mesh
}

function ball(at: [number, number, number], size: [number, number, number], material: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), material)
  mesh.position.set(...at)
  mesh.scale.set(...size)
  return mesh
}

function wheelAt(x: number, z: number, radius: number, width: number, tyre: THREE.Material, hub: THREE.Material): THREE.Mesh[] {
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 30).rotateZ(Math.PI / 2), tyre)
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.012, 24).rotateZ(Math.PI / 2), hub)
  ring.position.set(x, radius, z)
  cap.position.set(x, radius, z)
  return [ring, cap]
}

function createVehicle(kind: "car" | "van" | "truck" | "bus", paint: THREE.ShaderMaterial & { uniforms: ClayUniforms }, dark: THREE.Material, hub: THREE.Material): THREE.Group {
  const shape = SHAPES[kind]
  const group = new THREE.Group()
  const tallest = Math.max(...shape.slices.map((s) => s.roof))
  const widest = Math.max(...shape.slices.map((s) => s.half))
  paint.uniforms.uGlass.value.set(...shape.glass)
  paint.uniforms.uScreens.value.set(...shape.screens)
  paint.uniforms.uEnds.value.set(...shape.ends)
  paint.uniforms.uShape.value.set(widest, tallest, ...shape.lamps)
  group.add(new THREE.Mesh(bodyGeometry(shape), paint))
  shape.wheels.forEach((at) => {
    const z = (0.5 - at) * shape.length
    group.add(...[-1, 1].flatMap((s) => wheelAt(s * (widest - shape.tyre / 2 + 0.015), z, shape.wheel, shape.tyre, dark, hub)))
  })
  return group
}

function createPerson(m: THREE.Material): THREE.Group {
  const group = new THREE.Group()
  group.add(
    ball([0, 1.62, 0], [0.105, 0.135, 0.12], m),
    rod([0, 1.42, 0], [0, 1.5, 0], 0.05, m),
    ball([0, 1.22, 0], [0.2, 0.27, 0.125], m),
    ball([0, 0.96, 0], [0.165, 0.17, 0.12], m),
    rod([-0.09, 0.9, 0], [-0.1, 0.5, -0.16], 0.072, m),
    rod([-0.1, 0.5, -0.16], [-0.1, 0.1, -0.1], 0.052, m),
    rod([0.09, 0.9, 0], [0.1, 0.5, 0.1], 0.072, m),
    rod([0.1, 0.5, 0.1], [0.1, 0.14, 0.32], 0.052, m),
    ball([-0.1, 0.05, -0.16], [0.05, 0.045, 0.13], m),
    ball([0.1, 0.09, 0.3], [0.05, 0.045, 0.13], m),
    rod([-0.23, 1.38, 0], [-0.27, 1.1, 0.12], 0.045, m),
    rod([-0.27, 1.1, 0.12], [-0.24, 0.88, -0.02], 0.036, m),
    rod([0.23, 1.38, 0], [0.27, 1.1, -0.08], 0.045, m),
    rod([0.27, 1.1, -0.08], [0.24, 0.9, -0.24], 0.036, m)
  )
  return group
}

function createBike(m: THREE.Material, dark: THREE.Material, hub: THREE.Material, isMotor: boolean, hasRider: boolean): THREE.Group {
  const group = new THREE.Group()
  const [r, w] = isMotor ? [0.31, 0.13] : [0.34, 0.035]
  const seat = isMotor ? 0.8 : 0.95
  const tyre = (z: number) => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(r - w * 0.4, isMotor ? 0.075 : 0.022, 10, 36).rotateY(Math.PI / 2), dark)
    mesh.position.set(0, r, z)
    return mesh
  }
  group.add(tyre(0.62), tyre(-0.62))
  if (isMotor) {
    group.add(
      ball([0, 0.55, 0.05], [0.16, 0.2, 0.42], m),
      ball([0, 0.78, 0.38], [0.14, 0.07, 0.34], m),
      ball([0, 0.72, -0.45], [0.19, 0.28, 0.13], m),
      rod([0, 0.95, -0.42], [0, 0.31, -0.62], 0.045, hub),
      rod([-0.34, 1.02, -0.36], [0.34, 1.02, -0.36], 0.022, hub)
    )
  } else {
    group.add(
      rod([0, r, 0.62], [0, 0.42, 0.08], 0.018, m),
      rod([0, 0.42, 0.08], [0, 0.86, 0.22], 0.018, m),
      rod([0, 0.42, 0.08], [0, 0.84, -0.42], 0.018, m),
      rod([0, 0.84, 0.2], [0, 0.84, -0.42], 0.018, m),
      rod([0, 1.0, -0.42], [0, r, -0.62], 0.018, m),
      rod([-0.26, 1.02, -0.42], [0.26, 1.02, -0.42], 0.016, m)
    )
  }
  if (!hasRider) return group
  const lean = isMotor ? -0.06 : -0.16
  group.add(
    ball([0, seat + 0.78, lean - 0.04], [0.13, 0.15, 0.15], m),
    ball([0, seat + 0.4, lean + 0.14], [0.19, 0.29, 0.14], m),
    ball([0, seat + 0.1, 0.24], [0.17, 0.14, 0.16], m),
    ...[-1, 1].flatMap((s) => [
      rod([s * 0.2, seat + 0.56, lean + 0.08], [s * 0.3, seat + 0.32, lean - 0.12], 0.05, m),
      rod([s * 0.3, seat + 0.32, lean - 0.12], [s * 0.27, isMotor ? 1.04 : 1.04, -0.38], 0.04, m),
      rod([s * 0.1, seat + 0.06, 0.2], [s * 0.17, seat - 0.08, -0.2], 0.072, m),
      rod([s * 0.17, seat - 0.08, -0.2], [s * 0.15, isMotor ? 0.36 : 0.45 + s * 0.12, 0.06], 0.052, m),
    ])
  )
  return group
}

export type RoadUser = {
  object: THREE.Group
  height: number
  setTone: (color: string | null) => void
  setBrake: (isOn: boolean) => void
}

/** A simple clay figure of something on the road. It faces away from the viewer, towards -z. Parked bikes have no rider. */
export function createRoadUser(kind: RoadUserKind, far: number, base = "#8E979F", hasRider = true): RoadUser {
  const isVehicle = kind === "car" || kind === "van" || kind === "truck" || kind === "bus"
  const paint = clay(base, far, isVehicle)
  const dark = clay("#14171A", far)
  const hub = clay("#6B747C", far)
  const object = new THREE.Group()
  if (isVehicle) object.add(createVehicle(kind, paint, dark, hub))
  else if (kind === "person") object.add(createPerson(paint))
  else if (kind === "motorbike" || kind === "bicycle") object.add(createBike(paint, dark, hub, kind === "motorbike", hasRider))
  else if (kind === "cone") {
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.17, 0.7, 28).translate(0, 0.38, 0), paint)
    object.add(cone, new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42).translate(0, 0.025, 0), dark))
  } else object.add(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.6).translate(0, 0.275, 0), paint))

  const bounds = new THREE.Box3().setFromObject(object)
  const size = bounds.getSize(new THREE.Vector3())
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(size.x + 1.1, size.z + 1.1).rotateX(-Math.PI / 2).translate(0, 0.012, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uSize: { value: new THREE.Vector2(size.x / 2, size.z / 2) } },
      vertexShader: "varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec2 uSize; varying vec2 vAt; void main(){ vec2 q = abs(vAt) - uSize + 0.25; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.75, -0.25, d) * 0.8); }",
    })
  )
  shadow.renderOrder = -1
  object.add(shadow)
  return {
    object,
    height: size.y,
    setTone: (color) => {
      for (const material of [paint, hub]) {
        material.uniforms.uTinted.value = color ? 1 : 0
        if (color) material.uniforms.uTint.value.set(color)
      }
    },
    setBrake: (isOn) => {
      paint.uniforms.uBrake.value = isOn ? 1 : 0
    },
  }
}
