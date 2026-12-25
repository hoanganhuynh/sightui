/* eslint-disable @next/next/no-img-element */
"use client"

import { useState } from "react"
import { motion } from "motion/react"
import {
  BellRing,
  Check,
  CheckCircle2,
  Code2,
  PhoneCall,
  Siren,
  Sparkles,
  Volume2,
  Webhook,
} from "lucide-react"
import { DetectedObjectIcon } from "@/components/site/object-icon"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

type PipelineCaseId = "elder-fall" | "factory-qc" | "ecommerce-pack"

type PipelineCase = {
  id: PipelineCaseId
  tabEn: string
  tabVi: string
  modelStack: string
  cameraId: string
  image: string
  severity: "urgent" | "warning"
  badgeEn: string
  badgeVi: string
  titleEn: string
  titleVi: string
  summaryEn: string
  summaryVi: string
  detections: { label: string; conf: number; box: [number, number, number, number]; alert?: boolean }[]
  actionsEn: { icon: "tts" | "call" | "webhook"; label: string }[]
  actionsVi: { icon: "tts" | "call" | "webhook"; label: string }[]
  rawJson: string
}

const PIPELINE_CASES: PipelineCase[] = [
  {
    id: "elder-fall",
    tabEn: "Healthcare · VLM Fall Alert",
    tabVi: "Y tế · VLM phát hiện té ngã",
    modelStack: "Ollama · Moondream2 / GPT-4o + Pose",
    cameraId: "ROOM-104 · EDGE",
    image: "/demo/cam-nursing.webp",
    severity: "urgent",
    badgeEn: "URGENT · NO RESPONSE 15S",
    badgeVi: "KHẨN CẤP · 15 GIÂY CHƯA PHẢN HỒI",
    titleEn: "Patient fall detected beside hallway handrail",
    titleVi: "Phát hiện người lớn tuổi ngã cạnh tay vịn hành lang",
    summaryEn:
      "VLM confirmed stationary posture near Room 104 doorway. Local TTS voice check triggered; escalating to nurse station & family.",
    summaryVi:
      "Model VLM xác nhận tư thế ngã bất động trước cửa Phòng 104. Loa camera đã hỏi thăm tự động, đang chuyển cuộc gọi khẩn cho người nhà.",
    detections: [
      { label: "person · fall alert", conf: 0.96, box: [0.39, 0.34, 0.22, 0.44], alert: true },
      { label: "door · Room 104", conf: 0.93, box: [0.22, 0.2, 0.12, 0.56] },
    ],
    actionsEn: [
      { icon: "tts", label: "Speak TTS check-in" },
      { icon: "call", label: "Call nurse & family" },
      { icon: "webhook", label: "Log incident clip" },
    ],
    actionsVi: [
      { icon: "tts", label: "Phát loa hỏi thăm (TTS)" },
      { icon: "call", label: "Gọi điều dưỡng & con cái" },
      { icon: "webhook", label: "Lưu biên bản sự cố" },
    ],
    rawJson: `{
  "instance": "Room 104 · Edge Node",
  "model": "moondream2 + yolo11n-pose",
  "priority": "URGENT",
  "detections": [
    { "label": "person · fall alert", "confidence": 0.96, "box": [0.39, 0.34, 0.22, 0.44] }
  ],
  "vlm_description": "Subject fallen near hallway handrail, stationary 15s.",
  "triggers": ["tts_voice_prompt", "family_call", "incident_webhook"]
}`,
  },
  {
    id: "factory-qc",
    tabEn: "Factory · ONNX Line Reject",
    tabVi: "Nhà máy · Bắt lỗi băng chuyền",
    modelStack: "Golang · ONNX Runtime · 120 units/min",
    cameraId: "LINE-03 · OVERHEAD",
    image: "/demo/factory-qc.webp",
    severity: "urgent",
    badgeEn: "REJECT QUEUED · STATION 3",
    badgeVi: "LỆNH GẠT LOẠI · TRẠM SỐ 3",
    titleEn: "3 uncapped bottles crossing optical light bar",
    titleVi: "Phát hiện 3 chai thiếu nắp xanh đi qua đèn soi",
    summaryEn:
      "Rows 1 & 2 flagged before case packing. Pneumatic diverter armed for +420ms; surrounding blue-capped batch verified.",
    summaryVi:
      "Hàng 1 & hàng 2 thiếu nắp được khóa toạ độ trước khâu đóng thùng. Cần gạt khí nén trạm 3 đã kích hoạt tự động.",
    detections: [
      { label: "bottle · uncapped", conf: 0.98, box: [0.68, 0.1, 0.13, 0.16], alert: true },
      { label: "2× bottle · uncapped", conf: 0.97, box: [0.52, 0.28, 0.21, 0.15], alert: true },
      { label: "bottle · cap ok", conf: 0.96, box: [0.18, 0.43, 0.12, 0.14] },
    ],
    actionsEn: [
      { icon: "webhook", label: "PLC pneumatic reject" },
      { icon: "tts", label: "Chime line supervisor" },
    ],
    actionsVi: [
      { icon: "webhook", label: "Kích cần gạt PLC trạm 3" },
      { icon: "tts", label: "Báo âm thanh tổ trưởng" },
    ],
    rawJson: `{
  "camera_id": "line-03-overhead",
  "engine": "onnxruntime-go · fp16",
  "reject_station": 3,
  "detections": [
    { "id": "def-1", "label": "bottle · uncapped", "confidence": 0.98, "box": [0.68, 0.10, 0.13, 0.16] },
    { "id": "def-2", "label": "2× bottle · uncapped", "confidence": 0.97, "box": [0.52, 0.28, 0.21, 0.15] }
  ],
  "plc_action": "divert_lane_3_in_420ms"
}`,
  },
  {
    id: "ecommerce-pack",
    tabEn: "Warehouse · Order Verify",
    tabVi: "Kho vận · Kiểm đơn đóng gói",
    modelStack: "Python · TensorRT + WMS Order Sync",
    cameraId: "PACK-BENCH-07",
    image: "/demo/packing-station.webp",
    severity: "warning",
    badgeEn: "HOLD SEAL · 1 GIFT MISSING",
    badgeVi: "CHƯA DÁN BĂNG KEO · THIẾU 1 QUÀ TẶNG",
    titleEn: "Order #VN-88412 missing promo canvas tote",
    titleVi: "Đơn #VN-88412 chưa bỏ túi vải tote quà tặng vào hộp",
    summaryEn:
      "Black M T-shirt and clear phone case verified inside carton. Tote bag still resting on right table — bench LED flashing amber.",
    summaryVi:
      "Áo thun đen size M và ốp lưng đã nằm trong hộp. Túi vải quà tặng vẫn nằm ngoài mặt bàn bên phải — đèn bàn nháy vàng nhắc ngay.",
    detections: [
      { label: "parcel box", conf: 0.95, box: [0.22, 0.24, 0.36, 0.56] },
      { label: "T-shirt · M", conf: 0.93, box: [0.27, 0.38, 0.26, 0.38] },
      { label: "tote gift · missing", conf: 0.91, box: [0.73, 0.19, 0.23, 0.65], alert: true },
    ],
    actionsEn: [
      { icon: "tts", label: "Bench LED + voice cue" },
      { icon: "webhook", label: "Save 15s waybill clip" },
    ],
    actionsVi: [
      { icon: "tts", label: "Nháy đèn bàn + nhắc thoại" },
      { icon: "webhook", label: "Gắn clip 15s theo mã vận đơn" },
    ],
    rawJson: `{
  "order_id": "VN-88412",
  "station": "pack-bench-07",
  "packed": ["T-shirt · M", "phone case"],
  "missing": ["tote gift"],
  "detections": [
    { "label": "T-shirt · M", "confidence": 0.93, "box": [0.27, 0.38, 0.26, 0.38] },
    { "label": "tote gift · missing", "confidence": 0.91, "box": [0.73, 0.19, 0.23, 0.65] }
  ],
  "clip_evidence": "r2://waybills/VN-88412-15s.mp4"
}`,
  },
]

