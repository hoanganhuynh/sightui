import { describe, expect, test } from "vitest"
import { SCENE_VIEWS_3D, type Words } from "@/content/scene-3d"
import { useCases } from "@/content/use-cases"

/** Every [English, Vietnamese] pair anywhere in a scene. */
function wordPairs(value: unknown): Words[] {
  if (Array.isArray(value)) {
    if (value.length === 2 && value.every((v) => typeof v === "string")) return [value as Words]
    return value.flatMap(wordPairs)
  }
  return value && typeof value === "object" ? Object.values(value).flatMap(wordPairs) : []
}

describe("3D scene views", () => {
  const entries = Object.entries(SCENE_VIEWS_3D)

  test("each one belongs to a real use case", () => {
    const slugs = new Set(useCases.map((u) => u.slug))
    expect(entries.map(([slug]) => slug).filter((slug) => !slugs.has(slug))).toEqual([])
  })

  test("each one says everything in both languages", () => {
    for (const [slug, view] of entries) {
      const pairs = wordPairs(view)
      expect(pairs.length, slug).toBeGreaterThan(0)
      expect(pairs.filter(([en, vi]) => !en.trim() || !vi.trim()), slug).toEqual([])
    }
  })

  test("something new appears after the first look", () => {
    const still = entries.filter(([, view]) => !JSON.stringify(view).match(/"from":|"p2":|"p3":/)).map(([slug]) => slug)
    expect(still).toEqual([])
  })
})
