"use client"

import { useRef, useState } from "react"
import { FileCode2 } from "lucide-react"
import { CopyButton } from "@/components/site/copy-button"
import { SegIndicator } from "@/components/site/motion"

const MANAGERS = [
  { id: "pnpm", run: "pnpm dlx" },
  { id: "npm", run: "npx" },
  { id: "yarn", run: "yarn dlx" },
  { id: "bun", run: "bunx --bun" },
] as const

type ManagerId = (typeof MANAGERS)[number]["id"]

/** Package-manager tabs (pnpm / npm / yarn / bun) for one or more CLI commands. */
export function CommandTabs({
  commands,
  label = "Install command",
}: {
  /** Commands without the runner, e.g. "shadcn@latest add @sightui/all" */
  commands: string[]
  label?: string
}) {
  const [pm, setPm] = useState<ManagerId>("npm")
  const listRef = useRef<HTMLDivElement | null>(null)
  const run = MANAGERS.find((m) => m.id === pm)?.run ?? "npx"
  const text = commands.map((c) => `${run} ${c}`).join("\n")

  return (
    <div className="sight-surface overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border/70 px-2 py-1.5">
        <div
          ref={listRef}
          role="tablist"
          aria-label={`${label}: package manager`}
          className="sight-seg inline-flex gap-0.5 rounded-full p-1"
        >
          <SegIndicator containerRef={listRef} activeKey={pm} />
          {MANAGERS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              data-seg-item=""
              aria-selected={pm === m.id}
              onClick={() => setPm(m.id)}
              className={`inline-flex h-7 items-center rounded-full px-3 font-mono text-[12px] transition-colors duration-[250ms] ${
                pm === m.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m.id}
            </button>
          ))}
        </div>
        <CopyButton text={text} label="Copy" className="h-8 min-h-8 px-3" />
      </div>
      <pre
        tabIndex={0}
        aria-label={label}
        className="overflow-x-auto bg-background/60 px-4 py-3.5 font-mono text-[13px] leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        <code>{text}</code>
      </pre>
    </div>
  )
}

/** Code block with a file-path header and copy button. */
export function CodeFile({ filename, code }: { filename: string; code: string }) {
  return (
    <div className="sight-surface overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border/70 py-1.5 pl-4 pr-2">
        <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[12px] text-muted-foreground">
          <FileCode2 aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{filename}</span>
        </span>
        <CopyButton text={code} label="Copy" className="h-8 min-h-8 px-3" />
      </div>
      <pre
        tabIndex={0}
        aria-label={`${filename} example`}
        className="overflow-x-auto bg-background/60 px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
