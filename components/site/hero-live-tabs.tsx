"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Check, CheckCircle2, Pause, Play } from "lucide-react"
import { PhoneFrame } from "@/components/site/phone-frame"
import { ScenarioSurfaceOverlay } from "@/components/site/scenario-surface-overlay"
import { ScenarioArOverlay } from "@/components/site/scenario-ar-overlay"
import { WarehouseSlamMiniMapOverlay } from "@/components/site/scenario-domain-widgets"
import { SITE_VI } from "@/content/i18n/site-vi"
import { buildFriendlyLabelMap } from "@/lib/humanize-detection"
import { useLang } from "@/lib/i18n"
import { r2Video } from "@/lib/media"
import { playSound } from "@/lib/sound"
import { useTracks } from "@/lib/use-tracks"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { CaptureGuide, type CaptureHint, type CaptureState } from "@/registry/sightui/ui/capture-guide"
import { GlanceCue, type Cue } from "@/registry/sightui/ui/glance-cue"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"

export type HeroLiveContext = "aim-phone" | "supervise-robot" | "glance-car" | "glance-glasses"

/**
 * The four non-CCTV hero tabs, each playing the real footage of its use case
 * with that scene's own overlay. Loaded only when a tab is opened.
 */
export function HeroLiveTab({ context, canPlay }: { context: HeroLiveContext; canPlay: boolean }) {
  if (context === "aim-phone") return <PhoneTab canPlay={canPlay} />
  if (context === "supervise-robot") return <RobotTab canPlay={canPlay} />
  if (context === "glance-car") return <CarTab canPlay={canPlay} />
  return <GlassesTab canPlay={canPlay} />
}

/* ---------- shared clip plumbing ---------- */

function useClip(slug: string, clip: string, canPlay: boolean) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [paused, setPaused] = useState(false)
  const playing = canPlay && !paused
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [playing])
  const frames = useTracks(slug)
  const detections = useVideoDetections(videoRef, { mode: "recorded", frames })
  const src = useMemo(() => r2Video(clip), [clip])
  const toggle = useCallback(() => setPaused((p) => !p), [])
  return { videoRef, playing, toggle, detections, src, poster: `/demo/${clip}.webp` }
}

type VideoRef = React.RefObject<HTMLVideoElement | null>

function ClipVideo({
  videoRef,
  src,
  poster,
  cover = false,
}: {
  videoRef: VideoRef
  src: { mp4: string; webm: string }
  poster: string
  cover?: boolean
}) {
  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      className={`h-full w-full ${cover ? "object-cover" : "object-contain"}`}
    >
      <source src={src.webm} type="video/webm" />
      <source src={src.mp4} type="video/mp4" />
    </video>
  )
}

/** Pause control required for footage that loops longer than five seconds. */
function PauseButton({ playing, onToggle, className = "" }: { playing: boolean; onToggle: () => void; className?: string }) {
  const vi = useLang() === "vi"
  return (
    <button
      type="button"
      onClick={() => {
        playSound("toggle")
        onToggle()
      }}
      className={`pointer-events-auto absolute z-20 inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-[#09090b]/88 px-3 text-xs font-medium text-zinc-50 backdrop-blur-sm transition-transform hover:bg-[#18181c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${className}`}
    >
      {playing ? <Pause aria-hidden="true" className="size-3" /> : <Play aria-hidden="true" className="size-3" />}
      {playing ? (vi ? "Tạm dừng" : "Pause") : vi ? "Phát tiếp" : "Play"}
    </button>
  )
}

