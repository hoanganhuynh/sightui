import { afterEach, describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { SceneView3DPanel } from "@/components/site/scene-view-3d"
import { BodyMap3D, type MuscleLoad } from "@/registry/sightui/ui/body-map-3d"
import { DriveView3D, type DriveObject } from "@/registry/sightui/ui/drive-view-3d"
import { HeatField3D, type HeatPin, type HeatSpot } from "@/registry/sightui/ui/heat-field-3d"
import { Scene3D, ScenePin, type SceneModel, type SceneView } from "@/registry/sightui/ui/scene-3d"
import { SiteMap3D, type SiteIncident, type SitePlan } from "@/registry/sightui/ui/site-map-3d"

const VIEW: SceneView = { target: [0, 0, 0], distance: 5, azimuth: 0, elevation: 10 }
const BOX = "h-[320px] w-[480px]"
const WAIT = { timeout: 9000 }

afterEach(() => vi.restoreAllMocks())

describe("Scene3D", () => {
  test("names the picture, shows its pins and frees the model when it leaves", async () => {
    const model = { frame: vi.fn(), dispose: vi.fn() } satisfies SceneModel
    const setup = () => model
    const screen = await render(
      <Scene3D label="One package" view={VIEW} setup={setup} className={BOX}>
        <ScenePin at={[0, 0, 0]}>Package A12</ScenePin>
      </Scene3D>
    )
    await expect.element(screen.getByRole("img", { name: "One package" })).toBeVisible()
    await expect.element(screen.getByText("Package A12"), WAIT).toBeVisible()
    expect(model.frame).toHaveBeenCalled()
    await screen.unmount()
    expect(model.dispose).toHaveBeenCalledOnce()
  })

  test("turns with the arrow keys and then puts the hint away", async () => {
    const screen = await render(<Scene3D label="Turn me" view={VIEW} setup={() => ({})} hint="Drag to turn" className={BOX} />)
    const hint = screen.getByText("Drag to turn")
    await expect.element(hint).toHaveAttribute("data-hidden", "false")
    ;(screen.getByRole("img", { name: "Turn me" }).element() as HTMLElement).focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect.element(hint).toHaveAttribute("data-hidden", "true")
  })

  test("still says what it shows on a device without WebGL", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    vi.spyOn(console, "error").mockImplementation(() => {})
    const screen = await render(<Scene3D label="Warehouse map" view={VIEW} setup={() => ({})} className={BOX} />)
    await expect.element(screen.getByText("Warehouse map")).toBeVisible()
    expect(document.querySelector('[data-scene-3d="fallback"]')).not.toBeNull()
  })
})

const PLAN: SitePlan = { half: [20, 14], blocks: [{ at: [-8, -5], size: [8, 6, 5] }] }
const INCIDENTS: SiteIncident[] = [{ id: "box", at: [4, 2], severity: 0.8, title: "Box on the floor", detail: "Aisle 4" }]

describe("SiteMap3D", () => {
  test("lets people pick an incident", async () => {
    const onSelect = vi.fn()
    const screen = await render(<SiteMap3D plan={PLAN} incidents={INCIDENTS} onSelect={onSelect} selectedId="box" label="Aisles" className={BOX} />)
    const pin = screen.getByRole("button", { name: /Box on the floor/ })
    await expect.element(pin, WAIT).toBeVisible()
    await expect.element(pin).toHaveAttribute("aria-pressed", "true")
    ;(pin.element() as HTMLElement).click()
    expect(onSelect).toHaveBeenCalledWith("box")
  })

  test("reads the incident out loud as part of the picture's name", async () => {
    const screen = await render(<SiteMap3D plan={PLAN} incidents={INCIDENTS} label="Aisles" className={BOX} />)
    await expect.element(screen.getByRole("img", { name: /Aisles.*Box on the floor/ })).toBeVisible()
  })
})

const SPOTS: HeatSpot[] = [{ at: [0.4, 0.4], value: 0.9, radius: 0.1 }]
const PINS: HeatPin[] = [{ id: "a", at: [0.4, 0.4], title: "38 touches", detail: "Left wing" }]

describe("HeatField3D", () => {
  test.each(["football", "basketball", "tennis", "pickleball", "badminton", "floor"] as const)("draws the %s ground with its pin and legend", async (surface) => {
    const screen = await render(<HeatField3D surface={surface} spots={SPOTS} pins={PINS} legend={["Less", "More"]} label="Pitch" className={BOX} />)
    await expect.element(screen.getByText("38 touches"), WAIT).toBeVisible()
    await expect.element(screen.getByText("Less", { exact: true })).toBeVisible()
  })
})

const LOADS: MuscleLoad[] = [{ muscle: "quads", load: 0.72, isPinned: true }]

describe("BodyMap3D", () => {
  test("loads the body and labels the working muscle", async () => {
    const screen = await render(<BodyMap3D pose="squat" loads={LOADS} joints={[{ joint: "kneeLeft", text: "Knee 112°" }]} label="Squat" className={BOX} />)
    await expect.element(screen.getByText("Quadriceps"), WAIT).toBeVisible()
    await expect.element(screen.getByText("Knee 112°"), WAIT).toBeVisible()
  })

  test("explains itself when the body file is missing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const screen = await render(<BodyMap3D meshUrl="/nowhere/body.json" loads={LOADS} label="Squat" className={BOX} />)
    await expect.element(screen.getByRole("alert"), WAIT).toBeVisible()
  })
})

const ROAD: DriveObject[] = [{ id: "lead", kind: "car", at: [0, 18], tone: "critical", title: "Braking", detail: "18 m", isBraking: true }]

describe("DriveView3D", () => {
  test("labels the car ahead and takes changes without starting over", async () => {
    const screen = await render(<DriveView3D objects={ROAD} speed={30} label="Road" className={BOX} />)
    await expect.element(screen.getByText("Braking"), WAIT).toBeVisible()
    const canvas = document.querySelector("canvas")
    await screen.rerender(<DriveView3D objects={[{ ...ROAD[0], title: "Moving again", isBraking: false }]} speed={30} label="Road" className={BOX} />)
    await expect.element(screen.getByText("Moving again"), WAIT).toBeVisible()
    expect(document.querySelector("canvas")).toBe(canvas)
  })
})

describe("SceneView3DPanel", () => {
  test("shows more as the camera understands more, in the chosen language", async () => {
    const screen = await render(<SceneView3DPanel slug="ev-parking-fire-watch" phase={1} lang="vi" />)
    await expect.element(screen.getByRole("heading", { name: "Hầm xe nhìn từ trên cao" })).toBeVisible()
    await expect.element(screen.getByText("Ô tô, 34 °C"), WAIT).toBeVisible()
    expect(screen.getByText("Cháy pin, 78 °C").query()).toBeNull()
    await screen.rerender(<SceneView3DPanel slug="ev-parking-fire-watch" phase={3} lang="vi" />)
    await expect.element(screen.getByText("Cháy pin, 78 °C"), WAIT).toBeVisible()
  })

  test("shows nothing for a scene without a 3D view", async () => {
    const screen = await render(<SceneView3DPanel slug="paper-ledger-ocr" phase={1} lang="en" />)
    expect(screen.container.textContent).toBe("")
  })
})
