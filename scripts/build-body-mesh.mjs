/**
 * Packs the MakeHuman base mesh (CC0 1.0, github.com/makehumancommunity/makehuman) into the small file that
 * `body-map-3d` loads: one posed-ready body, quads, a 21-bone rig and four weights per vertex.
 *
 *   node scripts/build-body-mesh.mjs <folder with base.obj, default.mhskel, default_weights.mhw, *.target>
 */
import fs from "node:fs"
import path from "node:path"
import zlib from "node:zlib"

const dir = process.argv[2]
if (!dir) throw new Error("Pass the folder that holds the MakeHuman source files")
const read = (name) => fs.readFileSync(path.join(dir, name), "utf8")

const MUSCLE = 0.55
const TARGETS = [
  ["african-male-young.target", 1 / 3],
  ["asian-male-young.target", 1 / 3],
  ["caucasian-male-young.target", 1 / 3],
  ["universal-male-young-maxmuscle-averageweight.target", MUSCLE],
]
const KEEP_GROUPS = new Set(["body", "helper-l-eye", "helper-r-eye"])

/** Our bone → its parent, the MakeHuman joint it turns around, and the source bones it absorbs. */
const side = (s) => [
  [`clavicle${s}`, "chest", `clavicle.${s}____head`, [`clavicle.${s}`, `shoulder01.${s}`]],
  [`arm${s}`, `clavicle${s}`, `upperarm01.${s}____head`, [`upperarm01.${s}`, `upperarm02.${s}`]],
  [`forearm${s}`, `arm${s}`, `lowerarm01.${s}____head`, [`lowerarm01.${s}`, `lowerarm02.${s}`]],
  [`hand${s}`, `forearm${s}`, `wrist.${s}____head`, [`wrist.${s}`, `metacarpal`, `finger`]],
  [`thigh${s}`, "hips", `upperleg01.${s}____head`, [`upperleg01.${s}`, `upperleg02.${s}`]],
  [`shin${s}`, `thigh${s}`, `lowerleg01.${s}____head`, [`lowerleg01.${s}`, `lowerleg02.${s}`]],
  [`foot${s}`, `shin${s}`, `foot.${s}____head`, [`foot.${s}`]],
  [`toes${s}`, `foot${s}`, `toe1-1.${s}____head`, [`toe`]],
]
const BONES = [
  ["hips", null, "root____head", ["root", "spine05", "pelvis.L", "pelvis.R"]],
  ["spine", "hips", "spine04____head", ["spine04", "spine03"]],
  ["chest", "spine", "spine02____head", ["spine02", "spine01", "breast.L", "breast.R"]],
  ["neck", "chest", "neck01____head", ["neck01", "neck02", "neck03"]],
  ["head", "neck", "head____head", []],
  ...side("L"),
  ...side("R"),
]
const boneIndex = new Map(BONES.map(([name], i) => [name, i]))

function ownerOf(source) {
  const s = source.endsWith(".L") ? "L" : source.endsWith(".R") ? "R" : ""
  const exact = BONES.find(([, , , from]) => from.includes(source))
  if (exact) return boneIndex.get(exact[0])
  if (s && /^(finger|metacarpal)/.test(source)) return boneIndex.get(`hand${s}`)
  if (s && /^toe/.test(source)) return boneIndex.get(`toes${s}`)
  return boneIndex.get("head")
}

const verts = []
const quads = []
let group = ""
for (const line of read("base.obj").split("\n")) {
  if (line.startsWith("v ")) verts.push(line.slice(2).trim().split(/\s+/).map(Number))
  else if (line.startsWith("g ")) group = line.slice(2).trim()
  else if (line.startsWith("f ") && KEEP_GROUPS.has(group)) {
    const f = line.slice(2).trim().split(/\s+/).map((p) => Number(p.split("/")[0]) - 1)
    quads.push(f.length === 3 ? [...f, f[2]] : f)
  }
}

for (const [file, amount] of TARGETS) {
  for (const line of read(file).split("\n")) {
    if (!line || line.startsWith("#")) continue
    const [i, x, y, z] = line.trim().split(/\s+/).map(Number)
    verts[i] = [verts[i][0] + x * amount, verts[i][1] + y * amount, verts[i][2] + z * amount]
  }
}

const rig = JSON.parse(read("default.mhskel"))
const jointAt = (key) => {
  const ids = rig.joints[key]
  if (!ids) throw new Error(`No joint ${key}`)
  return [0, 1, 2].map((k) => ids.reduce((sum, i) => sum + verts[i][k], 0) / ids.length)
}

const sums = verts.map(() => new Map())
for (const [bone, list] of Object.entries(JSON.parse(read("default_weights.mhw")).weights)) {
  const owner = ownerOf(bone)
  for (const [i, w] of list) sums[i].set(owner, (sums[i].get(owner) ?? 0) + w)
}
// Eyeballs carry no weights in the source file: they belong to the head.
sums.forEach((m) => m.size === 0 && m.set(boneIndex.get("head"), 1))

const used = [...new Set(quads.flat())].sort((a, b) => a - b)
const remap = new Map(used.map((old, i) => [old, i]))
const floor = Math.min(...used.map((i) => verts[i][1]))
const height = Math.max(...used.map((i) => verts[i][1])) - floor
// Real size in metres, feet on the floor, facing +z.
const scale = 1.8 / height
const place = ([x, y, z]) => [x * scale, (y - floor) * scale, z * scale]

const RANGE = 2
const position = new Int16Array(used.length * 3)
const skinIndex = new Uint8Array(used.length * 4)
const skinWeight = new Uint8Array(used.length * 4)
used.forEach((old, i) => {
  place(verts[old]).forEach((v, k) => (position[i * 3 + k] = Math.round((v / RANGE) * 32767)))
  const top = [...sums[old]].sort((a, b) => b[1] - a[1]).slice(0, 4)
  const total = top.reduce((s, [, w]) => s + w, 0)
  let left = 255
  top.forEach(([bone, w], k) => {
    const value = k === top.length - 1 ? left : Math.round((w / total) * 255)
    skinIndex[i * 4 + k] = bone
    skinWeight[i * 4 + k] = value
    left -= value
  })
})
const index = new Uint16Array(quads.flatMap((q) => q.map((i) => remap.get(i))))

const b64 = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString("base64")
const out = {
  source: "MakeHuman base mesh, CC0 1.0, github.com/makehumancommunity/makehuman",
  vertexCount: used.length,
  range: RANGE,
  bones: BONES.map(([name, parent, joint]) => ({ name, parent, at: place(jointAt(joint)).map((v) => Number(v.toFixed(4))) })),
  position: b64(position),
  quads: b64(index),
  skinIndex: b64(skinIndex),
  skinWeight: b64(skinWeight),
}
const file = "public/sightui/body-mesh.json"
fs.mkdirSync(path.dirname(file), { recursive: true })
fs.writeFileSync(file, JSON.stringify(out))
const bytes = fs.readFileSync(file)
console.log(`${used.length} vertices, ${quads.length} quads, ${(bytes.length / 1024).toFixed(0)} KB, ${(zlib.gzipSync(bytes).length / 1024).toFixed(0)} KB gzipped`)
console.log(out.bones.map((b) => `${b.name} ${b.at.join(",")}`).join("\n"))
