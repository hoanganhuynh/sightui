"use client"

import { useEffect, useRef, useState } from "react"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"
import { PRIVACY_FRAMES } from "@/content/privacy-tracks"
import { SITE_VI } from "@/content/i18n/site-vi"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

export function PrivacyShowcase() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.privacy : null
  const [masked, setMasked] = useState(true)
  const [mode, setMode] = useState<"solid" | "blur">("solid")
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const boxRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const node = boxRef.current
    if (!node || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (inView && !reducedMotion) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [inView, reducedMotion])

  const detections = useVideoDetections(videoRef, {
    mode: "recorded",
    frames: PRIVACY_FRAMES,
  })

  return (
    <section className="w-full border-t border-border/60 py-14">
      <div className="sight-container">
        <div className="sight-surface overflow-hidden rounded-2xl border border-border bg-card lg:grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:divide-x lg:divide-border/70">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="flex flex-col gap-3.5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-[var(--sight-warning)]" />
                <span>{vi ? vi.badge : "Targets: face, plate · holdMs: 1000"}</span>
              </div>

              <h2 className="text-balance text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[28px] sm:leading-[1.15]">
                {vi ? vi.title : "Privacy by default"}
              </h2>
              <p className="text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                {vi
                  ? vi.description
                  : "Faces and license plates default to solid redaction with hold-over persistence when a tracker drops frames."}
              </p>

              <div className="mt-1 flex flex-col divide-y divide-border/70 border-y border-border/70 text-[13px]">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="font-medium text-foreground">
                    {lang === "vi" ? "Khuôn mặt người đi đường" : "Pedestrian faces"}
                  </span>
                  <span className="font-mono text-[11.5px] text-[var(--sight-ok)]">
                    {masked
                      ? lang === "vi"
                        ? "Đã khóa ẩn danh"
                        : "Redacted live"
                      : lang === "vi"
                        ? "Đang tắt che"
                        : "Unmasked"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="font-medium text-foreground">
                    {lang === "vi" ? "Biển số phương tiện" : "Vehicle license plates"}
                  </span>
                  <span className="font-mono text-[11.5px] text-muted-foreground">
                    {lang === "vi" ? "Giữ che +1.000ms" : "Hold +1,000ms"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound("toggle")
                    setMasked((m) => !m)
                  }}
                  className="inline-flex h-9 min-h-[44px] items-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:min-h-9"
                >
                  {vi ? (masked ? vi.maskOn : vi.maskOff) : masked ? "Mask: On" : "Mask: Off"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound("toggle")
                    setMode((m) => (m === "solid" ? "blur" : "solid"))
                  }}
                  className="inline-flex h-9 min-h-[44px] items-center rounded-full border border-border bg-secondary px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted sm:min-h-9"
                >
                  {vi ? (mode === "solid" ? vi.modeSolid : vi.modeBlur) : `Mode: ${mode}`}
                </button>
              </div>
              <p className="text-[12.5px] leading-snug text-muted-foreground">
                {vi
                  ? vi.disclaimer
                  : "UI masking does not alter incoming video bytes — production compliance requires server-side redaction before streaming."}
              </p>
            </div>
          </div>

          <div className="flex items-center bg-[#09090b]/55 p-3 sm:p-5">
            <div
              ref={boxRef}
              className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black"
            >
              <video
                ref={videoRef}
                data-privacy-video=""
                poster="/demo/privacy-street.webp"
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-contain"
              >
                <source src="/demo/privacy-street.webm" type="video/webm" />
                <source src="/demo/privacy-street.mp4" type="video/mp4" />
              </video>
              {masked && (
                <PrivacyMask
                  media={videoRef}
                  detections={detections}
                  fit="contain"
                  mode={mode}
                />
              )}
              <FeedSafeFrame />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 font-mono text-[11px] text-zinc-100 ring-1 ring-white/15 backdrop-blur-sm"
              >
                <span className="sight-live-pulse size-1.5 rounded-full bg-[#fbbf24]" />
                <span>CAM-04 · REDACT {masked ? mode.toUpperCase() : "BYPASS"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
