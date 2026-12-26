"use client"

import { useMemo, useState, type ReactNode } from "react"
import { Rotate3dIcon as Rotate3d } from "@/registry/sightui/icons"
import { LazyBodyMap3D, LazyDriveView3D, LazyHeatField3D, LazySiteMap3D } from "@/components/site/lazy-3d"
import { MUSCLE_NAMES, type MuscleId } from "@/registry/sightui/lib/body-muscles"
import { MUSCLE_NAMES_VI } from "@/content/i18n/muscles-vi"
import { SCENE_VIEWS_3D, type Phase, type SceneView3D, type Timed, type Words } from "@/content/scene-3d"
import type { Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const SHAPE = "aspect-[4/3] @2xl:aspect-[16/10]"

type Say = (words: Words) => string
type ViewOf<K extends SceneView3D["kind"]> = Extract<SceneView3D, { kind: K }>
type ViewProps<K extends SceneView3D["kind"]> = { view: ViewOf<K>; phase: Phase; say: Say; hint: string; isVi: boolean; shape: string; children?: ReactNode }

/** The item as it is in this phase, or nothing when the camera has not found it yet. */
export function atPhase<T extends object>(item: Timed<T>, phase: Phase): T | null {
  const { from = 1, p2, p3, ...base } = item
  if (phase < from) return null
  return { ...(base as unknown as T), ...(phase >= 2 ? p2 : undefined), ...(phase >= 3 ? p3 : undefined) }
}

const isHere = <T,>(item: T | null): item is T => item !== null

function useItems<T extends object, R>(items: Timed<T>[] | undefined, phase: Phase, say: Say, build: (item: T, say: Say) => R): R[] {
  return useMemo(
    () => (items ?? []).map((item) => atPhase(item, phase)).filter(isHere).map((item) => build(item, say)),
    [items, phase, say, build]
  )
}

type WithWords = { title?: Words; detail?: Words }
/** Turns both languages into the one on screen; everything else passes through. */
const spoken = <T extends WithWords>({ title, detail, ...rest }: T, say: Say) => ({
  ...rest,
  title: title && say(title),
  detail: detail && say(detail),
})
const spokenLabel = <T extends { label?: Words }>({ label, ...rest }: T, say: Say) => ({ ...rest, label: label && say(label) })
const spokenText = <T extends { text?: Words }>({ text, ...rest }: T, say: Say) => ({ ...rest, text: text ? say(text) : "" })
const asIs = <T,>(item: T) => item

function BodyView({ view, phase, say, hint, isVi, shape, children }: ViewProps<"body">) {
  const [selected, setSelected] = useState<MuscleId | null>(null)
  const groups = useItems(view.loads, phase, say, asIs)
  const loads = useMemo(() => selected
    ? groups.filter((group) => group.muscle === selected).map((group) => ({ ...group, isPinned: true }))
    : groups, [groups, selected])
  const names = isVi ? MUSCLE_NAMES_VI : MUSCLE_NAMES
  const joints = useItems(view.joints, phase, say, spokenText)
  return (
    <div className="overflow-hidden rounded-[24px] bg-[#0c0e10] text-white ring-1 ring-inset ring-white/10">
      <LazyBodyMap3D
        pose={view.poses[phase - 1]} facing={view.facing} focus={view.focus} loads={loads} joints={joints}
        names={isVi ? MUSCLE_NAMES_VI : undefined} label={say(view.title)} hint={hint} className={cn(shape, "rounded-none")}
      >
        {children}
      </LazyBodyMap3D>
      {groups.length > 0 && (
        <div className="flex flex-col items-center gap-2 px-3 pb-4 pt-2" data-muscle-picker="">
          <div role="group" aria-label={isVi ? "Nhóm cơ" : "Muscle groups"} className="flex flex-wrap justify-center gap-1.5">
            {[null, ...groups.map(({ muscle }) => muscle)].map((id) => (
              <button
                key={id ?? "all"}
                type="button"
                aria-pressed={selected === id}
                onClick={() => setSelected(id)}
                className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium hover:bg-white/15 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
              >
                {id ? names[id] : isVi ? "Tất cả" : "All"}
              </button>
            ))}
          </div>
          <p className="text-center text-xs leading-relaxed text-white/65">
            {isVi ? "Mức hoạt động cơ là dữ liệu mô phỏng." : "Muscle activity values are simulated."}
          </p>
        </div>
      )}
    </div>
  )
}

function HeatView({ view, phase, say, hint, shape, children }: ViewProps<"heat">) {
  const spots = useItems(view.spots, phase, say, asIs)
  const pins = useItems(view.pins, phase, say, spoken)
  const [low, high] = view.legend
  return (
    <LazyHeatField3D
      surface={view.surface} aspect={view.aspect} palette={view.palette} spots={spots} pins={pins}
      legend={[say(low), say(high)]} label={say(view.title)} hint={hint} className={shape}
    >
      {children}
    </LazyHeatField3D>
  )
}

function SiteView({ view, phase, say, hint, shape, children }: ViewProps<"site">) {
  const incidents = useItems(view.incidents, phase, say, spoken)
  const movers = useItems(view.movers, phase, say, spokenLabel)
  return (
    <LazySiteMap3D
      plan={view.plan} cameras={view.cameras} incidents={incidents} movers={movers}
      label={say(view.title)} hint={hint} className={shape}
    >
      {children}
    </LazySiteMap3D>
  )
}

function DriveView({ view, phase, say, hint, shape, children }: ViewProps<"drive">) {
  const objects = useItems(view.objects, phase, say, spoken)
  const zones = useItems(view.zones, phase, say, asIs)
  const route = useMemo(() => (view.route ? atPhase(view.route, phase) : null), [view.route, phase])
  return (
    <LazyDriveView3D
      objects={objects} zones={zones} route={route} lanes={view.lanes} speed={view.speed} bend={view.bend}
      isScanning={view.isScanning} label={say(view.title)} hint={hint} className={shape}
    >
      {children}
    </LazyDriveView3D>
  )
}

type SceneStage3DProps = {
  slug: string
  phase: Phase
  lang: Lang
  className?: string
  /** Extra layers on the stage. Mark them with `data-scene-fixed` and the labels keep clear of them. */
  children?: ReactNode
}

/** Just the 3D scene of a use case, without a heading. */
export function SceneStage3D({ slug, phase, lang, className, children }: SceneStage3DProps) {
  const view = SCENE_VIEWS_3D[slug]
  const isVi = lang === "vi"
  const say = useMemo<Say>(() => (words) => words[isVi ? 1 : 0], [isVi])
  if (!view) return null

  const shared = { phase, say, isVi, hint: isVi ? "Kéo để xoay" : "Drag to turn", shape: className ?? SHAPE, children }
  if (view.kind === "body") return <BodyView key={slug} view={view} {...shared} />
  if (view.kind === "heat") return <HeatView view={view} {...shared} />
  if (view.kind === "site") return <SiteView view={view} {...shared} />
  return <DriveView view={view} {...shared} />
}

/** The same moment as the camera picture, rebuilt in 3D. It fills in as the camera understands more. */
export function SceneView3DPanel({ slug, phase, lang, className }: Omit<SceneStage3DProps, "children">) {
  const view = SCENE_VIEWS_3D[slug]
  if (!view) return null
  const isVi = lang === "vi"
  const title = view.title[isVi ? 1 : 0]

  return (
    <section data-scene-view={view.kind} aria-label={title} className={cn("@container flex min-w-0 flex-col gap-2.5", className)}>
      <div className="flex items-center justify-between gap-3 px-0.5">
        <h3 className="text-[14px] font-semibold text-foreground">{title}</h3>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] text-muted-foreground">
          <Rotate3d aria-hidden="true" className="size-3.5" />
          {isVi ? "Góc nhìn 3D" : "3D view"}
        </span>
      </div>
      <SceneStage3D slug={slug} phase={phase} lang={lang} />
    </section>
  )
}
