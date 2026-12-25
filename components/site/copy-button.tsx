"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { playSound } from "@/lib/sound"
import { cn } from "@/lib/utils"

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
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

  const handleCopy = async () => {
    playSound("confirm")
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
      document.execCommand("copy")
      document.body.removeChild(area)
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
            {label}
          </span>
          <span data-on={copied} aria-hidden={!copied}>
            {copiedLabel}
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </>
  )
}
