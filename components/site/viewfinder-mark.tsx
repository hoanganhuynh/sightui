import { cn } from "@/lib/utils"

const CORNERS = [
  { c: "tl", curve: "rounded-tl-[inherit]", cls: "left-0 top-0 border-l border-t" },
  { c: "tr", curve: "rounded-tr-[inherit]", cls: "right-0 top-0 border-r border-t" },
  { c: "bl", curve: "rounded-bl-[inherit]", cls: "bottom-0 left-0 border-b border-l" },
  { c: "br", curve: "rounded-br-[inherit]", cls: "bottom-0 right-0 border-b border-r" },
] as const

export function ViewfinderCorners({
  className,
  rounded = false,
  size = rounded ? 26 : 10,
}: {
  className?: string
  rounded?: boolean
  size?: number
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute", rounded ? "-inset-px rounded-[inherit]" : "inset-0", className)}
    >
      {CORNERS.map((corner) => (
        <span
          key={corner.c}
          data-c={corner.c}
          className={cn("sight-brand-corner absolute border-current", corner.cls, rounded && corner.curve)}
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  )
}