function StagePill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute z-20 inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-100 ring-1 ring-white/15 backdrop-blur-md ${className}`}
    >
      <span className="sight-live-pulse size-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
      <span className="truncate">{children}</span>
    </span>
  )
}

/** Phase of a looping clip from its own clock, so text matches the footage. */
function useClipPhase(videoRef: VideoRef): 1 | 2 | 3 {
  const [phase, setPhase] = useState<1 | 2 | 3>(1)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const sync = () => {
      const u = v.duration > 0 ? v.currentTime / v.duration : 0
      setPhase(u < 0.34 ? 1 : u < 0.68 ? 2 : 3)
    }
    v.addEventListener("timeupdate", sync)
    v.addEventListener("seeked", sync)
    return () => {
      v.removeEventListener("timeupdate", sync)
      v.removeEventListener("seeked", sync)
    }
  }, [videoRef])
  return phase
}

/* ---------- Aim · Phone ---------- */

function PhoneTab({ canPlay }: { canPlay: boolean }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.hero : null
  const { videoRef, playing, toggle, detections, src, poster } = useClip("appliance-repair-coach", "repair-appliance", canPlay)
  const [aimState, setAimState] = useState<CaptureState>("aligning")
  const [aimHint, setAimHint] = useState<CaptureHint>("move-closer")

  return (
    <div className="sight-panel-enter grid grid-cols-1 gap-6 lg:grid-cols-[375px_minmax(0,1fr)] lg:items-center">
      <PhoneFrame
        title={vi ? "Trợ lý sửa chữa · AR" : "Field Repair · Mobile"}
        statusLabel={aimState === "ready" ? (vi ? "Sẵn sàng" : "Locked") : vi ? "Đang căn" : "Aiming"}
        aiOn
        cameraArea={
          <CaptureGuide
            state={aimState}
            hint={aimHint}
            shape="rect"
            progress={aimState === "ready" ? 1 : 0.78}
            labels={
              vi
                ? {
                    ready: "Chuẩn rồi · Giữ yên",
                    hints: {
                      "move-closer": "Đưa máy lại gần hơn",
                      "hold-still": "Giữ chắc tay",
                      "move-back": "Lùi ra xa hơn",
                      center: "Đưa vào giữa khung",
                      "more-light": "Cần thêm ánh sáng",
                    },
                  }
                : undefined
            }
            className="h-full"
          >
            <div className="relative h-full w-full">
              <ClipVideo videoRef={videoRef} src={src} poster={poster} cover />
              <ScenarioSurfaceOverlay
                slug="appliance-repair-coach"
                media={videoRef}
                mode="ar-pin"
                detections={detections}
                fit="cover"
                audience="user"
                className="z-10"
              />
              <PauseButton playing={playing} onToggle={toggle} className="right-3 top-5" />
            </div>
          </CaptureGuide>
        }
        bottomSheet={
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-zinc-100">
                {vi ? "Van điện từ 3 ngả" : "3-way solenoid valve"}
              </span>
              <span className="rounded-full bg-[#4ADE80]/15 px-2 py-0.5 font-mono text-[11px] text-[#4ADE80]">
                {aimState === "ready" ? (vi ? "Đủ nét" : "Sharp") : vi ? "78% ổn" : "78% lock"}
              </span>
            </div>
            <ul className="flex flex-col divide-y divide-white/10 text-[12.5px]">
              {[0, 1, 2].map((i) => {
                const Icon = i < 2 ? CheckCircle2 : Check
                const tone = i === 0 ? "text-[var(--sight-ok)]" : i === 1 ? "text-[var(--sight-active)]" : "text-zinc-500"
                const text = vi
                  ? vi.aimSteps[i]
                  : [
                      "1. Confirm power disconnected before servicing",
                      "2. Loosen left 14 mm brass flare nut by 1/4 turn",
                      "3. Verify coil resistance between 1.8–2.4 kΩ",
                    ][i]
                return (
                  <li key={i} className={`flex min-w-0 items-center gap-2 py-1.5 ${i === 2 ? "text-zinc-400" : "text-zinc-100"}`}>
                    <Icon aria-hidden="true" className={`size-3.5 shrink-0 ${tone}`} />
                    <span className="truncate">{text}</span>
                  </li>
                )
              })}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {(["move-closer", "hold-still"] as const).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => {
                    playSound("tick")
                    setAimState("aligning")
                    setAimHint(h)
                  }}
                  className={`inline-flex h-8 items-center rounded-full border px-2.5 text-[11px] font-medium transition-colors active:scale-[0.97] ${
                    aimState === "aligning" && aimHint === h
                      ? "border-white bg-white text-black"
                      : "border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                  }`}
                >
                  {vi ? vi.aimButtons[h] : h === "move-closer" ? "Closer distance" : "Stabilize hands"}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  playSound("confirm")
                  setAimState("ready")
                }}
                className={`inline-flex h-8 items-center rounded-full border px-2.5 text-[11px] font-medium transition-colors active:scale-[0.97] ${
                  aimState === "ready" ? "border-white bg-white text-black" : "border-white/15 bg-white/5 text-zinc-300 hover:text-white"
                }`}
              >
                {vi ? vi.aimButtons.ready : "Locked · Ready"}
              </button>
            </div>
          </div>
        }
      />

      <div className="flex flex-col gap-4 lg:pr-4">
        <span className="w-fit rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          {vi ? vi.aimBadge : "Actionable Mobile Repair Coach"}
        </span>
        <h3 className="text-balance text-xl font-medium tracking-[-0.02em] text-foreground">
          {vi ? "Chỉ đúng con ốc cần vặn, ngay trên hình" : "Points at the exact nut to turn, right on the picture"}
        </h3>
        <p className="text-pretty text-[14px] leading-relaxed text-muted-foreground">
          {vi
            ? "Camera dẫn bạn đưa máy đủ gần cho nét, rồi vẽ mũi tên xoay đúng chiều lên con ốc đồng. Danh sách bước nằm sẵn dưới ngón cái."
            : "The camera coaches you close enough to be sharp, then draws a turning arrow on the brass nut. The step list sits under your thumb."}
        </p>
        <dl className="flex flex-col divide-y divide-border/70 border-y border-border/70 text-[13px]">
          <div className="flex flex-col gap-0.5 py-2.5">
            <dt className="text-[12px] text-muted-foreground">{vi ? "Camera thường" : "Plain camera"}</dt>
            <dd className="text-muted-foreground">
              {vi
                ? "Ảnh mờ, lóa đèn; phải gọi tổng đài tả bằng lời."
                : "Blurry, glary photos; support guesses which fitting leaked."}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 py-2.5">
            <dt className="text-[12px] text-foreground">{vi ? "Có SightUI" : "With SightUI"}</dt>
            <dd className="text-foreground">
              {vi
                ? "Dẫn khoảng cách, giữ trống vùng soi, hiện từng bước vặn ốc."
                : "Coaches distance, keeps the part clear, shows each wrench step."}
            </dd>
          </div>
        </dl>
        <p className="text-[12.5px] text-muted-foreground">
          {vi
            ? "Bấm các nút trong điện thoại để xem gợi ý căn khung đổi theo."
            : "Tap the buttons inside the phone to watch the framing hints change."}
        </p>
      </div>
    </div>
  )
}

