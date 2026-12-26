/* eslint-disable @next/next/no-img-element */
"use client"

import type { SiteIcon } from "@/components/site/sight-icons"
import Link from "next/link"
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Activity, ArrowUpRight, Map as MapIcon } from "lucide-react"
import { CarIcon as CarFront, FireIcon as Flame } from "@/registry/sightui/icons"
import { SceneStage3D } from "@/components/site/scene-view-3d"
import type { Phase, Words } from "@/content/scene-3d"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type View = { slug: string; image: string; icon: SiteIcon; name: Words; line: Words }

const VIEWS: View[] = [
  {
    slug: "home-gym-coach", image: "/demo/home-gym.webp", icon: Activity,
    name: ["Body", "Cơ thể"], line: ["See which muscles are working", "Thấy cơ nào đang làm việc"],
  },
  {
    slug: "ev-parking-fire-watch", image: "/demo/parking-ev.webp", icon: MapIcon,
    name: ["Incident map", "Bản đồ sự cố"], line: ["See where it is happening", "Thấy sự cố nằm ở đâu"],
  },
  {
    slug: "sports-ai-referee", image: "/demo/sports-court.webp", icon: Flame,
    name: ["Heat map", "Bản đồ nhiệt"], line: ["See where the play builds up", "Thấy chỗ nào sôi động nhất"],
  },
  {
    slug: "predictive-cutin-blindspot", image: "/demo/car-cutin-predict.webp", icon: CarFront,
    name: ["Road ahead", "Đường phía trước"], line: ["See what the driver cannot", "Thấy thứ tài xế chưa thấy"],
  },
]

/** When the scene moves on from "looking" to "understood" to "what to do". */
const STEP_MS = [2600, 5200]

/** Plays the three stages once each time another view is opened. Goes straight to the end for reduced motion. */
function useStoryPhase(key: string, isSeen: boolean): Phase {
  const [state, setState] = useState<{ key: string; phase: Phase }>({ key, phase: 1 })
  useEffect(() => {
    if (!isSeen) return
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timers = ([2, 3] as const).map((phase, i) => window.setTimeout(() => setState({ key, phase }), isStill ? 0 : STEP_MS[i]))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [key, isSeen])
  return state.key === key ? state.phase : 1
}

/** One ordinary camera picture, and the same moment as a scene you can turn around. */
export function Views3DShowcase() {
  const lang = useLang()
  const isVi = lang === "vi"
  const say = (words: Words) => words[isVi ? 1 : 0]
  const uid = useId()
  const [index, setIndex] = useState(0)
  const [isSeen, setSeen] = useState(false)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const view = VIEWS[index]
  const phase = useStoryPhase(view.slug, isSeen)

  useEffect(() => {
    const node = stageRef.current
    if (!node) return
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.35 })
    watcher.observe(node)
    return () => watcher.disconnect()
  }, [])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + VIEWS.length) % VIEWS.length
    setIndex(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <section data-views-3d="" aria-labelledby={`${uid}-title`} className="w-full border-b border-border/60 py-14">
      <div className="sight-container">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id={`${uid}-title`} className="text-balance text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[34px] sm:leading-[1.12]">
              {isVi ? "Xem dữ liệu camera ở dạng 3D" : "Explore camera data in 3D"}
            </h2>
            <p className="mt-2 text-pretty text-[15px] text-muted-foreground">
              {isVi
                ? "Chọn một cảnh rồi kéo để xoay mô hình."
                : "Choose a scene, then drag to rotate the model."}
            </p>
          </div>
          <Link
            href={`/use-cases/${view.slug}`}
            className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {isVi ? "Xem tình huống này" : "Open this use case"}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div
          ref={stageRef}
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${index}`}
          className="relative mt-7 rounded-[30px] bg-foreground/[.04] p-1.5 shadow-[inset_0_0_0_1px_var(--border)]"
        >
          <SceneStage3D key={view.slug} slug={view.slug} phase={phase} lang={lang} className="aspect-[4/5] rounded-[24px] sm:aspect-[16/10] lg:aspect-[2.1/1]">
            <figure data-scene-fixed="" className="pointer-events-none absolute left-4 top-4 w-[112px] rounded-[16px] bg-[#101214]/70 p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,.14),0_16px_32px_-16px_rgba(0,0,0,.8)] backdrop-blur-md sm:left-5 sm:top-5 sm:w-[148px] lg:w-[196px]">
              <img key={view.image} src={view.image} alt="" width={196} height={122} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-[12px] object-cover" />
              <figcaption className="px-1.5 pb-1 pt-1.5 text-[11.5px] font-medium leading-tight text-white/85">
                {isVi ? "Hình từ camera" : "Camera picture"}
              </figcaption>
            </figure>
          </SceneStage3D>
        </div>

        <div role="tablist" aria-label={isVi ? "Chọn góc nhìn 3D" : "Choose a 3D view"} onKeyDown={onKeyDown} className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {VIEWS.map((item, i) => {
            const Icon = item.icon
            const isOn = i === index
            return (
              <button
                key={item.slug}
                ref={(node) => {
                  tabsRef.current[i] = node
                }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={isOn}
                aria-controls={`${uid}-panel`}
                tabIndex={isOn ? 0 : -1}
                onClick={() => {
                  setIndex(i)
                }}
                className={cn(
                  "group flex items-start gap-3 rounded-[18px] p-3.5 text-left outline-none transition-[background-color,box-shadow] duration-200 focus-visible:shadow-[0_0_0_2px_var(--ring)]",
                  isOn ? "bg-card shadow-[inset_0_0_0_1px_var(--border),0_10px_24px_-18px_rgba(0,0,0,.5)]" : "hover:bg-foreground/[.04]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-[12px] transition-colors duration-200",
                    isOn ? "bg-foreground text-background" : "bg-foreground/[.06] text-foreground"
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[14px] font-semibold leading-tight text-foreground">{say(item.name)}</span>
                  <span className="text-pretty text-[12.5px] leading-snug text-muted-foreground">{say(item.line)}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
