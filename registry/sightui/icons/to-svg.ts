import type { SightIconArt, SightIconVariant } from "./types"

/** Standalone SVG text for one icon. Used by the SVG export script and by "Copy SVG". */
export function sightIconToSvg(art: SightIconArt, variant: SightIconVariant, size = 24): string {
  const open = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">`

  if (variant === "bold") {
    return `${open}<path fill="currentColor" fill-rule="evenodd" d="${art.bold}"/></svg>`
  }

  if (variant === "bulk") {
    return `${open}<path fill="currentColor" fill-rule="evenodd" opacity=".4" d="${art.bulk.back}"/><path fill="currentColor" fill-rule="evenodd" d="${art.bulk.front}"/></svg>`
  }

  const stroke = art.linear.stroke
    ? `<path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${art.linear.stroke}"/>`
    : ""
  const fill = art.linear.fill ? `<path fill="currentColor" d="${art.linear.fill}"/>` : ""
  return `${open}${stroke}${fill}</svg>`
}
