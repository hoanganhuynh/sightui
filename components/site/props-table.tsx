import type { PropDoc } from "@/content/components"

export function PropsTable({
  title,
  propsList,
}: {
  title: string
  propsList: PropDoc[]
}) {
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
              Prop
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Type
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Default
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Description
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
