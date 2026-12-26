import type { SVGProps } from "react"

export type SightIconVariant = "linear" | "bulk" | "bold"

/**
 * One icon on a 24 × 24 grid.
 * Linear is drawn with centre lines, so its stroke width can change.
 * Bulk and bold are finished outlines (even-odd fill) with real cut-outs, so no masks or ids are needed.
 */
export type SightIconArt = {
  name: string
  linear: { stroke: string; fill?: string }
  bulk: { back: string; front: string }
  bold: string
}

export type SightIconProps = SVGProps<SVGSVGElement> & {
  /** Width and height. Numbers are pixels. */
  size?: number | string
  variant?: SightIconVariant
  /** Names the icon for screen readers. Without it (or an aria-label) the icon is hidden from them. */
  title?: string
}
