import { readFile } from "node:fs/promises"
import path from "node:path"
import { createElement, type ComponentType } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, test } from "vitest"
import { ICON_CATEGORIES, ICON_STYLES, iconComponentName, icons } from "@/content/icons"
import * as exported from "@/registry/sightui/icons"
import type { SightIconArt, SightIconProps } from "@/registry/sightui/icons"
import { sightIconToSvg } from "@/registry/sightui/icons/to-svg"

const GRID = 24
const HALF_STROKE = 0.75
const ARGS = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 } as const
/** Reading 151 small files is slow on an external disk. */
const FILE_TIMEOUT_MS = 60_000
const PUBLIC_DIR = path.join(process.cwd(), "public/icons/sightui")

type Point = readonly [number, number]
type Bounds = { min: number; max: number }

function readArgs(source: string, isArc: boolean): number[] {
  const number = /[+-]?(?:\d+\.?\d*|\.\d+)/y
  const values: number[] = []
  let at = 0
  while (at < source.length) {
    if (/[\s,]/.test(source[at])) {
      at += 1
      continue
    }
    const isFlag = isArc && (values.length % 7 === 3 || values.length % 7 === 4)
    number.lastIndex = at
    const text = isFlag ? source[at] : number.exec(source)?.[0]
    if (!text || (isFlag && !/[01]/.test(text))) throw new Error(`Bad path number near "${source.slice(at)}"`)
    values.push(Number(text))
    at += text.length
  }
  return values
}

/** Points on an SVG arc, so the bulge of a curve is measured and not only its end points. */
function arcPoints([x1, y1]: Point, args: readonly number[], [x2, y2]: Point): Point[] {
  const [rx, ry, , large, sweep] = args
  const dx = (x1 - x2) / 2
  const dy = (y1 - y2) / 2
  const reach = (dx / rx) ** 2 + (dy / ry) ** 2
  const grow = Math.max(1, Math.sqrt(reach))
  const [a, b] = [rx * grow, ry * grow]
  const k = Math.sqrt(Math.max(0, 1 / Math.max(reach / grow ** 2, 1e-9) - 1)) * (large === sweep ? -1 : 1)
  const [cxp, cyp] = [(k * a * dy) / b, (-k * b * dx) / a]
  const [cx, cy] = [cxp + (x1 + x2) / 2, cyp + (y1 + y2) / 2]
  const start = Math.atan2((dy - cyp) / b, (dx - cxp) / a)
  const raw = Math.atan2((-dy - cyp) / b, (-dx - cxp) / a) - start
  const turn = sweep ? (raw < 0 ? raw + 2 * Math.PI : raw) : raw > 0 ? raw - 2 * Math.PI : raw
  return Array.from({ length: 13 }, (_, i) => {
    const angle = start + (turn * i) / 12
    return [cx + a * Math.cos(angle), cy + b * Math.sin(angle)] as const
  })
}

function curvePoints(p: readonly Point[]): Point[] {
  return Array.from({ length: 13 }, (_, i) => {
    const t = i / 12
    const u = 1 - t
    const at = (k: 0 | 1) => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]
    return [at(0), at(1)] as const
  })
}

/** Walks path data and returns points along it. Throws when the data is not a valid path. */
function samplePath(d: string): Point[] {
  if (!/^[Mm]/.test(d) || /[^MmLlHhVvCcAaZz\d\s.,+-]/.test(d)) throw new Error("Unexpected path command")
  const points: Point[] = []
  let at: Point = [0, 0]
  let start: Point = [0, 0]

  for (const [, letter, source] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const kind = letter.toLowerCase() as keyof typeof ARGS
    const values = readArgs(source, kind === "a")
    const size = ARGS[kind]
    if (size === 0 ? values.length !== 0 : values.length === 0 || values.length % size !== 0) {
      throw new Error(`"${letter}" has ${values.length} numbers`)
    }
    if (kind === "z") {
      at = start
      continue
    }
    for (let i = 0; i < values.length; i += size) {
      const args = values.slice(i, i + size)
      const [ox, oy] = letter === kind ? at : [0, 0]
      const end: Point =
        kind === "h" ? [args[0] + ox, at[1]] : kind === "v" ? [at[0], args[0] + oy] : [args[size - 2] + ox, args[size - 1] + oy]
      if (kind === "a") points.push(...arcPoints(at, args, end))
      else if (kind === "c") points.push(...curvePoints([at, [args[0] + ox, args[1] + oy], [args[2] + ox, args[3] + oy], end]))
      else points.push(end)
      if (kind === "m" && i === 0) start = end
      at = end
    }
  }
  return points
}

function boundsOf(d: string, pad = 0): Bounds {
  const values = samplePath(d).flat()
  return { min: Math.min(...values) - pad, max: Math.max(...values) + pad }
}

