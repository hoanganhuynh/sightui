import type { ReactNode } from "react"

export type Control = {
  name: string
  label: string
} & (
  | { type: "select"; options: string[]; default: string }
  | { type: "range"; min: number; max: number; step: number; default: number }
  | { type: "toggle"; default: boolean }
)

export type DemoValues = Record<string, string | number | boolean>

export type DemoModule = {
  controls: Control[]
  Demo: (props: { values: DemoValues }) => ReactNode
}

export function getDefaultValues(controls: Control[]): DemoValues {
  const out: DemoValues = {}
  for (const c of controls) {
    out[c.name] = c.default
  }
  return out
}
