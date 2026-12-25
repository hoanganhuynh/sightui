"use client"

import { useMemo, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  BrainCircuit,
  Camera,
  CheckCircle2,
  Clock3,
  ScanEye,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import { CAMERA_LABELS, SECTOR_LABELS, useCases, type Sector, type UseCase } from "@/content/use-cases"
import { getComponentBySlug } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { CAMERA_LABELS_VI, SECTOR_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { UseCaseCard } from "@/components/site/use-case-gallery"
import { UseCaseSceneView } from "@/components/site/use-case-scene"
import { CopyButton } from "@/components/site/copy-button"
import { SegIndicator } from "@/components/site/motion"
import { CameraKindIcon, ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"
import {
  TOPICS,
  VISION_MODES,
  getTopicMeta,
  getUseCaseTopic,
  getUseCaseVisionMode,
  getVisionModeMeta,
  type TopicId,
  type VisionModeId,
} from "@/lib/use-case-taxonomy"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const STEP_ICONS = [Camera, ScanEye, BrainCircuit, BellRing]

const LIVE_SECTOR_FILTERS: { id: "all" | Sector; labelEn: string; labelVi: string; icon?: string }[] = [
  { id: "all", labelEn: "All devices", labelVi: SITE_VI.useCases.filterAll },
  { id: "fixed", labelEn: SECTOR_LABELS.fixed, labelVi: SECTOR_LABELS_VI.fixed, icon: "cctv" },
  { id: "phone", labelEn: SECTOR_LABELS.phone, labelVi: SECTOR_LABELS_VI.phone, icon: "phone" },
  { id: "mobility", labelEn: SECTOR_LABELS.mobility, labelVi: SECTOR_LABELS_VI.mobility, icon: "vehicle" },
]

const PLANNED_FILTERS: { id: "all" | Sector; labelEn: string; icon?: string }[] = [
  { id: "all", labelEn: "All planned" },
  { id: "fixed", labelEn: "Fixed CCTV", icon: "cctv" },
  { id: "phone", labelEn: "Handheld & AR", icon: "phone" },
  { id: "mobility", labelEn: "Fleet & Wearables", icon: "vehicle" },
]

function PlannedBlueprintDirectory({
  planned,
  topicFilter,
  visionFilter,
  searchQuery,
}: {
  planned: UseCase[]
  topicFilter: "all" | TopicId
  visionFilter: "all" | VisionModeId
  searchQuery: string
}) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null
  const [sector, setSector] = useState<"all" | Sector>("all")
  const groupRef = useRef<HTMLDivElement | null>(null)

  const basePlanned = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return planned.filter((u) => {
      if (topicFilter !== "all" && getUseCaseTopic(u) !== topicFilter) return false
      if (visionFilter !== "all" && getUseCaseVisionMode(u) !== visionFilter) return false
      if (q) {
        const loc = localizeUseCase(u, lang)
        const hay = `${loc.title} ${loc.tagline} ${loc.industry}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [planned, topicFilter, visionFilter, searchQuery, lang])

  const filtered = useMemo(
    () => (sector === "all" ? basePlanned : basePlanned.filter((u) => u.sector === sector)),
    [basePlanned, sector]
  )

  if (planned.length === 0) return null

  const labelForFilter = (id: "all" | Sector, fallback: string) => {
    if (!vi) return fallback
    if (id === "all") return vi.plannedFilterAll
    if (id === "fixed") return vi.plannedFilterFixed
    if (id === "phone") return vi.plannedFilterPhone
    return vi.plannedFilterMobility
  }

  return (
    <section
      aria-labelledby="planned-blueprints-heading"
      className="mt-16 border-t border-border/80 pt-12"
    >
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            <Clock3 aria-hidden="true" className="size-3" />
            <span>
              {basePlanned.length} · {vi ? vi.plannedBadge : "Awaiting footage / video"}
            </span>
          </div>
          <h2
            id="planned-blueprints-heading"
            className="text-balance text-[24px] font-medium leading-[1.15] tracking-[-0.025em] text-foreground md:text-[28px]"
          >
            {vi ? vi.plannedHeading : "Planned blueprints ready for footage"}
          </h2>
          <p className="mt-1.5 text-pretty text-[14px] leading-relaxed text-muted-foreground">
            {vi
              ? vi.plannedIntro
              : "Every scenario below already defines its real-time AI decisions, wire flow, and SightUI primitives — drop a demo video or still into public/demo/ to promote it live."}
          </p>
        </div>

        <div
          ref={groupRef}
          role="group"
          aria-label={vi ? vi.plannedFilterAria : "Filter planned blueprints by camera sector"}
          className="sight-seg flex flex-wrap gap-1.5"
        >
          <SegIndicator containerRef={groupRef} activeKey={sector} />
          {PLANNED_FILTERS.map((f) => {
            const count =
              f.id === "all"
                ? basePlanned.length
                : basePlanned.filter((u) => u.sector === f.id).length
            const selected = sector === f.id
            return (
              <button
                key={f.id}
                type="button"
                data-seg-item=""
                aria-pressed={selected}
                onClick={() => {
                  playSound("tick")
                  setSector(f.id)
                }}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors duration-[250ms] active:scale-[0.97] ${
                  selected
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.icon && <CameraKindIcon kind={f.icon} className="size-3.5" />}
                <span>{labelForFilter(f.id, f.labelEn)}</span>
                <span className="font-mono text-[10px] tabular-nums">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((rawUc) => {
          const uc = localizeUseCase(rawUc, lang)
          const camLabel = lang === "vi" ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]
          const topicMeta = getTopicMeta(getUseCaseTopic(rawUc))
          const visionMeta = getVisionModeMeta(getUseCaseVisionMode(rawUc))
          return (
            <article
              key={uc.slug}
              data-planned-use-case={uc.slug}
              className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/75 p-4 transition-colors hover:border-foreground/20"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <CameraKindIcon kind={uc.camera} className="size-3.5 text-muted-foreground" />
                  {rawUc.sector === "phone" ? `${camLabel} · 375×812` : camLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: visionMeta.accent }}
                  />
                  {lang === "vi" ? visionMeta.shortVi : visionMeta.shortEn}
                </span>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <IndustryIcon domain={rawUc.industry} className="size-3" />
                  {lang === "vi" ? topicMeta.shortVi : topicMeta.shortEn}
                </span>
                <h3 className="mt-1 text-[15px] font-medium leading-snug tracking-[-0.015em] text-foreground">
                  {uc.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                  {uc.tagline}
                </p>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-border bg-background/80 p-2.5 text-[12px] leading-snug text-foreground">
                <Sparkles
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-[var(--sight-active)]"
                />
                <span className="line-clamp-3">{uc.withAi}</span>
              </div>

              <div className="mt-auto flex flex-col gap-2 border-t border-border/60 pt-2.5">
                <span className="sr-only">
                  {vi ? vi.plannedComponentsLabel : "Built with components:"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uc.components.map((slug) => {
                    const comp = getComponentBySlug(slug)
                    const localized = comp ? localizeComponent(comp, lang) : null
                    return (
                      <Link
                        key={slug}
                        href={`/components/${slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <ComponentDomainIcon slug={slug} className="size-3" />
                        <span>{localized ? localized.title : slug}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function UseCasesIndexView({
  published,
  total,
}: {
  published: UseCase[]
  total: number
}) {
  const lang = useLang()
  const isVi = lang === "vi"
  const vi = isVi ? SITE_VI.useCases : null
  const [sectorFilter, setSectorFilter] = useState<"all" | Sector>("all")
  const [topicFilter, setTopicFilter] = useState<"all" | TopicId>("all")
  const [visionFilter, setVisionFilter] = useState<"all" | VisionModeId>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const planned = useMemo(() => {
    const live = new Set(published.map((u) => u.slug))
    return useCases.filter((u) => !live.has(u.slug))
  }, [published])

  const filteredLive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return published.filter((u) => {
      if (sectorFilter !== "all" && u.sector !== sectorFilter) return false
      if (topicFilter !== "all" && getUseCaseTopic(u) !== topicFilter) return false
      if (visionFilter !== "all" && getUseCaseVisionMode(u) !== visionFilter) return false
      if (q) {
        const loc = localizeUseCase(u, lang)
        const hay = `${loc.title} ${loc.tagline} ${loc.industry} ${loc.withAi}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [published, sectorFilter, topicFilter, visionFilter, searchQuery, lang])

  const groupedByTopic = useMemo(
    () =>
      TOPICS.map((topic) => ({
        topic,
        items: filteredLive.filter((u) => getUseCaseTopic(u) === topic.id),
      })).filter((g) => g.items.length > 0),
    [filteredLive]
  )

  const hasActiveFilter =
    sectorFilter !== "all" ||
    topicFilter !== "all" ||
    visionFilter !== "all" ||
    searchQuery.trim().length > 0

  const resetAll = () => {
    playSound("tick")
    setSectorFilter("all")
    setTopicFilter("all")
    setVisionFilter("all")
    setSearchQuery("")
  }

  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      {/* Top 100%-width airy title + search row (1mockup.space style) */}
      <div className="flex flex-col gap-5 border-b border-border/70 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-ok)]" />
            <span>
              {vi
                ? `${published.length} ${vi.badgeLiveSuffix} ${total} ${vi.badgeTotalSuffix}`
                : `${published.length} blueprints live · ${total} planned`}
            </span>
          </div>
          <h1 className="text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.035em] text-foreground md:text-[46px]">
            {vi ? vi.heading : "What camera AI looks like when it's actually useful"}
            <sup className="ml-2 font-mono text-[15px] font-medium text-muted-foreground">
              {total}
            </sup>
          </h1>
          <p className="mt-2.5 text-pretty text-[15px] text-muted-foreground">
            {vi
              ? vi.intro
              : "A plain camera shows you a picture. Camera AI should tell you what needs attention and what to do next. Grouped by real-world topic and adaptive vision UI mode."}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:items-end">
          <div className="relative w-full sm:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={isVi ? "Tìm tình huống camera AI" : "Search camera AI blueprints"}
              placeholder={isVi ? "Tìm tình huống, chủ đề..." : "Search blueprints, topics..."}
              className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          </div>
          <p className="text-[12px] text-muted-foreground">
            {vi
              ? vi.disclaimer
              : "Reference blueprints with staged footage — not customer deployments."}
          </p>
        </div>
      </div>

      {/* Two-zone full-width workspace: Left Filter Sidebar + Right Topic Gallery */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[264px_minmax(0,1fr)]">
        <aside
          aria-label={isVi ? "Bộ lọc tình huống" : "Blueprint filters"}
          className="flex flex-col gap-6 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:border-r lg:border-border/70 lg:pr-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold tracking-[-0.01em] text-foreground">
              {isVi ? "Bộ lọc" : "Filters"}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAll}
                className="text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {isVi ? "Đặt lại" : "Reset"}
              </button>
            )}
          </div>

          {/* 1. Topic (Chủ đề) filter pills */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[12.5px] font-medium text-muted-foreground">
              {isVi ? "Chủ đề ứng dụng" : "Topic"}
            </span>
            <div
              role="group"
              aria-label={isVi ? "Lọc tình huống theo chủ đề" : "Filter blueprints by topic"}
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={topicFilter === "all"}
                onClick={() => {
                  playSound("tick")
                  setTopicFilter("all")
                }}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                  topicFilter === "all"
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-foreground/35"
                }`}
              >
                <span>{isVi ? "Mọi chủ đề" : "All topics"}</span>
                <span className="font-mono text-[11px] tabular-nums">{published.length}</span>
              </button>
              {TOPICS.map((t) => {
                const count = published.filter((u) => getUseCaseTopic(u) === t.id).length
                const active = topicFilter === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playSound("tick")
                      setTopicFilter(t.id)
                    }}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                      active
                        ? "border-transparent bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-foreground/35"
                    }`}
                  >
                    <span>{isVi ? t.shortVi : t.shortEn}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? "text-primary-foreground" : "text-muted-foreground"}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 2. Camera device filter pills (preserves exact Playwright button names) */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[12.5px] font-medium text-muted-foreground">
              {isVi ? "Thiết bị Camera" : "Camera device"}
            </span>
            <div
              role="group"
              aria-label={vi ? vi.filterAria : "Filter use cases by camera type"}
              className="flex flex-wrap gap-1.5"
            >
              {LIVE_SECTOR_FILTERS.map((f) => {
                const count =
                  f.id === "all"
                    ? published.length
                    : published.filter((u) => u.sector === f.id).length
                const active = sectorFilter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playSound("tick")
                      setSectorFilter(f.id)
                    }}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                      active
                        ? "border-transparent bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-foreground/35"
                    }`}
                  >
                    {f.icon && <CameraKindIcon kind={f.icon} className="size-3.5" />}
                    <span>{isVi ? f.labelVi : f.labelEn}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? "text-primary-foreground" : "text-muted-foreground"}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3. Adaptive AI Vision UI Layer filter pills */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[12.5px] font-medium text-muted-foreground">
              {isVi ? "Kiểu UI thị giác AI" : "Adaptive vision UI"}
            </span>
            <div
              role="group"
              aria-label={isVi ? "Lọc theo lớp thị giác AI" : "Filter by adaptive vision layer"}
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={visionFilter === "all"}
                onClick={() => {
                  playSound("tick")
                  setVisionFilter("all")
                }}
                className={`inline-flex h-8 items-center rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                  visionFilter === "all"
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-foreground/35"
                }`}
              >
                {isVi ? "Mọi lớp UI" : "All layers"}
              </button>
              {VISION_MODES.map((m) => {
                const count = published.filter((u) => getUseCaseVisionMode(u) === m.id).length
                const active = visionFilter === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playSound("tick")
                      setVisionFilter(m.id)
                    }}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                      active
                        ? "border-transparent bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-foreground/35"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: m.accent }}
                    />
                    <span>{isVi ? m.shortVi : m.shortEn}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${active ? "text-primary-foreground" : "text-muted-foreground"}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <section aria-labelledby="live-blueprints-heading" className="flex flex-col gap-12">
            <h2 id="live-blueprints-heading" className="sr-only">
              {vi ? vi.liveHeading : "Interactive live blueprints"}
            </h2>

            {groupedByTopic.map(({ topic, items }) => (
              <div key={topic.id} data-topic-group={topic.id} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1 border-b border-border/70 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-[20px] font-medium tracking-[-0.02em] text-foreground">
                      {isVi ? topic.labelVi : topic.labelEn}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {items.length}
                    </span>
                  </div>
                  <p className="text-[13px] text-muted-foreground">
                    {isVi ? topic.descriptionVi : topic.descriptionEn}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {items.map((u) => (
                    <UseCaseCard key={u.slug} useCase={u} />
                  ))}
                </div>
              </div>
            ))}
          </section>

          <PlannedBlueprintDirectory
            planned={planned}
            topicFilter={topicFilter}
            visionFilter={visionFilter}
            searchQuery={searchQuery}
          />
        </div>
      </div>
    </div>
  )
}

export function UseCaseDetailView({
  rawUc,
  rawPrev,
  rawNext,
  prompt,
}: {
  rawUc: UseCase
  rawPrev: UseCase
  rawNext: UseCase
  prompt: string
}) {
  const lang = useLang()
  const isVi = lang === "vi"
  const vi = isVi ? SITE_VI.useCases : null
  const uc = localizeUseCase(rawUc, lang)
  const prev = localizeUseCase(rawPrev, lang)
  const next = localizeUseCase(rawNext, lang)
  const cameraLabel = isVi ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]
  const topicMeta = getTopicMeta(getUseCaseTopic(rawUc))
  const visionMeta = getVisionModeMeta(getUseCaseVisionMode(rawUc))

  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      <Link
        href="/use-cases"
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        {vi ? vi.backToAll : "All use cases"}
      </Link>

      <header className="mt-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <CameraKindIcon kind={uc.camera} className="size-3 text-foreground" />
            {cameraLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <IndustryIcon domain={rawUc.industry} className="size-3 text-foreground" />
            {isVi ? topicMeta.labelVi : topicMeta.labelEn}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full"
              style={{ backgroundColor: visionMeta.accent }}
            />
            {isVi ? visionMeta.labelVi : visionMeta.labelEn}
          </span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-4xl">
            <h1 className="text-balance text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[44px]">
              {uc.title}
            </h1>
            <p className="mt-2 text-pretty text-[15px] text-muted-foreground">{uc.tagline}</p>
          </div>
          <CopyButton
            text={prompt}
            label={isVi ? SITE_VI.copy.copyBuildPrompt : "Copy build prompt"}
            variant="primary"
          />
        </div>
        <p className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">{vi ? vi.deviceLabel : "Device:"}</span> {uc.device}
        </p>
      </header>

      <div className="mt-6">
        <UseCaseSceneView useCase={rawUc} />
      </div>

      <section
        aria-label={vi ? vi.compareAria : "Plain camera compared with SightUI and AI"}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-border p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <X aria-hidden="true" className="size-3.5" /> {vi ? vi.plainCamera : "Plain camera"}
          </span>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{uc.withoutAi}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-[var(--sight-active)]/40 bg-card p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--sight-active)]">
            <Sparkles aria-hidden="true" className="size-3.5" /> {vi ? vi.withAi : "With SightUI + AI"}
          </span>
          <p className="text-[15px] leading-relaxed text-foreground">{uc.withAi}</p>
        </div>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">{vi ? vi.theProblem : "The problem"}</h2>
          <p className="text-[14px] leading-relaxed text-muted-foreground">{uc.problem}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">{vi ? vi.whatTeamGets : "What the team gets"}</h2>
          <ul className="flex flex-col gap-1.5">
            {uc.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2 text-[14px] text-muted-foreground">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--sight-ok)]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 border-t border-border/60 pt-2 text-[13px] text-foreground">
            <span className="font-medium">{vi ? vi.whyItMatters : "Why it matters:"}</span> {uc.value}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">{vi ? vi.howItWorks : "How it works"}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uc.workflow.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Camera
            return (
              <li key={step.title} className="sight-surface relative flex flex-col gap-2 rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="text-[14px] font-medium text-foreground">{step.title}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{step.detail}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {vi ? vi.builtWith : "Built with these components"}
          </h2>
          <span className="font-mono text-[12px] text-muted-foreground">
            {vi ? vi.backendLabel : "Backend:"} {uc.backend}
          </span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uc.components.map((slugName) => {
            const rawDoc = getComponentBySlug(slugName)
            if (!rawDoc) return null
            const doc = localizeComponent(rawDoc, lang)
            return (
              <Link
                key={slugName}
                href={`/components/${slugName}`}
                className="sight-surface group flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
              >
                <span className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground">
                  <ComponentDomainIcon slug={slugName} className="size-4 text-muted-foreground group-hover:text-foreground" />
                  {doc.title}
                </span>
                <span className="line-clamp-2 text-[12px] text-muted-foreground">{doc.summary}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <nav aria-label="More use cases" className="mt-12 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-2">
        <Link
          href={`/use-cases/${prev.slug}`}
          className="group flex flex-col gap-1 rounded-2xl border border-border p-4 transition-colors hover:border-foreground/25"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <ArrowLeft aria-hidden="true" className="size-3.5" /> {vi ? vi.prev : "Previous"}
          </span>
          <span className="text-[14px] font-medium text-foreground">{prev.title}</span>
        </Link>
        <Link
          href={`/use-cases/${next.slug}`}
          className="group flex flex-col items-end gap-1 rounded-2xl border border-border p-4 text-right transition-colors hover:border-foreground/25"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            {vi ? vi.next : "Next"} <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="text-[14px] font-medium text-foreground">{next.title}</span>
        </Link>
      </nav>
    </div>
  )
}
