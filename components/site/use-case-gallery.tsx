/* eslint-disable @next/next/no-img-element */
"use client"

import { useMemo, useRef, useState, ViewTransition } from "react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { CAMERA_LABELS, SECTOR_LABELS, type Sector, type UseCase } from "@/content/use-cases"
import { CAMERA_LABELS_VI, SECTOR_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { CameraKindIcon, IndustryIcon } from "@/components/site/sight-icons"
import { MagneticLink, SegIndicator } from "@/components/site/motion"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const FILTERS: { id: "all" | Sector; label: string; labelVi: string; icon?: string }[] = [
  { id: "all", label: "All", labelVi: SITE_VI.useCases.filterAll },
  { id: "fixed", label: SECTOR_LABELS.fixed, labelVi: SECTOR_LABELS_VI.fixed, icon: "cctv" },
  { id: "phone", label: SECTOR_LABELS.phone, labelVi: SECTOR_LABELS_VI.phone, icon: "phone" },
  { id: "mobility", label: SECTOR_LABELS.mobility, labelVi: SECTOR_LABELS_VI.mobility, icon: "vehicle" },
]

export function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const lang = useLang()
  const uc = localizeUseCase(useCase, lang)
  const cameraLabel = lang === "vi" ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]

  return (
    <MagneticLink
      href={`/use-cases/${uc.slug}`}
      data-use-case={uc.slug}
      className="sight-surface sight-reveal-scale group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <ViewTransition name={`uc-media-${uc.slug}`} share="morph" default="none">
          <img
            src={uc.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </ViewTransition>
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 text-[11px] font-medium text-zinc-100">
          <CameraKindIcon kind={uc.camera} className="size-3" />
          {uc.sector === "phone" ? `${cameraLabel} · 375×812` : cameraLabel}
        </span>
        {uc.video && (
          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#09090b]/85 px-2 py-1 font-mono text-[10px] font-medium text-[#4ADE80] ring-1 ring-white/10">
            <Play aria-hidden="true" className="size-2.5 fill-current" />
            {lang === "vi" ? "Video live" : "Live video"}
          </span>
        )}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-start gap-1.5 rounded-lg bg-[#09090b]/90 px-2.5 py-1.5 text-[11px] leading-snug text-zinc-100 ring-1 ring-white/10">
          <Sparkles aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-[#60A5FA]" />
          <span className="line-clamp-2">{uc.withAi}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <IndustryIcon domain={useCase.industry} className="size-3" />
          {uc.industry}
        </span>
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">{uc.title}</h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{uc.tagline}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-[11px] text-muted-foreground">
          <span>
            {uc.components.length} {lang === "vi" ? SITE_VI.useCases.componentsCount : "components"}
          </span>
          <span className="sight-counter-lean inline-flex items-center gap-1 font-medium text-foreground">
            {lang === "vi" ? SITE_VI.useCases.seeBlueprint : "See blueprint"}{" "}
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
        </div>
      </div>
    </MagneticLink>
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
  const [filter, setFilter] = useState<"all" | Sector>("all")
  const filterRef = useRef<HTMLDivElement | null>(null)
  const available = FILTERS.filter(
    (f) => f.id === "all" || useCases.some((u) => u.sector === f.id)
  )
  const shown = useMemo(() => {
    const list = filter === "all" ? useCases : useCases.filter((u) => u.sector === filter)
    return limit ? list.slice(0, limit) : list
  }, [filter, useCases, limit])

  return (
    <div className="flex flex-col gap-5">
      {showFilters && (
        <div
          ref={filterRef}
          role="group"
          aria-label={lang === "vi" ? SITE_VI.useCases.filterAria : "Filter use cases by camera type"}
          className="sight-seg flex flex-wrap gap-1.5"
        >
          <SegIndicator containerRef={filterRef} activeKey={filter} />
          {available.map((f) => {
            const count = f.id === "all" ? useCases.length : useCases.filter((u) => u.sector === f.id).length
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
                <span>{lang === "vi" ? f.labelVi : f.label}</span>
                <span className="font-mono text-[10px] tabular-nums opacity-80">{count}</span>
              </button>
            )
          })}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((u) => (
          <UseCaseCard key={u.slug} useCase={u} />
        ))}
      </div>
    </div>
  )
}
