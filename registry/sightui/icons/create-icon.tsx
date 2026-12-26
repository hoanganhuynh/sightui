import type { SightIconArt, SightIconProps, SightIconVariant } from "./types"

const LINEAR_STROKE_WIDTH = 1.5
const BULK_BACK_OPACITY = 0.4

function IconPaths({ art, variant }: { art: SightIconArt; variant: SightIconVariant }) {
  if (variant === "bold") return <path fill="currentColor" fillRule="evenodd" d={art.bold} />

  if (variant === "bulk") {
    return (
      <>
        <path fill="currentColor" fillRule="evenodd" opacity={BULK_BACK_OPACITY} d={art.bulk.back} />
        <path fill="currentColor" fillRule="evenodd" d={art.bulk.front} />
      </>
    )
  }

  return (
    <>
      {art.linear.stroke ? (
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d={art.linear.stroke} />
      ) : null}
      {art.linear.fill ? <path fill="currentColor" d={art.linear.fill} /> : null}
    </>
  )
}

/** Renders any SightUI icon from its art. Prefer the named icons, which bundlers can drop when unused. */
export function SightIcon({
  art,
  size = 24,
  variant = "linear",
  title,
  children,
  ...props
}: SightIconProps & { art: SightIconArt }) {
  const isLabelled = Boolean(title || props["aria-label"] || props["aria-labelledby"])

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={LINEAR_STROKE_WIDTH}
      role={isLabelled ? "img" : undefined}
      aria-hidden={isLabelled ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <IconPaths art={art} variant={variant} />
      {children}
    </svg>
  )
}

export function createSightIcon(art: SightIconArt) {
  const Icon = (props: SightIconProps) => <SightIcon art={art} {...props} />
  const pascalName = art.name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())
  return Object.assign(Icon, { displayName: `${pascalName}Icon` })
}
