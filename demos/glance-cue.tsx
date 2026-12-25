/* eslint-disable @next/next/no-img-element */
"use client"

import { useState } from "react"
import { GlanceCue, type Cue, type CueDirection, type CueLevel } from "@/registry/sightui/ui/glance-cue"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

const TEXT_BY_LEVEL: Record<string, string> = {
  urgent: "Blind spot vehicle",
  caution: "Slow down ahead",
  info: "Exit 200 m",
  "glasses-translate": "No entry",
}

const TEXT_BY_LEVEL_VI: Record<string, string> = {
  urgent: "Xe điểm mù",
  caution: "Giảm tốc phía trước",
  info: "Rẽ ra sau 200 m",
  "glasses-translate": "Cấm đi ngược chiều",
}

export const controls: Control[] = [
  { name: "preset", label: "Cue preset", type: "select", options: ["urgent", "caution", "info", "glasses-translate"], default: "urgent" },
  { name: "direction", label: "Direction", type: "select", options: ["right", "left", "ahead", "behind"], default: "right" },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const [nonce, setNonce] = useState(0)
  const preset = String(values.preset ?? "urgent")
  const level: CueLevel =
    preset === "urgent" ? "urgent" : preset === "caution" ? "caution" : "info"
  const backdrop =
    preset === "glasses-translate" ? "/demo/glasses-street.webp" : "/demo/car-dashcam.webp"

  const cues: Cue[] = [
    {
      id: `${preset}-${nonce}`,
      text: lang === "vi" ? (TEXT_BY_LEVEL_VI[preset] ?? "Rẽ phía trước") : (TEXT_BY_LEVEL[preset] ?? "Exit ahead"),
      level,
      direction: values.direction as CueDirection,
    },
  ]

  return (
    <div className="relative flex min-h-[280px] flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-white/10 bg-black p-8">
      <img
        src={backdrop}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/55"
      />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <GlanceCue cues={cues} />
        <button
          type="button"
          onClick={() => setNonce((n) => n + 1)}
          className="inline-flex h-8 items-center rounded-full border border-white/25 bg-[#09090b]/85 px-3.5 text-xs font-medium text-[#FAFAFA] backdrop-blur-sm transition-colors hover:bg-zinc-800"
        >
          {lang === "vi" ? "Phát lại tín hiệu" : "Replay cue"}
        </button>
      </div>
    </div>
  )
}
