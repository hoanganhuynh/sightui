/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { useMemo, useRef, useState, ViewTransition } from "react"
import { ChevronDown, PanelRightOpen, SlidersHorizontal } from "lucide-react"
import { PlayIcon as Play, VisionAiIcon as Sparkles } from "@/registry/sightui/icons"
import { CAMERA_LABELS, SECTOR_LABELS, type Sector, type UseCase } from "@/content/use-cases"
import { CAMERA_LABELS_VI, SECTOR_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { CameraKindIcon } from "@/components/site/sight-icons"
import { SegIndicator } from "@/components/site/motion"
import { UseCaseRightPanel } from "@/components/site/use-case-drawer"
import {
  TOPICS,
  getTopicMeta,
  getUiPatternMeta,
  getUseCaseTopic,
  getUseCaseUiPattern,
  type TopicId,
} from "@/lib/use-case-taxonomy"
import { useLang } from "@/lib/i18n"

const FILTERS: { id: "all" | Sector; label: string; labelVi: string; icon?: string }[] = [
  { id: "all", label: "All", labelVi: SITE_VI.useCases.filterAll },
  { id: "fixed", label: SECTOR_LABELS.fixed, labelVi: SECTOR_LABELS_VI.fixed, icon: "cctv" },
  { id: "phone", label: SECTOR_LABELS.phone, labelVi: SECTOR_LABELS_VI.phone, icon: "phone" },
  { id: "mobility", label: SECTOR_LABELS.mobility, labelVi: SECTOR_LABELS_VI.mobility, icon: "vehicle" },
]

/**
 * Optical monitor gallery card: crisp double-framed camera bezel, honest post-algorithm
 * SightUI pattern pill, frosted bottom AI outcome bar, and click-to-open right panel.
 */
export function UseCaseCard({
  useCase,
  active = false,
  onOpen,
}: {
  useCase: UseCase
  active?: boolean
  onOpen?: (uc: UseCase) => void
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const uc = localizeUseCase(useCase, lang)
  const cameraLabel = vi ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]
  const topicMeta = getTopicMeta(getUseCaseTopic(useCase))
  const patternMeta = getUiPatternMeta(getUseCaseUiPattern(useCase))

  return (
    <Link
      href={`/use-cases/${uc.slug}`}
      data-use-case={uc.slug}
      onClick={(e) => {
        if (!onOpen) return
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onOpen(useCase)
      }}
      className={`sight-reveal-scale group flex flex-col gap-2.5 rounded-[22px] border p-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
        active
          ? "border-[var(--sight-active)] bg-card ring-2 ring-[var(--sight-active)]/35"
          : "border-border/75 bg-card/65 hover:border-foreground/25 hover:bg-card"
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-[15px] border border-white/10 bg-[#09090b]">
        <ViewTransition name={`uc-media-${uc.slug}`} share="morph" default="none">
          <img
            src={uc.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </ViewTransition>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30"
        />
        <FeedSafeFrame compact />

        {/* Top-left: Hardware Camera Type */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 text-[11px] font-medium text-zinc-100 ring-1 ring-white/12 backdrop-blur-md">
          <CameraKindIcon kind={uc.camera} className="size-3" />
          {uc.sector === "phone" ? `${cameraLabel} · 375×812` : cameraLabel}
        </span>

        {/* Top-right: SightUI Post-Algorithm UI Pattern + Live Video Dot */}
        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ backgroundColor: patternMeta.accent }}
          />
          <span>{vi ? patternMeta.shortVi : patternMeta.shortEn}</span>
          {uc.video && <Play aria-hidden="true" className="ml-0.5 size-2.5 fill-[#4ADE80] text-[#4ADE80]" />}
        </span>

        {/* Bottom Frosted AI Decision Pill */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 rounded-lg bg-[#09090b]/82 px-2.5 py-1.5 text-[11px] text-zinc-100 ring-1 ring-white/12 backdrop-blur-md">
          <Sparkles aria-hidden="true" className="size-3 shrink-0 text-[#60A5FA]" />
          <span className="line-clamp-1 font-medium">{uc.withAi}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1 px-1.5 pb-1">
        <div className="flex items-baseline justify-between gap-2.5">
          <h3 className="truncate text-[14.5px] font-semibold tracking-[-0.02em] text-foreground">
            {uc.title}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
            <PanelRightOpen aria-hidden="true" className="size-3.5" />
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 text-[12px] text-muted-foreground">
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
  const [selectedUc, setSelectedUc] = useState<UseCase | null>(null)
  const filterRef = useRef<HTMLDivElement | null>(null)
  const matching = useMemo(
    () => topic === "all" ? useCases : useCases.filter((u) => getUseCaseTopic(u) === topic),
    [topic, useCases]
  )
  const filtered = filter === "all" ? matching : matching.filter((u) => u.sector === filter)
  const shown = limit ? filtered.slice(0, limit) : filtered
  const available = FILTERS.filter(
    (f) => f.id === "all" || useCases.some((u) => u.sector === f.id)
  ).map((f) => ({
    ...f,
    count: f.id === "all" ? matching.length : matching.filter((u) => u.sector === f.id).length,
  }))
  const cameraLabel = vi ? SITE_VI.useCases.filterAria : "Filter use cases by camera type"
  const selectStyle = "h-10 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full border border-border bg-background pl-4 pr-9 text-[13px] font-medium text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <div className="flex flex-col gap-6">
      {showFilters && (
        <div className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:justify-between lg:gap-4">
          <div
            ref={filterRef}
            role="group"
            aria-label={cameraLabel}
            className="sight-seg hidden items-center gap-1 rounded-full border border-border bg-muted/50 p-1 lg:flex"
          >
            <SegIndicator containerRef={filterRef} activeKey={filter} />
            {available.map((f) => {
              const { count } = f
              const selected = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  data-seg-item=""
                  disabled={!count}
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(f.id)
                  }}
                  className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium transition-colors disabled:opacity-40 xl:px-3.5 xl:text-[13px] ${
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground enabled:hover:text-foreground"
                  }`}
                >
                  {f.icon && <CameraKindIcon kind={f.icon} className="size-3.5" />}
                  <span>{vi ? f.labelVi : f.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${selected ? "text-primary-foreground" : "text-muted-foreground"}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <label className="relative min-w-0 lg:hidden">
            <select
              aria-label={cameraLabel}
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
              className={selectStyle}
            >
              {available.map((f) => (
                <option key={f.id} value={f.id} disabled={!f.count}>
                  {f.id === "all" ? (vi ? "Mọi camera" : "All cameras") : vi ? f.labelVi : f.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-3 size-4" />
          </label>
          <label className="relative min-w-0 lg:w-48">
            <SlidersHorizontal aria-hidden="true" className="pointer-events-none absolute left-4 top-3 hidden size-4 lg:block" />
            <select
              aria-label={vi ? "Lọc theo chủ đề" : "Filter by topic"}
              value={topic}
              onChange={(e) => setTopic(e.target.value as typeof topic)}
              className={selectStyle + " lg:pl-10"}
            >
              <option value="all">{vi ? "Mọi chủ đề" : "All topics"}</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id} disabled={!useCases.some((u) =>
                  (filter === "all" || u.sector === filter) && getUseCaseTopic(u) === t.id
                )}>
                  {vi ? t.shortVi : t.shortEn}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-3 size-4" />
          </label>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((u) => (
          <UseCaseCard
            key={u.slug}
            useCase={u}
            active={selectedUc?.slug === u.slug}
            onOpen={setSelectedUc}
          />
        ))}
      </div>

      <UseCaseRightPanel
        useCase={selectedUc}
        items={shown}
        isLive
        onSelect={setSelectedUc}
        onClose={() => setSelectedUc(null)}
      />
    </div>
  )
}
