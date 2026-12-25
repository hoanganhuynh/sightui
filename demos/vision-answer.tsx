"use client"

import { useState } from "react"
import type { VisionAnswerData } from "@/registry/sightui/lib/sightui"
import { VisionAnswer, type VisionAnswerState } from "@/registry/sightui/ui/vision-answer"
import type { Control, DemoValues } from "@/demos/types"

const SCENARIOS: Record<string, { state: VisionAnswerState; data?: VisionAnswerData }> = {
  answered: {
    state: "answered",
    data: {
      question: "When did the white truck leave the lot?",
      answer: "The white delivery truck exited the north gate at 1:23.",
      certainty: "sure",
      evidence: [{ time: 83, cameraId: "lot-north" }],
    },
  },
  unsure: {
    state: "answered",
    data: {
      question: "Is the drain valve fully closed?",
      answer: "The handle appears angled near closed, but lighting obscures the lock pin.",
      certainty: "unsure",
      evidence: [{ time: 42, cameraId: "repair-cam" }],
    },
  },
  "no-evidence": {
    state: "answered",
    data: {
      question: "Did anyone enter bay 4?",
      answer: "No entries were observed during the inspected window.",
      certainty: "sure",
      evidence: [],
    },
  },
  looking: { state: "looking" },
  idle: { state: "idle" },
  error: { state: "error" },
}

export const controls: Control[] = [
  { name: "scenario", label: "State", type: "select", options: ["answered", "unsure", "no-evidence", "looking", "idle", "error"], default: "answered" },
]

export function Demo({ values }: { values: DemoValues }) {
  const [jumpedTo, setJumpedTo] = useState<string | null>(null)
  const [asked, setAsked] = useState<string | null>(null)
  const key = String(values.scenario ?? "answered")
  const config = SCENARIOS[key] ?? SCENARIOS.answered

  return (
    <div className="flex flex-col gap-2">
      <VisionAnswer
        state={config.state}
        data={config.data}
        suggestions={["When did the white truck leave?", "Any PPE violations?"]}
        onAsk={(q) => setAsked(q)}
        onEvidence={(ev) => setJumpedTo(`Seeked to ${ev.time}s (${ev.cameraId ?? "main"})`)}
        onRetry={() => setAsked("Retried query")}
      />
      {(jumpedTo || asked) && (
        <p className="text-xs text-muted-foreground tabular-nums">
          {jumpedTo ?? `Submitted: "${asked}"`}
        </p>
      )}
    </div>
  )
}
