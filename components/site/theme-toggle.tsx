"use client"

import { useSyncExternalStore } from "react"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const THEME_EVENT = "sightui-theme-change"

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(THEME_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

function getSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function getServerSnapshot(): "dark" | "light" {
  return "dark"
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const lang = useLang()

  const toggle = () => {
    playSound("toggle")
    const next = theme === "dark" ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) meta.setAttribute("content", next)
    try {
      localStorage.setItem("sightui-theme", next)
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        lang === "vi"
          ? theme === "dark"
            ? `Sáng — ${SITE_VI.theme.toLight}`
            : `Tối — ${SITE_VI.theme.toDark}`
          : `Switch to ${theme === "dark" ? "light" : "dark"} theme`
      }
      className="inline-flex size-[44px] sm:size-auto sm:h-8 shrink-0 items-center justify-center gap-1.5 rounded-full border border-border bg-card sm:px-3 text-[13px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {theme === "dark" ? (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.5 5.5 0 1 0 7.3 7.3Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span className="hidden sm:inline">
        {lang === "vi"
          ? theme === "dark"
            ? SITE_VI.theme.light
            : SITE_VI.theme.dark
          : theme === "dark"
            ? "Light"
            : "Dark"}
      </span>
    </button>
  )
}
