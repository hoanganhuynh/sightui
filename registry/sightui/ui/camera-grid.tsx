"use client"

import { Component, useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export type CameraGridItem = {
  id: string
  label: string
  content: ReactNode
}

export type CameraGridLabels = {
  empty?: string
  previous?: string
  next?: string
  expand?: (label: string) => string
  collapse?: string
  error?: string
  range?: (start: number, end: number, total: number) => string
}

export type CameraGridProps = {
  cameras: CameraGridItem[]
  layout: 1 | 4 | 9
  labels?: CameraGridLabels
  className?: string
}

type CellBoundaryProps = {
  fallbackText: string
  children: ReactNode
}

type CellBoundaryState = {
  hasError: boolean
}

class CellErrorBoundary extends Component<CellBoundaryProps, CellBoundaryState> {
  state: CellBoundaryState = { hasError: false }

  static getDerivedStateFromError(): CellBoundaryState {
    return { hasError: true }
  }

  componentDidCatch() {
    // Error is isolated to this camera cell so sibling streams stay online.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex aspect-video w-full items-center justify-center rounded-[12px] border border-border bg-card p-4 text-center text-[13px] text-[var(--sight-critical,#F87171)]"
        >
          {this.props.fallbackText}
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Paginated 1, 4, or 9-cell camera wall with per-cell error isolation and keyboard expand/collapse.
 */
export function CameraGrid({
  cameras,
  layout,
  labels,
  className,
}: CameraGridProps) {
  const [pageIndex, setPageIndex] = useState(0)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const lastExpandedRef = useRef<string | null>(null)

  const totalPages = Math.max(1, Math.ceil(cameras.length / layout))
  const safePage = Math.min(pageIndex, totalPages - 1)
  const start = safePage * layout
  const visible = cameras.slice(start, start + layout)
  const emptySlots = Math.max(0, layout - visible.length)

  const expandedCamera = expandedId
    ? cameras.find((c) => c.id === expandedId) ?? null
    : null

  const collapse = () => {
    const idToFocus = expandedId ?? lastExpandedRef.current
    setExpandedId(null)
    if (idToFocus) {
      requestAnimationFrame(() => {
        triggerRefs.current.get(idToFocus)?.focus()
      })
    }
  }

  useEffect(() => {
    if (!expandedId) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        collapse()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expandedId])

  if (expandedCamera) {
    return (
      <div
        data-camera-grid=""
        data-expanded="true"
        className={cn("flex flex-col gap-3", className)}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[15px] font-medium text-foreground">
            {expandedCamera.label}
          </span>
          <button
            type="button"
            onClick={collapse}
            className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {labels?.collapse ?? "Collapse"}
          </button>
        </div>
        <CellErrorBoundary
          key={expandedCamera.id}
          fallbackText={labels?.error ?? "Camera failed to render"}
        >
          {expandedCamera.content}
        </CellErrorBoundary>
      </div>
    )
  }

  const colsClass =
    layout === 1
      ? "grid-cols-1"
      : layout === 4
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"

  const rangeStart = cameras.length === 0 ? 0 : start + 1
  const rangeEnd = start + visible.length
  const rangeLabel = labels?.range
    ? labels.range(rangeStart, rangeEnd, cameras.length)
    : `${rangeStart}–${rangeEnd} of ${cameras.length}`

  return (
    <div data-camera-grid="" className={cn("flex flex-col gap-3", className)}>
      <div className={cn("grid gap-3", colsClass)}>
        {visible.map((cam) => (
          <div
            key={cam.id}
            data-camera-cell={cam.id}
            className="flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="truncate text-[13px] font-medium text-muted-foreground">
                {cam.label}
              </span>
              {layout > 1 && (
                <button
                  type="button"
                  ref={(node) => {
                    if (node) {
                      triggerRefs.current.set(cam.id, node)
                    } else {
                      triggerRefs.current.delete(cam.id)
                    }
                  }}
                  aria-label={
                    labels?.expand
                      ? labels.expand(cam.label)
                      : `Expand ${cam.label}`
                  }
                  onClick={() => {
                    lastExpandedRef.current = cam.id
                    setExpandedId(cam.id)
                  }}
                  className="inline-flex h-7 items-center rounded-full border border-border px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Expand
                </button>
              )}
            </div>
            <CellErrorBoundary
              fallbackText={labels?.error ?? "Camera failed to render"}
            >
              {cam.content}
            </CellErrorBoundary>
          </div>
        ))}

        {Array.from({ length: emptySlots }, (_, idx) => (
          <div
            key={`empty-${idx}`}
            data-empty-slot=""
            className="flex aspect-video items-center justify-center rounded-[12px] border border-dashed border-border bg-card/40 text-[13px] text-muted-foreground"
          >
            {labels?.empty ?? "No camera"}
          </div>
        ))}
      </div>

      {cameras.length > layout && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-[13px] tabular-nums text-muted-foreground">
            {rangeLabel}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border px-3.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              {labels?.previous ?? "Previous"}
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border px-3.5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              {labels?.next ?? "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
