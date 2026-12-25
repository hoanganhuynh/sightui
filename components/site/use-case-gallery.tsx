/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { useId, useMemo, useRef, useState, ViewTransition } from "react"
import { motion } from "motion/react"
import { PanelRightOpen, Play, Sparkles } from "lucide-react"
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
import { playSound } from "@/lib/sound"

const FILTERS: { id: "all" | Sector; label: string; labelVi: string; icon?: string }[] = [
  { id: "all", label: "All", labelVi: SITE_VI.useCases.filterAll },
  { id: "fixed", label: SECTOR_LABELS.fixed, labelVi: SECTOR_LABELS_VI.fixed, icon: "cctv" },
  { id: "phone", label: SECTOR_LABELS.phone, labelVi: SECTOR_LABELS_VI.phone, icon: "phone" },
  { id: "mobility", label: SECTOR_LABELS.mobility, labelVi: SECTOR_LABELS_VI.mobility, icon: "vehicle" },
]

/**
 * Optical monitor gallery card: crisp double-framed camera bezel, honest post-algorithm
 * SightUI pattern pill, frosted bottom AI outcome bar, and click-to-open 50% right panel.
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
        playSound("tick")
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
        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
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
  const galleryUid = useId()
  const [filter, setFilter] = useState<"all" | Sector>("all")
  const [topic, setTopic] = useState<"all" | TopicId>("all")
  const [selectedUc, setSelectedUc] = useState<UseCase | null>(null)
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
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors duration-[200ms] active:scale-[0.97] ${
                    selected
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.icon && <CameraKindIcon kind={f.icon} className="size-3.5" />}
                  <span>{vi ? f.labelVi : f.label}</span>
                  <span className={`font-mono text-[10px] tabular-nums ${selected ? "text-primary-foreground" : "text-muted-foreground"}`}>
                    {count}
                  </span>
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
              className={`relative inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
                topic === "all"
                  ? "border-transparent text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {topic === "all" && (
                <motion.span
                  layoutId={`${galleryUid}-topic-pill`}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 440, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-foreground"
                />
              )}
              <span className="relative z-10">{vi ? "Mọi chủ đề" : "All topics"}</span>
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
                  className={`relative inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
                    active
                      ? "border-transparent text-background"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`${galleryUid}-topic-pill`}
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-foreground"
                    />
                  )}
                  <span className="relative z-10">{vi ? t.shortVi : t.shortEn}</span>
                </button>
              )
            })}
          </div>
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