function pathsOf(art: SightIconArt): { label: string; d: string; pad: number }[] {
  return [
    { label: "linear stroke", d: art.linear.stroke, pad: HALF_STROKE },
    { label: "linear fill", d: art.linear.fill ?? "", pad: 0 },
    { label: "bulk back", d: art.bulk.back, pad: 0 },
    { label: "bulk front", d: art.bulk.front, pad: 0 },
    { label: "bold", d: art.bold, pad: 0 },
  ].filter(({ d }) => d !== "")
}

const components = exported as unknown as Record<string, ComponentType<SightIconProps>>

describe("icon art", () => {
  test("every icon has its own name", () => {
    const names = icons.map((icon) => icon.name)
    expect(new Set(names).size).toBe(names.length)
    expect(names.every((name) => /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name))).toBe(true)
  })

  test.each(icons.map((icon) => [icon.name, icon] as const))("%s has three valid styles inside the grid", (_, { art }) => {
    expect(art.linear.stroke || art.linear.fill).toBeTruthy()
    expect(art.bulk.back).toBeTruthy()
    expect(art.bulk.front).toBeTruthy()
    expect(art.bold).toBeTruthy()

    for (const { label, d, pad } of pathsOf(art)) {
      const { min, max } = boundsOf(d, pad)
      expect(min, `${label} starts inside the grid`).toBeGreaterThanOrEqual(0)
      expect(max, `${label} ends inside the grid`).toBeLessThanOrEqual(GRID)
    }
  })

  test("rejects broken path data", () => {
    expect(() => samplePath("M1 2l3")).toThrow()
    expect(() => samplePath("L1 2")).toThrow()
    expect(() => samplePath("M1 2x3 4")).toThrow()
  })
})

describe("icon labels", () => {
  test("every icon has English and Vietnamese labels and a known category", () => {
    const categories = new Set(ICON_CATEGORIES.map((category) => category.id))
    for (const icon of icons) {
      expect(icon.en.trim(), icon.name).not.toBe("")
      expect(icon.vi.trim(), icon.name).not.toBe("")
      expect(categories.has(icon.category), icon.name).toBe(true)
    }
  })

  test("every category holds icons", () => {
    for (const { id } of ICON_CATEGORIES) expect(icons.some((icon) => icon.category === id), id).toBe(true)
  })
})

describe("icon components", () => {
  test("every icon is exported as a component, and nothing is exported without a label", () => {
    const wanted = icons.map((icon) => iconComponentName(icon.name)).sort()
    const actual = Object.keys(exported).filter((key) => key.endsWith("Icon") && key !== "SightIcon" && key !== "createSightIcon")
    expect(actual.sort()).toEqual(wanted)
  })

  test("is hidden from screen readers until it is named", () => {
    const { CameraIcon } = components
    expect(renderToStaticMarkup(createElement(CameraIcon))).toContain('aria-hidden="true"')

    const titled = renderToStaticMarkup(createElement(CameraIcon, { title: "Front door" }))
    expect(titled).toContain("<title>Front door</title>")
    expect(titled).toContain('role="img"')
    expect(titled).not.toContain("aria-hidden")

    expect(renderToStaticMarkup(createElement(CameraIcon, { "aria-label": "Front door" }))).not.toContain("aria-hidden")
  })

  test("applies size, stroke width and class name", () => {
    const markup = renderToStaticMarkup(createElement(components.ScanIcon, { size: 32, strokeWidth: 2, className: "text-red-500" }))
    expect(markup).toContain('width="32"')
    expect(markup).toContain('height="32"')
    expect(markup).toContain('viewBox="0 0 24 24"')
    expect(markup).toContain('stroke-width="2"')
    expect(markup).toContain('class="text-red-500"')
  })

  test("uses only currentColor and no ids, masks or clip paths in any style", () => {
    for (const icon of icons) {
      for (const variant of ICON_STYLES) {
        const markup = renderToStaticMarkup(createElement(components[iconComponentName(icon.name)], { variant }))
        expect(markup, `${icon.name} ${variant}`).not.toMatch(/\sid=|mask|clip|#[0-9a-f]{3}/i)
        expect(markup, `${icon.name} ${variant}`).toContain("currentColor")
      }
    }
  })
})

describe("standalone SVG files", () => {
  test.each(ICON_STYLES)(
    "%s files match the icon data",
    async (style) => {
      const files = await Promise.all(
        icons.map((icon) => readFile(path.join(PUBLIC_DIR, style, `${icon.name}.svg`), "utf8"))
      )
      icons.forEach((icon, i) => {
        expect(files[i].trim(), `${style}/${icon.name}: run node scripts/build-icons.ts`).toBe(sightIconToSvg(icon.art, style))
      })
    },
    FILE_TIMEOUT_MS
  )
})
