"use client"

import { DetectedObjectIcon, isDetectedAnomaly } from "@/components/site/object-icon"
import { SITE_VI, WIDGET_LABELS_VI } from "@/content/i18n/site-vi"
import type { UseCase } from "@/content/use-cases"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import { StepChecklist, type ChecklistStep } from "@/registry/sightui/ui/step-checklist"

/**
 * The outcome panels a person reads next to the camera picture. The home hero and the
 * use-case detail render the same ones, so a scene never looks different in two places.
 */

type SceneOf<T extends UseCase["scene"]["type"]> = Extract<UseCase["scene"], { type: T }>

export function CaptureChecklist({
  items,
  className,
}: {
  items: SceneOf<"capture">["checklist"]
  className?: string
}) {
  const isVi = useLang() === "vi"
  const next = items.findIndex((item) => !item.done && !isDetectedAnomaly(item.label))
  return (
    <div data-capture-checklist="" className={className}>
      <StepChecklist
        title={isVi ? SITE_VI.useCases.guidedChecklist : "Guided checklist"}
        steps={items.map((item, i): ChecklistStep => ({
          id: item.label,
          label: item.label,
          icon: <DetectedObjectIcon text={item.label} className="size-4" />,
          state: item.done ? "done" : isDetectedAnomaly(item.label) ? "problem" : i === next ? "current" : "todo",
        }))}
        labels={isVi ? CHECK_WORDS_VI : undefined}
      />
    </div>
  )
}

const CHECK_WORDS_VI = { todo: "Chưa làm", current: "Đang làm", done: "Xong", problem: "Cần xem lại" }

export function GlanceReason({ reason, flat = false }: { reason: string; flat?: boolean }) {
  const vi = useLang() === "vi" ? SITE_VI.useCases : null
  return (
    <div className={cn("flex flex-col gap-2", !flat && "rounded-xl border border-border bg-card p-4")}>
      <span className="text-[12.5px] font-semibold text-foreground">
        {vi ? vi.whyThisCue : "Why this cue"}
      </span>
      <p className="text-[13.5px] leading-relaxed text-foreground">{reason}</p>
      <ul className="flex flex-col gap-1 border-t border-border/70 pt-2 text-[12.5px] text-muted-foreground">
        {vi ? (
          vi.glanceBullets.map((line) => <li key={line}>{line}</li>)
        ) : (
          <>
            <li>• One cue at a time, five words or fewer</li>
            <li>• Direction shown by arrow and text</li>
            <li>• Clears automatically when the risk is gone</li>
          </>
        )}
      </ul>
    </div>
  )
}

export function MachinePanel({
  scene,
  mode,
  onModeChange,
}: {
  scene: SceneOf<"machine">
  mode: MachineMode
  onModeChange: (mode: MachineMode) => void
}) {
  const isVi = useLang() === "vi"
  const doing =
    mode === "stopped"
      ? isVi
        ? SITE_VI.hero.robotDoing.stopped
        : "Halted by operator"
      : mode === "auto"
        ? isVi
          ? "Đang đi theo đường vòng đã duyệt"
          : "Following approved detour"
        : scene.doing

  return (
    <div className="flex flex-col gap-2">
      <MachineStatus
        name={scene.name}
        mode={mode}
        doing={doing}
        next={scene.next}
        battery={scene.battery}
        latencyMs={scene.latencyMs}
        request={mode === "awaiting" ? scene.request : undefined}
        labels={isVi ? WIDGET_LABELS_VI.machineStatus : undefined}
        onApprove={() => {
          onModeChange("auto")
        }}
        onDeny={() => {
          onModeChange("manual")
        }}
        onStop={() => {
          onModeChange("stopped")
        }}
      />
      {mode !== scene.mode && (
        <button
          type="button"
          onClick={() => {
            onModeChange(scene.mode)
          }}
          className="w-fit rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
        >
          {isVi ? SITE_VI.useCases.resetScenario : "Reset scenario"}
        </button>
      )}
    </div>
  )
}
