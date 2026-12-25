"use client"

import { useState } from "react"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "mode", label: "Machine mode", type: "select", options: ["awaiting", "auto", "manual", "stopped", "lost"], default: "awaiting" },
  { name: "expired", label: "Expired request", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const [lastAction, setLastAction] = useState<string | null>(null)
  const mode = values.mode as MachineMode

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-2">
      <MachineStatus
        name="Warehouse-Bot-04"
        mode={mode}
        doing={
          lang === "vi"
            ? mode === "stopped"
              ? "Đã dừng tại lối đi 3"
              : "Đang chở đơn #482 tới khu đóng gói"
            : mode === "stopped"
              ? "Halted in aisle 3"
              : "Carrying order #482 toward packing bay"
        }
        next={lang === "vi" ? "Rẽ phải vào bến bốc xếp B" : "Turn right into loading dock B"}
        reason={
          mode === "stopped"
            ? lang === "vi"
              ? "Dừng bởi người điều phối từ xa"
              : "Stopped by remote operator"
            : undefined
        }
        lastSeen={mode === "lost" ? "2026-12-24T09:58:00Z" : undefined}
        battery={82}
        latencyMs={mode === "lost" ? undefined : 42}
        request={{
          id: "req-14",
          title: lang === "vi" ? "Duyệt đường vòng qua pallet" : "Confirm path around pallet",
          detail:
            lang === "vi"
              ? "Pallet đặt tạm làm hẹp lối 3 còn 1.1 m."
              : "Temporary pallet narrows aisle 3 to 1.1 m.",
          expiresAt: values.expired ? "2020-01-01T00:00:00Z" : undefined,
        }}
        labels={
          lang === "vi"
            ? {
                auto: "Tự hành",
                awaiting: "Chờ duyệt",
                manual: "Thủ công",
                stopped: "Đã dừng",
                lost: "Mất kết nối",
                nextPrefix: "Bước tiếp:",
                approve: "Duyệt",
                deny: "Từ chối",
                stop: "Dừng",
                stopLost: "Dừng (có thể không tới máy)",
                expired: "Hết hạn",
              }
            : undefined
        }
        onApprove={(id) => setLastAction(lang === "vi" ? `Đã duyệt ${id}` : `Approved ${id}`)}
        onDeny={(id) => setLastAction(lang === "vi" ? `Đã từ chối ${id}` : `Denied ${id}`)}
        onStop={() => setLastAction(lang === "vi" ? "Đã gửi tín hiệu dừng" : "Stop signal sent")}
      />
      {lastAction && (
        <p className="text-xs text-muted-foreground">{lastAction}</p>
      )}
    </div>
  )
}
