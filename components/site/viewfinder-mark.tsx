import { cn } from "@/lib/utils"

const CORNERS = [
  { c: "tl", cls: "left-0 top-0 border-l border-t" },
  { c: "tr", cls: "right-0 top-0 border-r border-t" },
  { c: "bl", cls: "bottom-0 left-0 border-b border-l" },
  { c: "br", cls: "bottom-0 right-0 border-b border-r" },
] as const

export function ViewfinderCorners({
  className,
  size = 10,
}: {
  className?: string
  size?: number
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {CORNERS.map((corner) => (
        <span
          key={corner.c}
          data-c={corner.c}
          className={cn("sight-brand-corner absolute border-current", corner.cls)}
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  )
}
