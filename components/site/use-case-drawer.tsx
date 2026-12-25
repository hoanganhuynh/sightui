"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  BrainCircuit,
  Camera,
  CheckCircle2,
  Clock3,
  ScanEye,
  X,
} from "lucide-react"
import { CAMERA_LABELS, type UseCase } from "@/content/use-cases"
import { getComponentBySlug } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { CAMERA_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { CopyButton } from "@/components/site/copy-button"
import { SightCompareCards } from "@/components/site/sight-compare-cards"
import { CameraKindIcon, ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"
import { UseCaseSceneView } from "@/components/site/use-case-scene"
import {
  getTopicMeta,
  getUiPatternMeta,
  getUseCaseTopic,
  getUseCaseUiPattern,
} from "@/lib/use-case-taxonomy"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const STEP_ICONS = [Camera, ScanEye, BrainCircuit, BellRing]

export function buildUseCasePrompt(uc: Pick<UseCase, "title" | "components">): string {
  return `Build a "${uc.title}" screen with SightUI.
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add ${uc.components.map((c) => `@sightui/${c}`).join(" ")}
Read https://sightui.dev/llms.txt before writing code. Do not guess props.`
}

export type UseCaseRightPanelProps = {
  useCase: UseCase | null
  items: UseCase[]
  isLive?: boolean
  onSelect: (uc: UseCase) => void
  onClose: () => void
}

/**
 * 50%-width right slide-over inspector drawer (native top-layer <dialog>).
 * Opens immediately when clicking any use case card so operators and developers
 * can inspect live Camera AI output UI side-by-side with the directory.
 */
export function UseCaseRightPanel({
  useCase,
  items,
  isLive = true,
  onSelect,
  onClose,
}: UseCaseRightPanelProps) {
  const lang = useLang()
  const isVi = lang === "vi"
  const vi = isVi ? SITE_VI.useCases : null
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const scrollBodyRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (useCase) {
      if (!dialog.open) {
        dialog.showModal()
      }
      scrollBodyRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    } else if (dialog.open) {
      dialog.close()
    }
  }, [useCase])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => onClose()
    dialog.addEventListener("close", handleClose)
    return () => dialog.removeEventListener("close", handleClose)
  }, [onClose])

  if (!useCase) {
    return (
      <dialog
        ref={dialogRef}
        data-right-panel="50%"
        aria-label={isVi ? "Chi tiết tình huống" : "Use case inspector"}
        className="sight-right-drawer"
      />
    )
  }

  const uc = localizeUseCase(useCase, lang)
  const cameraLabel = isVi ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]
  const topicMeta = getTopicMeta(getUseCaseTopic(useCase))
  const patternMeta = getUiPatternMeta(getUseCaseUiPattern(useCase))
  const prompt = buildUseCasePrompt(useCase)

  const currentIdx = items.findIndex((u) => u.slug === useCase.slug)
  const prevItem =
    items.length > 1 && currentIdx >= 0
      ? items[(currentIdx - 1 + items.length) % items.length]
      : null
  const nextItem =
    items.length > 1 && currentIdx >= 0
      ? items[(currentIdx + 1) % items.length]
      : null

  return (
    <dialog
      ref={dialogRef}
      data-right-panel="50%"
      data-active-slug={useCase.slug}
      aria-label={uc.title}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          playSound("toggle")
          dialogRef.current?.close()
        }
      }}
      className="sight-right-drawer"
    >
      <div className="flex h-full w-full flex-col border-l border-border bg-background text-foreground shadow-2xl">
        {/* Sticky 50% Inspector Header */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-background/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground">
              <CameraKindIcon kind={uc.camera} className="size-3 text-muted-foreground" />
              <span className="truncate">
                {useCase.sector === "phone" ? `${cameraLabel} · 375×812` : cameraLabel}
              </span>
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full"
                style={{ backgroundColor: patternMeta.accent }}
              />
              {isVi ? patternMeta.shortVi : patternMeta.shortEn}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {prevItem && nextItem && (
              <div className="inline-flex items-center rounded-full border border-border bg-card p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    playSound("tick")
                    onSelect(prevItem)
                  }}
                  aria-label={isVi ? "Tình huống trước" : "Previous blueprint"}
                  className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ArrowLeft aria-hidden="true" className="size-3.5" />
                </button>
                <span className="px-1.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {currentIdx + 1}/{items.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSound("tick")
                    onSelect(nextItem)
                  }}
                  aria-label={isVi ? "Tình huống tiếp theo" : "Next blueprint"}
                  className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            )}

            {isLive && (
              <Link
                href={`/use-cases/${useCase.slug}`}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <span className="hidden sm:inline">{isVi ? "Mở trang" : "Full page"}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            )}

            <CopyButton
              text={prompt}
              label={isVi ? "Chép prompt" : "Copy prompt"}
              variant="primary"
            />

            <button
              type="button"
              onClick={() => {
                playSound("toggle")
                dialogRef.current?.close()
              }}
              aria-label={isVi ? "Đóng bảng chi tiết" : "Close panel"}
              className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Inspector Content — hidden scrollbar per clean drawer UX */}
        <div
          ref={scrollBodyRef}
          className="sight-no-scrollbar flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6"
        >
          {/* Blueprint Title & Hardware Metadata */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <IndustryIcon domain={useCase.industry} className="size-3.5 text-muted-foreground" />
                {isVi ? topicMeta.labelVi : topicMeta.labelEn}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px]">{uc.backend}</span>
            </div>

            <h2 className="text-balance text-[24px] font-semibold leading-[1.14] tracking-[-0.028em] text-foreground sm:text-[28px]">
              {uc.title}
            </h2>
            <p className="text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
              {uc.tagline}
            </p>
            <p className="text-[12.5px] text-muted-foreground">
              <span className="font-medium text-foreground">
                {vi ? vi.deviceLabel : "Device:"}
              </span>{" "}
              {uc.device}
            </p>
          </div>

          {/* Interactive Live Camera Stage (or Planned Blueprint Spec if awaiting video) */}
          {isLive ? (
            <UseCaseSceneView key={useCase.slug} useCase={useCase} />
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                <Clock3 aria-hidden="true" className="size-3" />
                <span>{vi ? vi.plannedBadge : "Awaiting footage / video"}</span>
              </div>
              <p className="mt-3 text-[14px] font-medium text-foreground">{uc.withAi}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {isVi
                  ? "Kịch bản UI, danh sách component SightUI và luồng quyết định sau thuật toán đã thiết kế sẵn — chỉ cần gắn luồng video camera."
                  : "Post-algorithm UI states, SightUI primitives, and operator actions are pre-wired and ready for footage."}
              </p>
            </div>
          )}

          {/* Plain Camera vs SightUI + AI Comparison (skip duplicate when phone scene already shows it) */}
          {(!isLive || useCase.sector !== "phone") && (
            <SightCompareCards withoutAi={uc.withoutAi} withAi={uc.withAi} compact />
          )}

          {/* SightUI Components Used */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold tracking-[-0.015em] text-foreground">
                {vi ? vi.builtWith : "Built with SightUI components"}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                {uc.components.length} {vi ? vi.componentsCount : "components"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {uc.components.map((slugName) => {
                const rawDoc = getComponentBySlug(slugName)
                if (!rawDoc) return null
                const doc = localizeComponent(rawDoc, lang)
                return (
                  <Link
                    key={slugName}
                    href={`/components/${slugName}`}
                    className="group flex items-start justify-between gap-2 rounded-xl border border-border bg-card p-3 transition-colors hover:border-foreground/30"
                  >
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                        <ComponentDomainIcon
                          slug={slugName}
                          className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground"
                        />
                        <span className="truncate">{doc.title}</span>
                      </span>
                      <p className="mt-0.5 line-clamp-2 text-[12px] text-muted-foreground">
                        {doc.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* 4-Step Signal-to-UI Flow */}
          <div className="space-y-2.5">
            <h3 className="text-[14px] font-semibold tracking-[-0.015em] text-foreground">
              {vi ? vi.howItWorks : "How it works"}
            </h3>
            <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {uc.workflow.map((step, i) => {
                const Icon = STEP_ICONS[i] ?? Camera
                return (
                  <li
                    key={step.title}
                    className="flex flex-col gap-1.5 rounded-xl border border-border bg-card p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                        <Icon aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                    </div>
                    <span className="text-[13px] font-medium text-foreground">{step.title}</span>
                    <span className="text-[12px] leading-relaxed text-muted-foreground">
                      {step.detail}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Problem & Measurable Team Outcomes */}
          <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-5 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-[13.5px] font-semibold text-foreground">
                {vi ? vi.theProblem : "The problem"}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                {uc.problem}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-[13.5px] font-semibold text-foreground">
                {vi ? vi.whatTeamGets : "What the team gets"}
              </h3>
              <ul className="mt-1.5 flex flex-col gap-1.5">
                {uc.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-[12.5px] text-muted-foreground">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-[var(--sight-ok)]"
                    />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
