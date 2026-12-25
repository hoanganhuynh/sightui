import { describe, expect, it } from "vitest"
import { TRACKS } from "@/content/tracks"
import { useCases } from "@/content/use-cases"

describe("recorded tracks", () => {
  it("every use case with footage has a lazy track loader", () => {
    const missing = useCases.filter((u) => u.video && !TRACKS[u.slug]).map((u) => u.slug)
    expect(missing).toEqual([])
  })

  it("every use case now ships with footage", () => {
    expect(useCases.filter((u) => !u.video).map((u) => u.slug)).toEqual([])
  })
})