/* ---------- Supervise · Robot ---------- */

function RobotTab({ canPlay }: { canPlay: boolean }) {
  const lang = useLang()
  const vi = lang === "vi"
  const { videoRef, playing, toggle, detections, src, poster } = useClip("warehouse-robot-supervision", "warehouse-robot", canPlay)
  const [mode, setMode] = useState<MachineMode>("awaiting")
  const labels = useMemo(() => buildFriendlyLabelMap(detections, lang), [detections, lang])

  return (
    <div className="sight-panel-enter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <ClipVideo videoRef={videoRef} src={src} poster={poster} />
        <div className="absolute inset-0 z-10 hidden sm:block">
          <DetectionOverlay media={videoRef} detections={detections} fit="contain" labels={labels} />
        </div>
        <WarehouseSlamMiniMapOverlay videoRef={videoRef} detections={detections} />
        <PauseButton playing={playing} onToggle={toggle} className="bottom-3 right-3" />
      </div>

      <div className="flex flex-col gap-3">
        <MachineStatus
          name="AMR-07 · Zone B"
          mode={mode}
          doing={
            mode === "stopped"
              ? vi
                ? "Đã dừng theo lệnh người trực"
                : "Halted by operator"
              : mode === "auto"
                ? vi
                  ? "Đang vòng phải qua pallet (+6 giây)"
                  : "Detouring right around the pallet (+6s)"
                : vi
                  ? "Dừng cách pallet gỗ 1,8 m ở lối 12"
                  : "Holding 1.8 m before a wood pallet in aisle 12"
          }
          next={vi ? "Kiểm kê xong 112 thùng · giao về khu đóng gói" : "112 cartons counted · deliver to packing"}
          battery={82}
          latencyMs={36}
          labels={
            vi
              ? {
                  auto: "Tự hành",
                  awaiting: "Chờ duyệt",
                  manual: "Thủ công",
                  stopped: "Đã dừng",
                  lost: "Mất kết nối",
                  nextPrefix: "Tiếp theo:",
                  approve: "Duyệt",
                  deny: "Từ chối",
                  expired: "Hết hạn",
                  stop: "Dừng",
                }
              : undefined
          }
          request={
            mode === "awaiting"
              ? {
                  id: "hero-amr",
                  title: vi ? "Duyệt đường vòng bên phải" : "Approve the right-side detour",
                  detail: vi
                    ? "Pallet chắn 60% lối · NV Huy (#WH-204, ca A) đứng cách 4,2 m"
                    : "Pallet blocks 60% of the aisle · Staff Huy (#WH-204, shift A) 4.2 m ahead",
                }
              : undefined
          }
          onApprove={() => {
            playSound("confirm")
            setMode("auto")
          }}
          onDeny={() => {
            playSound("toggle")
            setMode("manual")
          }}
          onStop={() => {
            playSound("alert")
            setMode("stopped")
          }}
        />
        {mode !== "awaiting" && (
          <button
            type="button"
            onClick={() => setMode("awaiting")}
            className="w-fit rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            {vi ? "Đặt lại tình huống" : "Reset approval gate"}
          </button>
        )}
      </div>
    </div>
  )
}

