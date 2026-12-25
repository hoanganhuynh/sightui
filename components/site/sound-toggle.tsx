"use client"

import { Volume2, VolumeX } from "lucide-react"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { playSound, setSoundEnabled, useSoundEnabled } from "@/lib/sound"
import { cn } from "@/lib/utils"

export function SoundToggle({ className }: { className?: string }) {
  const enabled = useSoundEnabled()
  const lang = useLang()

  const toggle = () => {
    const next = !enabled
    setSoundEnabled(next)
    if (next) {
      playSound("toggle", true)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={
        lang === "vi"
          ? enabled
            ? SITE_VI.sound.onAria
            : SITE_VI.sound.offAria
          : enabled
            ? "UI sound on, click to mute"
            : "UI sound muted, click to enable"
      }
      className={cn(
        "inline-flex size-[44px] sm:size-auto sm:h-8 shrink-0 items-center justify-center gap-1.5 rounded-full border border-border bg-card sm:px-2.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      {enabled ? (
        <Volume2 aria-hidden="true" className="size-3.5 text-muted-foreground" />
      ) : (
        <VolumeX aria-hidden="true" className="size-3.5 text-muted-foreground" />
      )}
      <span className="hidden md:inline">
        {lang === "vi"
          ? enabled
            ? SITE_VI.sound.on
            : SITE_VI.sound.off
          : enabled
            ? "Sound"
            : "Muted"}
      </span>
    </button>
  )
}
