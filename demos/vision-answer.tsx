/* eslint-disable @next/next/no-img-element */
"use client"

import { useState } from "react"
import type { VisionAnswerData } from "@/registry/sightui/lib/sightui"
import { VisionAnswer, type VisionAnswerState } from "@/registry/sightui/ui/vision-answer"
import type { Control, DemoValues } from "@/demos/types"

const SCENARIOS: Record<
  string,
  { state: VisionAnswerState; data?: VisionAnswerData; frameSrc: string; label: string }
> = {
  answered: {
    state: "answered",
    frameSrc: "/demo/cam-gate.webp",
    label: "lot-north · 1:23",
    data: {
      question: "When did the white truck leave the lot?",
      answer: "The white delivery truck exited the north gate at 1:23.",
      certainty: "sure",
      evidence: [{ time: 83, cameraId: "lot-north" }],
    },
  },
  unsure: {
    state: "answered",
    frameSrc: "/demo/repair-appliance.webp",
    label: "repair-cam · 0:42",
    data: {
      question: "Is the drain valve fully closed?",
      answer: "The handle appears angled near closed, but lighting obscures the lock pin.",
      certainty: "unsure",
      evidence: [{ time: 42, cameraId: "repair-cam" }],
    },
  },
  "no-evidence": {
    state: "answered",
    frameSrc: "/demo/construction-traffic.webp",
    label: "bay-4 · overview",
    data: {
      question: "Did anyone enter bay 4?",
      answer: "No entries were observed during the inspected window.",
      certainty: "sure",
      evidence: [],
    },
  },
  looking: { state: "looking", frameSrc: "/demo/hero-intersection.webp", label: "Scanning footage" },
  idle: { state: "idle", frameSrc: "/demo/hero-intersection.webp", label: "Ready" },
  error: { state: "error", frameSrc: "/demo/hero-intersection.webp", label: "Stream interrupted" },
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
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <img
          src={config.frameSrc}
          alt="Referenced camera evidence frame"
          className="h-full w-full object-cover opacity-85"
        />
        <div className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#09090b]/85 px-2.5 py-0.5 font-mono text-[10px] text-zinc-100 backdrop-blur-sm">
          {jumpedTo ?? config.label}
        </div>
      </div>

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