/* ---------- Glance · Car ---------- */

const CAR_PRESETS: Record<"cyclist" | "brake" | "exit", { cue: Cue; reason: string }> = {
  cyclist: {
    cue: { id: "car-bs", text: "Cyclist right", level: "urgent", direction: "right" },
    reason: "Right blind-spot radar + camera fuse: closing speed +14 km/h",
  },
  brake: {
    cue: { id: "car-br", text: "Slow down ahead", level: "caution", direction: "ahead" },
    reason: "Lead sedan brake lights detected · 22 m gap",
  },
  exit: {
    cue: { id: "car-ex", text: "Exit 200 m", level: "info", direction: "right" },
    reason: "Navigation lane guidance · clears automatically after 4s",
  },
}

function CarTab({ canPlay }: { canPlay: boolean }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.hero : null
  const { videoRef, playing, toggle, detections, src, poster } = useClip("fleet-driver-safety", "car-dashcam", canPlay)
  const [preset, setPreset] = useState<keyof typeof CAR_PRESETS>("cyclist")
  const cue = vi ? { ...CAR_PRESETS[preset].cue, text: vi.carPresets[preset].text } : CAR_PRESETS[preset].cue

  return (
    <div className="sight-panel-enter flex flex-col gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <ClipVideo videoRef={videoRef} src={src} poster={poster} />
        <ScenarioSurfaceOverlay
          slug="fleet-driver-safety"
          media={videoRef}
          mode="spatial-3d-map"
          detections={detections}
          fit="contain"
          audience="user"
          className="z-10"
        />
        <StagePill className="left-3 top-3">{vi ? vi.carHeader : "Forward ADAS HUD"}</StagePill>
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-start px-3 sm:bottom-4 sm:justify-center">
          <GlanceCue cues={[cue]} className="[--sight-cue-size:13px] px-3 py-1.5 sm:[--sight-cue-size:18px] sm:px-4 sm:py-2" />
        </div>
        <PauseButton playing={playing} onToggle={toggle} className="bottom-3 right-3" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12.5px] text-muted-foreground">
          {vi ? vi.carPresets[preset].reason : CAR_PRESETS[preset].reason}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CAR_PRESETS) as Array<keyof typeof CAR_PRESETS>).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={preset === key}
              onClick={() => {
                playSound("tick")
                setPreset(key)
              }}
              className={`inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors active:scale-[0.97] ${
                preset === key
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {vi
                ? vi.carPresets[key].label
                : key === "cyclist"
                  ? "Cyclist cue"
                  : key === "brake"
                    ? "Slow down cue"
                    : "Exit 200 m"}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- Glance · Glasses ---------- */

function GlassesTab({ canPlay }: { canPlay: boolean }) {
  const vi = useLang() === "vi"
  const { videoRef, playing, toggle, detections, src, poster } = useClip("glasses-sign-translation", "glasses-street", canPlay)
  const phase = useClipPhase(videoRef)

  return (
    <div className="sight-panel-enter flex flex-col gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <ClipVideo videoRef={videoRef} src={src} poster={poster} />
        <ScenarioArOverlay slug="glasses-sign-translation" media={videoRef} detections={detections} phase={phase} fit="contain" />
        <StagePill className="left-3 top-3">{vi ? "Kính AR · Dịch biển báo" : "AR glasses · Sign translation"}</StagePill>
        {phase === 2 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-start px-3 sm:bottom-4 sm:justify-center">
            <GlanceCue
              cues={[{ id: "glass-tr", text: vi ? "Cấm xe đi vào" : "No entry for vehicles", level: "info", direction: "ahead" }]}
              className="[--sight-cue-size:13px] px-3 py-1.5 sm:[--sight-cue-size:18px] sm:px-4 sm:py-2"
            />
          </div>
        )}
        <PauseButton playing={playing} onToggle={toggle} className="bottom-3 right-3" />
      </div>
      <p className="text-[12.5px] text-muted-foreground">
        {vi
          ? "Biển này cấm xe, không cấm người: kính chỉ nói điều bạn cần làm ngay, rồi tự tắt."
          : "The sign stops cars, not people: the glasses say only what you must act on now, then fade."}
      </p>
    </div>
  )
}
