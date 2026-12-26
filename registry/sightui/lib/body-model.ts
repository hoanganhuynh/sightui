import * as THREE from "three"
import type { BodyPose, PoseJoint } from "@/registry/sightui/lib/body-pose"
import { BELLIES, MUSCLES, type BodyRegion, type MuscleId } from "@/registry/sightui/lib/body-muscles"

type BoneInfo = { name: string; parent: string | null; at: [number, number, number] }

type BodyFile = {
  vertexCount: number
  range: number
  bones: BoneInfo[]
  position: string
  quads: string
  skinIndex: string
  skinWeight: string
}

type BodyMesh = {
  bones: BoneInfo[]
  position: Float32Array
  quads: Uint16Array
  skinIndex: Uint8Array
  skinWeight: Uint8Array
}

export type SideLoad = { left: number; right: number }

export type BodyModel = {
  group: THREE.Group
  setPose: (pose: BodyPose, isInstant?: boolean) => void
  setLoads: (loads: Partial<Record<MuscleId, SideLoad>>) => void
  setAccent: (low: string, high: string) => void
  /** Middle of a muscle on the skin, in the pose shown right now. */
  muscleAt: (muscle: MuscleId, side: "left" | "right") => THREE.Vector3 | null
  jointAt: (bone: string) => THREE.Vector3 | null
  frame: (time: number, dt: number, intro: number) => void
  dispose: () => void
}

const bytes = (text: string) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))
const cache = new Map<string, Promise<BodyMesh>>()

/** Loads the body once per address, however many scenes use it. */
export function loadBodyMesh(url: string): Promise<BodyMesh> {
  const known = cache.get(url)
  if (known) return known
  const job = fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`Body mesh not found at ${url} (${response.status})`)
      return response.json() as Promise<BodyFile>
    })
    .then((file): BodyMesh => ({
      bones: file.bones,
      position: Float32Array.from(new Int16Array(bytes(file.position).buffer), (v) => (v / 32767) * file.range),
      quads: new Uint16Array(bytes(file.quads).buffer),
      skinIndex: bytes(file.skinIndex),
      skinWeight: bytes(file.skinWeight),
    }))
  job.catch(() => cache.delete(url))
  cache.set(url, job)
  return job
}

const SIDES = [
  { key: "L", sign: 1 },
  { key: "R", sign: -1 },
] as const

const AXES: Record<BodyRegion, (s: "L" | "R") => { from: string; to: string; owners: string[] }> = {
  torso: () => ({ from: "hips", to: "neck", owners: ["hips", "spine", "chest", "neck", "clavicleL", "clavicleR", "thighL", "thighR"] }),
  thigh: (s) => ({ from: `thigh${s}`, to: `shin${s}`, owners: [`thigh${s}`, `shin${s}`, "hips"] }),
  shin: (s) => ({ from: `shin${s}`, to: `foot${s}`, owners: [`shin${s}`, `foot${s}`, `thigh${s}`] }),
  arm: (s) => ({ from: `arm${s}`, to: `forearm${s}`, owners: [`arm${s}`, `forearm${s}`, `clavicle${s}`, "chest"] }),
  forearm: (s) => ({ from: `forearm${s}`, to: `hand${s}`, owners: [`forearm${s}`, `hand${s}`, `arm${s}`] }),
}

