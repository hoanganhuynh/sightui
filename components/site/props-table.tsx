"use client"

import type { PropDoc } from "@/content/components"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"

export function PropsTable({
  title,
  propsList,
}: {
  title: string
  propsList: PropDoc[]
}) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.componentDetail : null

  return (
    <div
      tabIndex={0}
      aria-label={`${title} props table`}
      className="sight-surface overflow-x-auto rounded-2xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
        <caption className="sr-only">{title} props</caption>
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th scope="col" className="px-4 py-3 font-medium">
              {vi ? vi.propHeader : "Prop"}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {vi ? vi.typeHeader : "Type"}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {vi ? vi.defaultHeader : "Default"}
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              {vi ? vi.descHeader : "Description"}
            </th>
          </tr>
        </thead>
        <tbody>
          {propsList.map((prop) => (
            <tr key={prop.name} className="border-b border-border last:border-b-0">
              <th
                scope="row"
                className="px-4 py-3 font-mono text-xs font-medium text-foreground"
              >
                {prop.name}
              </th>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                {prop.type}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                {prop.default ?? "—"}
              </td>
              <td className="px-4 py-3 text-foreground/90">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
