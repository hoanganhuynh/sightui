"use client"

import { useSyncExternalStore } from "react"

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

  const toggle = () => {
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
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center justify-center rounded-full border border-border bg-card px-3.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  )
}