/** Finds the skin at a height and an angle round a body part, by looking at the vertices in that direction. */
function skinPoint(mesh: BodyMesh, region: BodyRegion, side: (typeof SIDES)[number], along: number, angle: number): THREE.Vector3 {
  const axis = AXES[region](side.key)
  const boneAt = (name: string) => new THREE.Vector3(...(mesh.bones.find((b) => b.name === name)?.at ?? [0, 0, 0]))
  const [a, b] = [boneAt(axis.from), boneAt(axis.to)]
  // The trunk turns round its own middle, not round one hip.
  if (region === "torso") b.set(0, b.y, a.z)
  const dir = b.clone().sub(a)
  const length = dir.length()
  dir.normalize()
  const front = new THREE.Vector3(0, 0, 1).addScaledVector(dir, -dir.z).normalize()
  const out = new THREE.Vector3(side.sign, 0, 0)
  out.addScaledVector(dir, -out.dot(dir)).addScaledVector(front, -out.dot(front)).normalize()
  const turn = THREE.MathUtils.degToRad(angle)
  const want = front.multiplyScalar(Math.cos(turn)).addScaledVector(out, Math.sin(turn))
  const origin = a.clone().addScaledVector(dir, along * length)
  const owners = new Set(axis.owners.map((name) => mesh.bones.findIndex((bone) => bone.name === name)))
  const best = { score: -Infinity, at: origin.clone().addScaledVector(want, 0.06) }
  const p = new THREE.Vector3()
  for (let i = 0; i < mesh.position.length / 3; i++) {
    if (!owners.has(mesh.skinIndex[i * 4])) continue
    p.set(mesh.position[i * 3], mesh.position[i * 3 + 1], mesh.position[i * 3 + 2]).sub(origin)
    const height = Math.abs(p.dot(dir))
    if (height > 0.03) continue
    p.addScaledVector(dir, -p.dot(dir))
    const reach = p.length()
    if (reach < 0.01 || reach > 0.24) continue
    const score = p.dot(want) / reach - height * 4
    if (score > best.score) {
      best.score = score
      best.at.copy(origin).addScaledVector(want, reach)
    }
  }
  return best.at
}

type MusclePlace = {
  /** Two ends and the thickness of every belly on the left side; the right side is a mirror image. */
  from: THREE.Vector4[]
  to: THREE.Vector4[]
  centers: Map<string, { at: THREE.Vector3; vertex: number }>
}

const placeCache = new WeakMap<BodyMesh, MusclePlace>()

function nearestVertex(mesh: BodyMesh, at: THREE.Vector3): number {
  let best = Infinity
  let vertex = 0
  for (let i = 0; i < mesh.position.length / 3; i++) {
    const d = Math.hypot(mesh.position[i * 3] - at.x, mesh.position[i * 3 + 1] - at.y, mesh.position[i * 3 + 2] - at.z)
    if (d < best) [best, vertex] = [d, i]
  }
  return vertex
}

function placeMuscles(mesh: BodyMesh): MusclePlace {
  const known = placeCache.get(mesh)
  if (known) return known
  const ends = BELLIES.map((item) => ({
    item,
    a: skinPoint(mesh, item.region, SIDES[0], ...item.from),
    b: skinPoint(mesh, item.region, SIDES[0], ...item.to),
  }))
  const centers = new Map<string, { at: THREE.Vector3; vertex: number }>()
  ends.forEach(({ item, a, b }) => {
    if (centers.has(`${item.muscle}-L`)) return
    const at = a.clone().add(b).multiplyScalar(0.5)
    const mirrored = at.clone().setX(-at.x)
    centers.set(`${item.muscle}-L`, { at, vertex: nearestVertex(mesh, at) })
    centers.set(`${item.muscle}-R`, { at: mirrored, vertex: nearestVertex(mesh, mirrored) })
  })
  const place = {
    from: ends.map(({ item, a }) => new THREE.Vector4(a.x, a.y, a.z, item.radius)),
    to: ends.map(({ item, b }) => new THREE.Vector4(b.x, b.y, b.z, MUSCLES.indexOf(item.muscle))),
    centers,
  }
  placeCache.set(mesh, place)
  return place
}

/** Every quad side once, so the body shows its real mesh and not triangle diagonals. */
function meshLines(quads: Uint16Array): Uint32Array {
  const seen = new Set<number>()
  const out: number[] = []
  for (let q = 0; q < quads.length; q += 4) {
    for (let k = 0; k < 4; k++) {
      const [a, b] = [quads[q + k], quads[q + ((k + 1) % 4)]]
      if (a === b) continue
      const key = a < b ? a * 65536 + b : b * 65536 + a
      if (seen.has(key)) continue
      seen.add(key)
      out.push(a, b)
    }
  }
  return Uint32Array.from(out)
}

