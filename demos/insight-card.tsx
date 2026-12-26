"use client"

import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { InsightCard } from "@/registry/sightui/ui/insight-card"

export const controls: Control[] = [
  { name: "thinking", label: "Still thinking", type: "toggle", default: false },
  { name: "badge", label: "Show tag", type: "toggle", default: true },
  { name: "actions", label: "Show buttons", type: "toggle", default: true },
]

const BUTTON = "inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <div className="flex min-h-[300px] items-center justify-center p-4 sm:p-8">
      <InsightCard
        title={t("With AI", "Có AI")}
        badge={values.badge ? t("Just now", "Vừa xong") : undefined}
        status={values.thinking ? "thinking" : "ready"}
        labels={{ thinking: t("Looking…", "Đang xem…") }}
        actions={
          values.actions ? (
            <>
              <button type="button" className={`${BUTTON} bg-foreground text-background hover:opacity-90`}>{t("Show me", "Chỉ cho tôi")}</button>
              <button type="button" className={`${BUTTON} text-foreground hover:bg-foreground/10`}>{t("Later", "Để sau")}</button>
            </>
          ) : undefined
        }
        className="w-full max-w-[440px]"
      >
        {t("Your left knee drifts inwards. Push it out over your little toe.", "Gối trái đang đổ vào trong. Đẩy gối ra ngoài, hướng về ngón chân út.")}
      </InsightCard>
    </div>
  )
}
