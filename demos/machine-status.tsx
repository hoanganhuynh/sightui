"use client"

import { useState } from "react"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "mode", label: "Machine mode", type: "select", options: ["awaiting", "auto", "manual", "stopped", "lost"], default: "awaiting" },
  { name: "expired", label: "Expired request", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const [lastAction, setLastAction] = useState<string | null>(null)
  const mode = values.mode as MachineMode

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-2">
      <MachineStatus
        name="Warehouse-Bot-04"
        mode={mode}
        doing={
          mode === "stopped"
            ? "Halted in aisle 3"
            : "Carrying order #482 toward packing bay"
        }
        next="Turn right into loading dock B"
        reason={mode === "stopped" ? "Stopped by remote operator" : undefined}
        lastSeen={mode === "lost" ? "2026-12-24T09:58:00Z" : undefined}
        battery={82}
        latencyMs={mode === "lost" ? undefined : 42}
        request={{
          id: "req-14",
          title: "Confirm path around pallet",
          detail: "Temporary pallet narrows aisle 3 to 1.1 m.",
          expiresAt: values.expired ? "2020-01-01T00:00:00Z" : undefined,
        }}
        onApprove={(id) => setLastAction(`Approved ${id}`)}
        onDeny={(id) => setLastAction(`Denied ${id}`)}
        onStop={() => setLastAction("Stop signal sent")}
      />
      {lastAction && (
        <p className="text-xs text-muted-foreground">{lastAction}</p>
      )}
    </div>
  )
}