function triangles(quads: Uint16Array): Uint32Array {
  const out: number[] = []
  for (let q = 0; q < quads.length; q += 4) {
    const [a, b, c, d] = [quads[q], quads[q + 1], quads[q + 2], quads[q + 3]]
    out.push(a, b, c)
    if (c !== d) out.push(a, c, d)
  }
  return Uint32Array.from(out)
}

const skinning = (boneCount: number) => /* glsl */ `
  uniform mat4 uBones[${boneCount}];
  attribute vec4 boneIndex;
  attribute vec4 boneWeight;
  mat4 skinMatrix() {
    return uBones[int(boneIndex.x)] * boneWeight.x + uBones[int(boneIndex.y)] * boneWeight.y
         + uBones[int(boneIndex.z)] * boneWeight.z + uBones[int(boneIndex.w)] * boneWeight.w;
  }
`

/**
 * Muscles are worked out from the resting shape for every pixel, so their edges stay smooth however coarse the mesh is.
 * Result: x glow, y load, z depth inside the belly (0 edge, 1 middle), w crease between two bellies.
 */
const muscleField = /* glsl */ `
  uniform vec4 uFrom[${BELLIES.length}];
  uniform vec4 uTo[${BELLIES.length}];
  uniform vec2 uLoad[${MUSCLES.length}];
  vec4 muscleAt(vec3 rest, float soft) {
    vec3 p = vec3(abs(rest.x), rest.yz);
    float isLeft = step(0.0, rest.x);
    float first = -1.0; float second = -1.0; float load = 0.0;
    for (int i = 0; i < ${BELLIES.length}; i++) {
      vec3 line = uTo[i].xyz - uFrom[i].xyz;
      float t = clamp(dot(p - uFrom[i].xyz, line) / dot(line, line), 0.0, 1.0);
      float thick = uFrom[i].w * pow(sin(3.14159 * (0.07 + 0.86 * t)), 0.55);
      float depth = (thick - distance(p, uFrom[i].xyz + line * t)) / uFrom[i].w;
      if (depth > first) {
        second = first; first = depth;
        vec2 both = uLoad[int(uTo[i].w + 0.5)];
        load = mix(both.y, both.x, isLeft);
      } else if (depth > second) second = depth;
    }
    float crease = second > 0.0 ? 1.0 - smoothstep(0.0, 0.16, first - second) : 0.0;
    return vec4(smoothstep(-soft, soft, first) * step(0.001, load), load, first, crease);
  }
`

const vertexShader = (boneCount: number, isLine: boolean) => /* glsl */ `
  ${skinning(boneCount)}
  ${isLine ? muscleField : ""}
  varying vec3 vNormal; varying vec3 vView; varying vec3 vRest; varying vec4 vMuscle;
  void main() {
    mat4 skin = skinMatrix();
    vec4 world = modelMatrix * skin * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * mat3(skin) * normal);
    vView = cameraPosition - world.xyz;
    vRest = position;
    vMuscle = ${isLine ? "muscleAt(position, 0.08)" : "vec4(0.0)"};
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const lightHead = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform float uTime;
  uniform float uIntro;
  varying vec3 vNormal; varying vec3 vView; varying vec3 vRest; varying vec4 vMuscle;
  // One soft light band travels up the body as the scene opens.
  float sweep() {
    float y = mix(-0.2, 2.3, uIntro);
    return exp(-pow((vRest.y - y) * 9.0, 2.0)) * (1.0 - smoothstep(0.85, 1.0, uIntro));
  }
`

