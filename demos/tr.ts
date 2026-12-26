import { useLang } from "@/lib/i18n"

export type Tr = (en: string, vi: string) => string

/** Picks the English or Vietnamese wording of a demo. */
export function useTr(): Tr {
  const lang = useLang()
  return (en, vi) => (lang === "vi" ? vi : en)
}
