"use client"

import { useSyncExternalStore } from "react"

export type Lang = "en" | "vi"

const LANG_STORAGE_KEY = "sightui-lang"
const LANG_EVENT = "sightui-lang-change"

function subscribe(callback: () => void) {
  window.addEventListener(LANG_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(LANG_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

export function getLang(): Lang {
  if (typeof window === "undefined") return "en"
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === "vi" || saved === "en") return saved
    return document.documentElement.dataset.sightLang === "vi" ? "vi" : "en"
  } catch {
    return "en"
  }
}

function getServerLang(): Lang {
  return "en"
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, getServerLang)
}

export function setLang(next: Lang): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(LANG_STORAGE_KEY, next)
    const url = new URL(window.location.href)
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next)
      window.history.replaceState(null, "", url.toString())
    }
  } catch {
    // Ignore storage/history restrictions in sandboxed iframes.
  }
  document.documentElement.lang = next
  document.documentElement.dataset.sightLang = next
  window.dispatchEvent(new Event(LANG_EVENT))
}

export function pick<T>(lang: Lang, en: T, vi: T): T {
  return lang === "vi" ? vi : en
}