const skinFragment = /* glsl */ `
  ${lightHead}
  ${muscleField}
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float facing = clamp(dot(n, v), 0.0, 1.0);
    float rim = pow(1.0 - facing, 2.6);
    float key = clamp(dot(n, normalize(vec3(-0.45, 0.75, 0.7))), 0.0, 1.0);
    float fill = clamp(dot(n, normalize(vec3(0.8, 0.1, 0.4))), 0.0, 1.0);
    vec4 m = muscleAt(vRest, 0.05);
    float belly = smoothstep(0.0, 0.7, m.z);
    // Resting muscles stay readable as soft relief.
    float relief = 0.8 + 0.42 * belly - 0.3 * (1.0 - smoothstep(0.0, 0.14, abs(m.z))) * step(-0.14, m.z) - 0.35 * m.w;
    vec3 color = (vec3(0.012, 0.014, 0.017) + vec3(0.078, 0.086, 0.096) * pow(key, 1.4) + vec3(0.012, 0.017, 0.022) * fill) * relief;
    color += vec3(0.4, 0.47, 0.53) * rim;
    float beat = 0.93 + 0.07 * sin(uTime * 2.2 + vRest.y * 5.0);
    float strength = m.x * smoothstep(0.35, 1.0, uIntro);
    vec3 hue = mix(uLow, uHigh, smoothstep(0.15, 0.8, m.y));
    float shape = (0.3 + 0.42 * key + 0.5 * belly) * (1.0 - 0.6 * m.w);
    vec3 lit = hue * shape * beat * mix(0.62, 1.15, m.y) + mix(hue, vec3(1.0), 0.3) * rim * 0.6;
    lit += hue * hue * smoothstep(0.55, 1.0, m.z) * m.y * 0.35;
    color = mix(color, lit, strength * 0.95);
    color += vec3(0.5, 0.75, 0.9) * sweep() * 0.55;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`

const lineFragment = /* glsl */ `
  ${lightHead}
  void main() {
    float facing = clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0);
    float lit = vMuscle.x * smoothstep(0.35, 1.0, uIntro);
    vec3 color = mix(vec3(0.82, 0.88, 0.93), mix(uLow, vec3(1.0), 0.55), lit);
    float alpha = 0.06 + 0.2 * pow(1.0 - facing, 1.6) + 0.07 * lit + 0.5 * sweep();
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`

/** Fills in the ankles so the soles rest flat on the floor, unless the pose sets them. */
function withFlatFeet(pose: BodyPose): BodyPose {
  const flat = (side: "Left" | "Right") =>
    pose[`ankle${side}`] ?? THREE.MathUtils.clamp((pose.tilt ?? 0) - (pose[`hip${side}`] ?? 0) + (pose[`knee${side}`] ?? 0), -35, 45)
  return { ...pose, ankleLeft: flat("Left"), ankleRight: flat("Right") }
}

const EMPTY: SideLoad = { left: 0, right: 0 }
const rad = THREE.MathUtils.degToRad
/** Height of each joint above the ground when the foot is flat. */
const SOLE = { foot: 0.074, toes: 0.034, hand: 0.04 }

/** Arms rest slightly open and bent in the source mesh; poses are written from "hanging straight down". */
function armRest(bones: Map<string, THREE.Vector3>, side: "L" | "R") {
  const [a, f, h] = [`arm${side}`, `forearm${side}`, `hand${side}`].map((name) => bones.get(name) ?? new THREE.Vector3())
  const upper = f.clone().sub(a).normalize()
  const lower = h.clone().sub(f).normalize()
  return {
    open: Math.atan2(Math.abs(upper.x), -upper.y),
    bend: upper.angleTo(lower),
    hinge: upper.clone().cross(lower).normalize(),
  }
}

