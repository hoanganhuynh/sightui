"use client"

import { useState } from "react"
import { CheckIcon as Check, CopyIcon as Copy } from "@/registry/sightui/icons"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel,
  variant = "secondary",
  className,
}: {
  text: string
  label?: string
  copiedLabel?: string
  variant?: "primary" | "secondary"
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const lang = useLang()
  const resolvedLabel = lang === "vi" && label === "Copy" ? SITE_VI.copy.copy : label
  const resolvedCopied = copiedLabel ?? (lang === "vi" ? SITE_VI.copy.copied : "Copied")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for restricted clipboard contexts.
      const area = document.createElement("textarea")
      area.value = text
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      try {
        if (!document.execCommand("copy")) {
          return
        }
      } catch {
        return
      } finally {
        area.remove()
      }
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex h-9 min-h-[44px] sm:min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-[background-color,opacity,scale] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          variant === "primary"
            ? "bg-primary text-primary-foreground hover:opacity-90"
            : "border border-border bg-card text-foreground hover:bg-muted",
          className
        )}
      >
        <span aria-hidden="true" className="sight-swap size-3.5">
          <Copy data-on={!copied} className="size-3.5" />
          <Check data-on={copied} className="size-3.5" />
        </span>
        <span className="sight-swap">
          <span data-on={!copied} aria-hidden={copied}>
            {resolvedLabel}
          </span>
          <span data-on={copied} aria-hidden={!copied}>
            {resolvedCopied}
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${resolvedLabel} ${lang === "vi" ? "đã chép vào clipboard" : "copied to clipboard"}` : ""}
      </span>
    </>
  )
}
