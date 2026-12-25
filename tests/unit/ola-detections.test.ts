import { describe, expect, it } from "vitest"
import Ola from "ola"
import { detectionTrackKey } from "@/lib/use-ola-detections"

describe("Ola real-time inertial tracking primitives", () => {
  it("interpolates bounding box coordinates smoothly mid-flight without abrupt jumps", async () => {
    const track = Ola({ x: 0.1, y: 0.2, w: 0.3, h: 0.4 }, 120)
    expect(track.x).toBeCloseTo(0.1, 4)

    track.set({ x: 0.5, y: 0.6 }, 120)
    // Immediately after .set(), Ola maintains continuity at the starting position
    expect(track.x).toBeGreaterThanOrEqual(0.1 - 1e-6)
    expect(track.x).toBeLessThan(0.25)

    await new Promise((r) => setTimeout(r, 65))
    const midX = track.x
    expect(midX).toBeGreaterThan(0.15)
    expect(midX).toBeLessThan(0.49)

    // Mid-transition retargeting remains continuous without snapping back
    track.set({ x: 0.7 }, 120)
    expect(Math.abs(track.x - midX)).toBeLessThan(0.08)

    await new Promise((r) => setTimeout(r, 150))
    expect(track.x).toBeCloseTo(0.7, 1)
  })

  it("derives stable track keys from explicit id or label+index fallback", () => {
    expect(
      detectionTrackKey({ id: "bottle-3", label: "bottle · uncapped", confidence: 0.98, box: [0.1, 0.2, 0.1, 0.1] }, 0)
    ).toBe("bottle-3")
    expect(
      detectionTrackKey({ label: "damp seal", confidence: 0.94, box: [0.4, 0.3, 0.2, 0.3] }, 2)
    ).toBe("damp seal::2")
  })
})
