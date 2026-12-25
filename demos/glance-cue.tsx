"use client"

import { useState } from "react"
import { GlanceCue, type Cue, type CueDirection, type CueLevel } from "@/registry/sightui/ui/glance-cue"
import type { Control, DemoValues } from "@/demos/types"

const TEXT_BY_LEVEL: Record<string, string> = {
  urgent: "Blind spot vehicle",
  caution: "Slow down ahead",
  info: "Exit 200 m",
  "glasses-translate": "No entry",
}

export const controls: Control[] = [
  { name: "preset", label: "Cue preset", type: "select", options: ["urgent", "caution", "info", "glasses-translate"], default: "urgent" },
  { name: "direction", label: "Direction", type: "select", options: ["right", "left", "ahead", "behind"], default: "right" },
]

export function Demo({ values }: { values: DemoValues }) {
  const [nonce, setNonce] = useState(0)
  const preset = String(values.preset ?? "urgent")
  const level: CueLevel =
    preset === "urgent" ? "urgent" : preset === "caution" ? "caution" : "info"

  const cues: Cue[] = [
    {
      id: `${preset}-${nonce}`,
      text: TEXT_BY_LEVEL[preset] ?? "Exit ahead",
      level,
      direction: values.direction as CueDirection,
    },
  ]

  return (
    <div className="flex flex-col items-center gap-4 rounded-[12px] border border-border bg-black p-8">
      <GlanceCue cues={cues} />
      <button
        type="button"
        onClick={() => setNonce((n) => n + 1)}
        className="inline-flex h-8 items-center rounded-full border border-white/20 px-3 text-xs text-[#EDEDED] hover:bg-white/10"
      >
        Replay cue
      </button>
    </div>
  )
}
