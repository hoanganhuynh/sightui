import { cn } from "@/lib/utils"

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
      <span
        className="absolute left-0 top-0 border-l border-t border-current"
        style={{ width: size, height: size }}
      />
      <span
        className="absolute right-0 top-0 border-r border-t border-current"
        style={{ width: size, height: size }}
      />
      <span
        className="absolute bottom-0 left-0 border-b border-l border-current"
        style={{ width: size, height: size }}
      />
      <span
        className="absolute bottom-0 right-0 border-b border-r border-current"
        style={{ width: size, height: size }}
      />
    </span>
  )
}
