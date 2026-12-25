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
  const propLabel = vi ? vi.propHeader : "Prop"
  const typeLabel = vi ? vi.typeHeader : "Type"
  const defaultLabel = vi ? vi.defaultHeader : "Default"

  return (
    <div className="sight-surface overflow-hidden rounded-2xl border border-border bg-card @container">
      <table
        aria-label={`${title} props table`}
        className="w-full border-collapse text-left text-[13px]"
      >
        <caption className="sr-only">{title} props</caption>
        <thead className="hidden border-b border-border bg-secondary/40 text-muted-foreground @[500px]:table-header-group">
          <tr>
            <th scope="col" className="px-4 py-3 text-xs font-medium">
              {propLabel}
            </th>
            <th scope="col" className="px-4 py-3 text-xs font-medium">
              {typeLabel}
            </th>
            <th scope="col" className="px-4 py-3 text-right text-xs font-medium">
              {defaultLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {propsList.map((prop) => (
            <tr
              key={prop.name}
              className="block border-b border-border p-4 last:border-b-0 @[500px]:table-row @[500px]:p-0"
            >
              <th
                scope="row"
                className="block align-top font-normal @[500px]:table-cell @[500px]:px-4 @[500px]:py-4"
              >
                <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground @[500px]:hidden">
                  {propLabel}:
                </span>
                <code className="inline-block rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-xs font-medium text-foreground">
                  {prop.name}
                </code>
              </th>
              <td className="mt-2.5 block align-top @[500px]:mt-0 @[500px]:table-cell @[500px]:px-4 @[500px]:py-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground @[500px]:hidden">
                      {typeLabel}:
                    </span>
                    <code className="inline-block max-w-full break-words rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-xs text-foreground">
                      {prop.type}
                    </code>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                    {prop.description}
                  </p>
                </div>
              </td>
              <td className="mt-2 block align-top @[500px]:mt-0 @[500px]:table-cell @[500px]:px-4 @[500px]:py-4 @[500px]:text-right">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground @[500px]:hidden">
                  {defaultLabel}:
                </span>
                <code className="inline-block rounded-md border border-border bg-secondary/70 px-2 py-0.5 font-mono text-xs text-foreground/90">
                  {prop.default ?? "—"}
                </code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
