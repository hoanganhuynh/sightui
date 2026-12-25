/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { useMemo, useRef, useState, ViewTransition } from "react"
import { ArrowRight, Play } from "lucide-react"
import { CAMERA_LABELS, SECTOR_LABELS, type Sector, type UseCase } from "@/content/use-cases"
import { CAMERA_LABELS_VI, SECTOR_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { AdaptiveVisionThumbPreview } from "@/components/site/adaptive-vision-overlay"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { CameraKindIcon } from "@/components/site/sight-icons"
import { SegIndicator } from "@/components/site/motion"
import {
  TOPICS,
  getTopicMeta,
  getUseCaseTopic,
  getUseCaseVisionMode,
  getVisionModeMeta,
  type TopicId,
} from "@/lib/use-case-taxonomy"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const FILTERS: { id: "all" | Sector; label: string; labelVi: string; icon?: string }[] = [
  { id: "all", label: "All", labelVi: SITE_VI.useCases.filterAll },
  { id: "fixed", label: SECTOR_LABELS.fixed, labelVi: SECTOR_LABELS_VI.fixed, icon: "cctv" },
  { id: "phone", label: SECTOR_LABELS.phone, labelVi: SECTOR_LABELS_VI.phone, icon: "phone" },
  { id: "mobility", label: SECTOR_LABELS.mobility, labelVi: SECTOR_LABELS_VI.mobility, icon: "vehicle" },
]

/**
 * Clean, airy, borderless floating gallery card (1mockup.space aesthetic)
 * with live scenario-adaptive AI vision SVG overlay inside the camera viewport.
 */
export function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const lang = useLang()
  const vi = lang === "vi"
  const uc = localizeUseCase(useCase, lang)
  const cameraLabel = vi ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]
  const topicMeta = getTopicMeta(getUseCaseTopic(useCase))
  const visionMode = getUseCaseVisionMode(useCase)
  const visionMeta = getVisionModeMeta(visionMode)

  return (
    <Link
      href={`/use-cases/${uc.slug}`}
      data-use-case={uc.slug}
      className="sight-reveal-scale group flex flex-col gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-[18px] border border-border/70 bg-[#09090b]">
        <ViewTransition name={`uc-media-${uc.slug}`} share="morph" default="none">
          <img
            src={uc.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </ViewTransition>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
        />
        <AdaptiveVisionThumbPreview mode={visionMode} />
        <FeedSafeFrame compact />

        <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/80 px-2.5 py-1 text-[11px] font-medium text-zinc-100 ring-1 ring-white/10 backdrop-blur-md">
          <CameraKindIcon kind={uc.camera} className="size-3" />
          {uc.sector === "phone" ? `${cameraLabel} · 375×812` : cameraLabel}
        </span>

        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ backgroundColor: visionMeta.accent }}
          />
          <span>{vi ? visionMeta.shortVi : visionMeta.shortEn}</span>
          {uc.video && <Play aria-hidden="true" className="ml-0.5 size-2.5 fill-[#4ADE80] text-[#4ADE80]" />}
        </span>

        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-[11px] text-zinc-200">
          <span className="line-clamp-1">{uc.withAi}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1 px-0.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate text-[14.5px] font-semibold tracking-[-0.02em] text-foreground">
            {uc.title}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors group-hover:text-foreground group-hover:underline">
            {vi ? "Chi tiết" : "Blueprint"}
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 text-[12.5px] text-muted-foreground">
          <span className="truncate">{vi ? topicMeta.shortVi : topicMeta.shortEn}</span>
          <span className="shrink-0 font-mono text-[11px] tabular-nums">
            {uc.components.length} {vi ? SITE_VI.useCases.componentsCount : "components"}
          </span>
        </div>
      </div>
    </Link>
  )
}

export function UseCaseGallery({
  useCases,
  limit,
  showFilters = true,
}: {
  useCases: UseCase[]
  limit?: number
  showFilters?: boolean
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const [filter, setFilter] = useState<"all" | Sector>("all")
  const [topic, setTopic] = useState<"all" | TopicId>("all")
  const filterRef = useRef<HTMLDivElement | null>(null)
  const available = FILTERS.filter(
    (f) => f.id === "all" || useCases.some((u) => u.sector === f.id)
  )
  const availableTopics = TOPICS.filter((t) =>
    useCases.some((u) => getUseCaseTopic(u) === t.id)
  )

  const shown = useMemo(() => {
    let list = filter === "all" ? useCases : useCases.filter((u) => u.sector === filter)
    if (topic !== "all") {
      list = list.filter((u) => getUseCaseTopic(u) === topic)
    }
    return limit ? list.slice(0, limit) : list
  }, [filter, topic, useCases, limit])

  return (
    <div className="flex flex-col gap-6">
      {showFilters && (
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            ref={filterRef}
            role="group"
            aria-label={vi ? SITE_VI.useCases.filterAria : "Filter use cases by camera type"}
            className="sight-seg flex flex-wrap gap-1.5"
          >
            <SegIndicator containerRef={filterRef} activeKey={filter} />
            {available.map((f) => {
              const count =
                f.id === "all"
                  ? useCases.length
                  : useCases.filter((u) => u.sector === f.id).length
              const selected = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  data-seg-item=""
                  aria-pressed={selected}
                  onClick={() => {
                    playSound("tick")
                    setFilter(f.id)
                  }}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors duration-[250ms] active:scale-[0.97] ${
                    selected
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.icon && <CameraKindIcon kind={f.icon} className="size-3.5" />}
                  <span>{vi ? f.labelVi : f.label}</span>
                  <span className="font-mono text-[10px] tabular-nums">{count}</span>
                </button>
              )
            })}
          </div>

          <div
            role="group"
            aria-label={vi ? "Lọc theo chủ đề" : "Filter by topic"}
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              aria-pressed={topic === "all"}
              onClick={() => {
                playSound("tick")
                setTopic("all")
              }}
              className={`inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
                topic === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {vi ? "Mọi chủ đề" : "All topics"}
            </button>
            {availableTopics.map((t) => {
              const active = topic === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    playSound("tick")
                    setTopic(t.id)
                  }}
                  className={`inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {vi ? t.shortVi : t.shortEn}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {shown.map((u) => (
          <UseCaseCard key={u.slug} useCase={u} />
        ))}
      </div>
    </div>
  )
}
