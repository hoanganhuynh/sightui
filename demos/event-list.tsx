"use client"

import { useState } from "react"
import type { CameraEvent } from "@/registry/sightui/lib/sightui"
import { EventList } from "@/registry/sightui/ui/event-list"
import type { Control, DemoValues } from "@/demos/types"

const INITIAL_EVENTS: CameraEvent[] = [
  {
    id: "ev-1",
    cameraId: "wing-b",
    type: "fall",
    severity: "critical",
    status: "new",
    startedAt: "2026-12-24T09:12:05Z",
    snapshotUrl: "/demo/cam-nursing.webp",
    detections: [],
  },
  {
    id: "ev-2",
    cameraId: "gate-1",
    type: "red-light",
    severity: "warning",
    status: "new",
    startedAt: "2026-12-24T09:08:40Z",
    snapshotUrl: "/demo/cam-gate.webp",
    detections: [],
  },
  {
    id: "ev-3",
    cameraId: "aisle-2",
    type: "queue",
    severity: "info",
    status: "confirmed",
    startedAt: "2026-12-24T09:02:11Z",
    snapshotUrl: "/demo/cam-retail.webp",
    detections: [],
  },
]

export const controls: Control[] = [
  { name: "state", label: "Feed state", type: "select", options: ["populated", "loading", "empty", "broken-image"], default: "populated" },
]

export function Demo({ values }: { values: DemoValues }) {
  const [events, setEvents] = useState<CameraEvent[]>(INITIAL_EVENTS)
  const [selectedId, setSelectedId] = useState<string | null>("ev-1")

  const displayEvents =
    values.state === "empty"
      ? []
      : values.state === "broken-image"
        ? events.map((e, i) => (i === 0 ? { ...e, snapshotUrl: "/missing.jpg" } : e))
        : events

  const addLiveEvent = () => {
    const idx = events.length + 1
    setEvents((prev) => [
      {
        id: `ev-${idx}`,
        cameraId: "gate-1",
        type: "intrusion",
        severity: "critical",
        status: "new",
        startedAt: new Date(Date.UTC(2026, 11, 24, 9, 15 + idx, 0)).toISOString(),
        snapshotUrl: "/demo/construction-traffic.webp",
        detections: [],
      },
      ...prev,
    ])
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          Use ArrowUp / ArrowDown + Enter to navigate events.
        </span>
        <button
          type="button"
          onClick={addLiveEvent}
          className="inline-flex h-8 items-center rounded-full border border-border bg-secondary px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Simulate incoming event
        </button>
      </div>
      <div className="h-[260px]">
        <EventList
          events={displayEvents}
          loading={values.state === "loading"}
          selectedId={selectedId}
          onSelect={(ev) => setSelectedId(ev.id)}
          cameraNames={{ "wing-b": "Nursing Wing B", "gate-1": "South Gate", "aisle-2": "Checkout Aisle 2" }}
          typeLabels={{ fall: "Possible fall detected", "red-light": "Red light crossing", queue: "Long checkout queue", intrusion: "Restricted zone entry" }}
        />
      </div>
    </div>
  )
}