function ActionIcon({ kind }: { kind: "tts" | "call" | "webhook" }) {
  if (kind === "tts") return <Volume2 aria-hidden="true" className="size-3.5" />
  if (kind === "call") return <PhoneCall aria-hidden="true" className="size-3.5" />
  return <Webhook aria-hidden="true" className="size-3.5" />
}

export function PostAlgorithmShowcase() {
  const lang = useLang()
  const vi = lang === "vi"
  const [activeId, setActiveId] = useState<PipelineCaseId>("elder-fall")
  const [dispatched, setDispatched] = useState<Record<string, boolean>>({})

  const item = PIPELINE_CASES.find((c) => c.id === activeId) ?? PIPELINE_CASES[0]
  const actions = vi ? item.actionsVi : item.actionsEn
  const isUrgent = item.severity === "urgent"

  return (
    <section className="w-full border-b border-border/60 py-14">
      <div className="sight-container">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <Code2 aria-hidden="true" className="size-3.5 text-[var(--sight-active)]" />
            <span>
              {vi
                ? "Lớp UI chuyên biệt đứng sau thuật toán Vision / VLM"
                : "Dedicated UI layer for your Vision / VLM backend"}
            </span>
          </div>
          <h2 className="text-balance text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[34px] sm:leading-[1.12]">
            {vi
              ? "Thuật toán trả về JSON. SightUI biến nó thành giao diện sản phẩm."
              : "Your model outputs JSON. SightUI turns it into product UI."}
          </h2>
          <p className="mt-2 text-pretty text-[15px] text-muted-foreground">
            {vi
              ? " SightUI không vẽ vời thuật toán giả. Khi YOLO, ONNX hay VLM (Moondream, Gemini, GPT-4o) phát hiện sự kiện, SightUI nhận đúng JSON đầu ra để dựng khung ngắm quang học, thẻ cảnh báo khẩn, trích xuất clip bằng chứng và nút điều phối tức thì."
              : "SightUI doesn't run models or draw decorative guesswork. When YOLO, ONNX, or a multimodal LLM emits detections and event context, SightUI renders crisp optical targets, incident triage cards, evidence clips, and operator actions."}
          </p>
        </div>

        <div
          role="group"
          aria-label={vi ? "Chọn ví dụ đầu ra thuật toán" : "Choose algorithm output example"}
          className="flex flex-wrap gap-1.5"
        >
          {PIPELINE_CASES.map((c) => {
            const selected = c.id === activeId
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  playSound("tick")
                  setActiveId(c.id)
                }}
                className={`relative inline-flex h-9 items-center rounded-full border px-3.5 text-[12.5px] font-medium transition-colors ${
                  selected
                    ? "border-transparent text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="post-algo-tab-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 430, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">{vi ? c.tabVi : c.tabEn}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
        {/* Left: Raw Backend / VLM JSON Output (vs plain-text alert logs) */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-[#0b0b0e] text-zinc-100 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121217] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-zinc-500" />
              <span className="font-mono text-[11px] font-medium text-zinc-200">
                {vi ? "1. Đầu ra từ thuật toán (Backend JSON)" : "1. Algorithm Output (Backend JSON)"}
              </span>
            </div>
            <span className="truncate font-mono text-[10.5px] text-zinc-400">{item.modelStack}</span>
          </div>

          <pre
            tabIndex={0}
            role="region"
            aria-label={vi ? "Dữ liệu JSON từ thuật toán" : "Algorithm JSON output"}
            className="flex-1 overflow-x-auto p-4 font-mono text-[12px] leading-[1.65] text-zinc-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            <code>{item.rawJson}</code>
          </pre>

          <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#121217]/80 px-4 py-2.5 text-[11.5px] text-zinc-400">
            <span>
              {vi
                ? "Thay vì gửi email text thô hay vẽ khung OpenCV đơn điệu →"
                : "Instead of plain-text email alerts or raw OpenCV rectangles →"}
            </span>
            <span className="shrink-0 font-mono text-[10.5px] text-[#60A5FA]">@sightui/core</span>
          </div>
        </div>

        {/* Right: Rendered SightUI Operator Surface */}
        <div className="sight-surface flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <Sparkles aria-hidden="true" className="size-3.5 text-[var(--sight-active)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-foreground">
                {vi ? "2. Giao diện SightUI hiển thị tức thì" : "2. SightUI Product Surface"}
              </span>
            </div>
            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
              {item.cameraId}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            {/* Optical Camera Frame */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-black">
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
              />
              <FeedSafeFrame compact />

              {/* Crisp optical corner-locked target boxes rendered from JSON */}
              {item.detections.map((d, idx) => {
                const color = d.alert ? "#FBBF24" : "#4ADE80"
                return (
                  <motion.div
                    key={`${item.id}-${d.label}`}
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28, delay: idx * 0.04 }}
                    style={{
                      left: `${d.box[0] * 100}%`,
                      top: `${d.box[1] * 100}%`,
                      width: `${d.box[2] * 100}%`,
                      height: `${d.box[3] * 100}%`,
                      borderColor: color,
                      backgroundColor: d.alert ? "rgba(251,191,36,0.09)" : "rgba(74,222,128,0.05)",
                    }}
                    className={`pointer-events-none absolute rounded-[3px] border ${
                      d.alert ? "border-dashed" : "border-solid"
                    }`}
                  >
                    <span
                      style={{ color }}
                      className="absolute -top-6 left-0 inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-white/15 bg-[#09090b]/95 px-2 py-0.5 font-mono text-[10px] font-medium shadow-sm"
                    >
                      <DetectedObjectIcon text={d.label} className="size-3 shrink-0" />
                      <span>{d.label}</span>
                      <span className="opacity-75">{Math.round(d.conf * 100)}%</span>
                    </span>
                  </motion.div>
                )
              })}

              <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 font-mono text-[10px] text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
                <span className="sight-live-pulse size-1.5 rounded-full bg-[#4ADE80]" />
                {item.detections.length} {vi ? "vật thể khớp JSON" : "JSON targets"}
              </span>
            </div>

            {/* EyerisAI-inspired Incident & Dispatch Card */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-3.5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isUrgent
                        ? "border-[var(--sight-critical)]/40 text-[var(--sight-critical)]"
                        : "border-[var(--sight-warning)]/45 text-[var(--sight-warning)]"
                    }`}
                  >
                    {isUrgent ? (
                      <Siren aria-hidden="true" className="size-3" />
                    ) : (
                      <BellRing aria-hidden="true" className="size-3" />
                    )}
                    {vi ? item.badgeVi : item.badgeEn}
                  </span>
                </div>

                <h3 className="text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-foreground">
                  {vi ? item.titleVi : item.titleEn}
                </h3>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                  {vi ? item.summaryVi : item.summaryEn}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 border-t border-border/70 pt-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {vi ? "Hành động tự động & điều phối" : "Automated & operator actions"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {actions.map((act) => {
                    const key = `${item.id}-${act.label}`
                    const done = Boolean(dispatched[key])
                    return (
                      <button
                        key={act.label}
                        type="button"
                        onClick={() => {
                          playSound("confirm")
                          setDispatched((prev) => ({ ...prev, [key]: !prev[key] }))
                        }}
                        className={`inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-medium transition-colors ${
                          done
                            ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                            : "border-border bg-card text-foreground hover:border-foreground/30"
                        }`}
                      >
                        {done ? (
                          <Check aria-hidden="true" className="size-3 text-[var(--sight-ok)]" />
                        ) : (
                          <ActionIcon kind={act.icon} />
                        )}
                        <span>{act.label}</span>
                      </button>
                    )
                  })}
                  <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10.5px] text-muted-foreground">
                    <CheckCircle2 aria-hidden="true" className="size-3 text-[var(--sight-ok)]" />
                    18ms UI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
