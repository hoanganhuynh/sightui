"use client"

import { getLang, setLang, useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"
import { cn } from "@/lib/utils"

export function SkipLink() {
  const lang = useLang()
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {lang === "vi" ? "Chuyển tới nội dung chính" : "Skip to content"}
    </a>
  )
}

export function LangToggle({ className }: { className?: string }) {
  const lang = useLang()

  const toggle = () => {
    playSound("toggle")
    const current = getLang()
    setLang(current === "en" ? "vi" : "en")
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        lang === "en" ? "EN — Switch to Vietnamese" : "VI — Chuyển sang tiếng Anh"
      }
      title={lang === "en" ? "Chuyển sang tiếng Việt" : "Switch to English"}
      className={cn(
        "inline-flex size-[44px] sm:size-auto sm:h-8 shrink-0 items-center justify-center gap-1 rounded-full border border-border bg-card sm:px-2.5 font-mono text-[12px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      <span>{lang === "en" ? "EN" : "VI"}</span>
    </button>
  )
}