export function createBodyModel(mesh: BodyMesh): BodyModel {
  const group = new THREE.Group()
  const rest = new Map(mesh.bones.map((b) => [b.name, new THREE.Vector3(...b.at)]))
  const nodes = new Map(mesh.bones.map((b) => [b.name, new THREE.Object3D()]))
  const root = new THREE.Object3D()
  mesh.bones.forEach((b) => {
    const node = nodes.get(b.name)
    if (!node) return
    const parentAt = b.parent ? rest.get(b.parent) : null
    node.position.set(...b.at)
    if (parentAt) node.position.sub(parentAt)
    ;(b.parent ? nodes.get(b.parent) : root)?.add(node)
  })
  const matrices = mesh.bones.map(() => new THREE.Matrix4())
  const inverse = mesh.bones.map((b) => new THREE.Matrix4().makeTranslation(-b.at[0], -b.at[1], -b.at[2]))

  const muscles = placeMuscles(mesh)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(mesh.position, 3))
  geometry.setAttribute("boneIndex", new THREE.BufferAttribute(mesh.skinIndex, 4))
  geometry.setAttribute("boneWeight", new THREE.BufferAttribute(mesh.skinWeight, 4, true))
  geometry.setIndex(new THREE.BufferAttribute(triangles(mesh.quads), 1))
  geometry.computeVertexNormals()
  const lines = new THREE.BufferGeometry()
  Object.entries(geometry.attributes).forEach(([name, attribute]) => lines.setAttribute(name, attribute))
  lines.setIndex(new THREE.BufferAttribute(meshLines(mesh.quads), 1))

  const uniforms = {
    uBones: { value: matrices },
    uFrom: { value: muscles.from },
    uTo: { value: muscles.to },
    uLoad: { value: MUSCLES.map(() => new THREE.Vector2()) },
    uLow: { value: new THREE.Color("#FFB36B") },
    uHigh: { value: new THREE.Color("#FF4A1C") },
    uTime: { value: 0 },
    uIntro: { value: 1 },
  }
  const boneCount = mesh.bones.length
  const skin = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({ uniforms, vertexShader: vertexShader(boneCount, false), fragmentShader: skinFragment, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
  )
  const wire = new THREE.LineSegments(
    lines,
    new THREE.ShaderMaterial({ uniforms, vertexShader: vertexShader(boneCount, true), fragmentShader: lineFragment, transparent: true, depthWrite: false })
  )
  // The pose moves vertices on the graphics card, so the untouched bounds would cull it wrongly.
  skin.frustumCulled = false
  wire.frustumCulled = false
  group.add(skin, wire)

  const arms = { L: armRest(rest, "L"), R: armRest(rest, "R") }
  const legs = Object.fromEntries(
    SIDES.map(({ key }) => {
      const down = (rest.get(`foot${key}`) ?? new THREE.Vector3()).clone().sub(rest.get(`thigh${key}`) ?? new THREE.Vector3())
      return [key, Math.atan2(Math.abs(down.x), -down.y)]
    })
  ) as Record<"L" | "R", number>
  const footMiddle = rest.get("footL")?.clone().add(rest.get("footR") ?? new THREE.Vector3()).multiplyScalar(0.5) ?? new THREE.Vector3()
  const current = new Map<PoseJoint, number>()
  let wanted: BodyPose = {}
  const loads = { now: new Map<string, number>(), want: new Map<string, number>() }
  const q = new THREE.Quaternion()
  const euler = new THREE.Euler()
  const v = new THREE.Vector3()
  const at = (joint: PoseJoint) => rad(current.get(joint) ?? 0)
  const worldOf = (name: string, out: THREE.Vector3) => out.setFromMatrixPosition(nodes.get(name)?.matrixWorld ?? root.matrixWorld)

  const applyPose = () => {
    const turn = (name: string, x: number, y = 0, z = 0) => nodes.get(name)?.quaternion.setFromEuler(euler.set(x, y, z))
    turn("hips", at("tilt"))
    turn("spine", at("spine") * 0.45, at("twist") * 0.45)
    turn("chest", at("spine") * 0.55, at("twist") * 0.55)
    turn("neck", at("neck") * 0.5)
    turn("head", at("neck") * 0.5)
    for (const { key, sign } of SIDES) {
      const side = key === "L" ? "Left" : "Right"
      const arm = arms[key]
      const out = at(`armOut${side}`)
      // Collar bones carry part of a high arm, or the shoulder folds in on itself.
      const lift = Math.max(0, out - 0.9) * 0.28
      turn(`clavicle${key}`, 0, 0, sign * lift)
      const upper = nodes.get(`arm${key}`)
      upper?.quaternion
        .setFromEuler(euler.set(-at(`shoulder${side}`), 0, 0))
        .multiply(q.setFromAxisAngle(v.set(0, 0, 1), sign * (out - lift - arm.open)))
      // Leaning on the hands: the palms turn flat to the floor.
      turn(`hand${key}`, -THREE.MathUtils.smoothstep(at("tilt"), 0.9, 1.25) * 1.35)
      nodes.get(`forearm${key}`)?.quaternion.setFromAxisAngle(arm.hinge, at(`elbow${side}`) - arm.bend)
      const open = sign * (at(`hipOut${side}`) - legs[key])
      turn(`thigh${key}`, -at(`hip${side}`), 0, open)
      turn(`shin${key}`, at(`knee${side}`))
      // The sole stays flat however wide the stance is.
      turn(`foot${key}`, -at(`ankle${side}`), 0, -open * Math.cos(at(`hip${side}`)))
    }
    root.position.set(0, 0, 0)
    root.updateMatrixWorld(true)

    // Stand on whatever is lowest, and keep the feet where they were.
    let low = Infinity
    for (const { key } of SIDES) {
      low = Math.min(low, worldOf(`foot${key}`, v).y - SOLE.foot, worldOf(`toes${key}`, v).y - SOLE.toes, worldOf(`hand${key}`, v).y - SOLE.hand)
    }
    const left = worldOf("footL", new THREE.Vector3())
    const right = worldOf("footR", v)
    const lean = THREE.MathUtils.smoothstep(at("tilt"), 0.9, 1.25)
    const middle = footMiddle.z - (left.z + right.z) / 2
    root.position.set(footMiddle.x - (left.x + right.x) / 2, -low, THREE.MathUtils.lerp(middle, -worldOf("spine", v).z, lean))
    root.updateMatrixWorld(true)
    mesh.bones.forEach((b, i) => {
      const node = nodes.get(b.name)
      if (node) matrices[i].multiplyMatrices(node.matrixWorld, inverse[i])
    })
  }

  const applyLoads = () => {
    MUSCLES.forEach((muscle, i) => {
      uniforms.uLoad.value[i].set(loads.now.get(`${muscle}-L`) ?? 0, loads.now.get(`${muscle}-R`) ?? 0)
    })
  }

  const ease = (dt: number) => {
    const k = 1 - Math.exp(-9 * dt)
    const joints = new Set<PoseJoint>([...current.keys(), ...(Object.keys(wanted) as PoseJoint[])])
    joints.forEach((joint) => {
      const now = current.get(joint) ?? 0
      current.set(joint, now + ((wanted[joint] ?? 0) - now) * k)
    })
    loads.want.forEach((want, key) => {
      const now = loads.now.get(key) ?? 0
      loads.now.set(key, now + (want - now) * k)
    })
  }

  applyPose()

  return {
    group,
    setPose: (next, isInstant = false) => {
      const pose = withFlatFeet(next)
      wanted = pose
      if (!isInstant) return
      current.clear()
      ;(Object.entries(pose) as [PoseJoint, number][]).forEach(([joint, value]) => current.set(joint, value))
      applyPose()
    },
    setLoads: (next) => {
      MUSCLES.forEach((muscle) => {
        const load = next[muscle] ?? EMPTY
        loads.want.set(`${muscle}-L`, load.left)
        loads.want.set(`${muscle}-R`, load.right)
      })
    },
    setAccent: (low, high) => {
      uniforms.uLow.value.set(low)
      uniforms.uHigh.value.set(high)
    },
    muscleAt: (muscle, side) => {
      const center = muscles.centers.get(`${muscle}-${side === "left" ? "L" : "R"}`)
      if (!center) return null
      const out = new THREE.Vector3()
      for (let k = 0; k < 4; k++) {
        const weight = mesh.skinWeight[center.vertex * 4 + k] / 255
        if (weight > 0) out.addScaledVector(v.copy(center.at).applyMatrix4(matrices[mesh.skinIndex[center.vertex * 4 + k]]), weight)
      }
      return group.localToWorld(out)
    },
    jointAt: (bone) => (nodes.has(bone) ? group.localToWorld(worldOf(bone, new THREE.Vector3())) : null),
    frame: (time, dt, intro) => {
      ease(dt)
      applyPose()
      applyLoads()
      uniforms.uTime.value = time
      uniforms.uIntro.value = intro
    },
    dispose: () => {
      geometry.dispose()
      lines.dispose()
      skin.material.dispose()
      wire.material.dispose()
    },
  }
}
