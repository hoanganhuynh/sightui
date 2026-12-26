/* eslint-disable @next/next/no-img-element */
"use client"

import { NewComponentPreview, NEW_PREVIEW_SLUGS } from "@/components/site/preview-new"
import { useLang } from "@/lib/i18n"

export function ComponentPreview({ slug }: { slug: string }) {
  const lang = useLang()
  const vi = lang === "vi"
  if (NEW_PREVIEW_SLUGS.has(slug)) return <NewComponentPreview slug={slug} />
  switch (slug) {
    case "detection-overlay":
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709]">
          <img
            src="/demo/hero-intersection.webp"
            alt=""
            className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 480 270"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Car selected corners */}
            <path
              className="sight-play-lock"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              d="M 116 144 V 134 H 126 M 216 134 H 226 V 144 M 226 176 V 186 H 216 M 126 186 H 116 V 176"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2"
            />
            <rect x="116" y="114" width="60" height="18" rx="4" fill="#121212" />
            <text x="122" y="126" fill="#60A5FA" fontSize="10" fontFamily="monospace">
              car 0.94
            </text>

            {/* Truck solid box */}
            <rect
              x="284"
              y="36"
              width="116"
              height="94"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="1.75"
            />
            <rect x="284" y="16" width="72" height="18" rx="4" fill="#121212" />
            <text x="290" y="28" fill="#4ADE80" fontSize="10" fontFamily="monospace">
              truck 0.88
            </text>

            {/* Pedestrian dashed low-confidence preview */}
            <rect
              x="219"
              y="196"
              width="32"
              height="66"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <rect x="219" y="176" width="76" height="18" rx="4" fill="#121212" />
            <text x="225" y="188" fill="#FBBF24" fontSize="10" fontFamily="monospace">
              person 0.47
            </text>
          </svg>
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
            <span className="rounded-full bg-[#09090b]/85 px-2 py-0.5 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
              fit: contain
            </span>
            <span className="rounded-full bg-[#09090b]/85 px-2 py-0.5 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
              SVG 0–1
            </span>
          </div>
        </div>
      )

    case "privacy-mask":
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709]">
          <img
            src="/demo/privacy-street.webp"
            alt=""
            className="h-full w-full object-cover"
          />
          {/* Solid redaction on pedestrian face */}
          <div
            aria-hidden="true"
            className="absolute rounded-[3px] bg-[#09090b] ring-1 ring-white/25"
            style={{ left: "25.0%", top: "20.8%", width: "5.4%", height: "11.5%" }}
          />
          {/* Blur mask over license plate */}
          <div
            aria-hidden="true"
            className="absolute rounded-[3px] bg-zinc-900/55 ring-1 ring-amber-400/70 backdrop-blur-md"
            style={{ left: "79.4%", top: "66.0%", width: "9.8%", height: "9.2%" }}
          />
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
            <span className="rounded-full bg-[#09090b]/90 px-2 py-0.5 font-mono text-[11px] text-zinc-100">
              face · solid
            </span>
            <span className="rounded-full bg-[#09090b]/90 px-2 py-0.5 font-mono text-[11px] text-amber-300">
              plate · blur
            </span>
          </div>
        </div>
      )

    case "class-filter":
      return (
        <div
          aria-hidden="true"
          className="flex h-48 w-full flex-col justify-between rounded-xl border border-white/10 bg-[#09090b] p-4"
        >
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <span className="font-mono uppercase tracking-wider">
              {vi ? "Bộ lọc nhãn" : "Filter rules"}
            </span>
            <span className="rounded-full border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
              deny-list
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/15 px-2.5 py-1 text-[11px] font-medium text-zinc-100">
              <span className="size-2 rounded-full bg-blue-400" />
              car <span className="font-mono text-zinc-400">12</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-zinc-100">
              <span className="size-2 rounded-full bg-emerald-400" />
              truck <span className="font-mono text-zinc-400">3</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/60 px-2.5 py-1 text-[11px] text-zinc-400 line-through">
              person <span className="font-mono">4</span>
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">{vi ? "Độ tin cậy" : "Confidence"}</span>
              <span className="font-mono tabular-nums text-zinc-100">75%</span>
            </div>
            <div className="relative flex h-3.5 w-full items-center">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="sight-play-thumb-fill h-full w-3/4 origin-left rounded-full bg-blue-400" />
              </div>
              <div className="sight-play-thumb pointer-events-none absolute inset-y-0 left-[37.5%] w-[37.5%]">
                <span className="absolute -right-1.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-[#09090b] bg-white" />
              </div>
            </div>
          </div>
        </div>
      )

    case "adapters":
      return (
        <div
          aria-hidden="true"
          className="flex h-48 w-full flex-col justify-between rounded-xl border border-white/10 bg-[#09090b] p-3.5 font-mono text-[11px]"
        >
          <div className="rounded-lg border border-white/10 bg-zinc-900/90 p-2 text-zinc-300">
            <div className="mb-1 flex items-center justify-between text-[11px] text-zinc-400">
              <span>ULTRALYTICS / SUPERVISION</span>
              <span>1920×1080</span>
            </div>
            <div className="truncate text-amber-300">
              {`{ x1: 192, y1: 108, x2: 384, y2: 216 }`}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400">
            <span className="h-px flex-1 bg-white/10" />
            <span className="rounded-full border border-white/15 bg-zinc-900 px-2.5 py-0.5 text-zinc-200">
              fromUltralytics()
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="rounded-lg border border-emerald-400/25 bg-emerald-950/20 p-2 text-emerald-300">
            <div className="mb-1 flex items-center justify-between text-[11px] text-emerald-400/70">
              <span>SIGHTUI NORMALIZED</span>
              <span>0–1</span>
            </div>
            <div className="truncate">
              {`box: [0.10, 0.10, 0.10, 0.10]`}
            </div>
          </div>
        </div>
      )

    case "vision-answer":
      return (
        <div
          aria-hidden="true"
          className="flex h-48 w-full flex-col justify-between rounded-xl border border-white/10 bg-[#09090b] p-3.5"
        >
          <div className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-[11px] text-zinc-200">
            &ldquo;{vi ? "Xe tải trắng rời bãi lúc nào?" : "When did the white truck leave the lot?"}&rdquo;
          </div>
          <div className="text-[11px] leading-snug text-zinc-400">
            {vi ? "Đã đi qua làn Bắc hướng cổng Tây." : "Exited north lane toward Westbound gate."}
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-zinc-900/70 p-1.5">
            <img
              src="/demo/cam-gate.webp"
              alt=""
              className="h-10 w-16 shrink-0 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[11px] text-emerald-400">
                {vi ? "Chắc chắn · Bằng chứng" : "Sure · Evidence"}
              </div>
              <div className="truncate font-mono text-[11px] text-zinc-300">
                00:04.20 · lot-north
              </div>
            </div>
          </div>
        </div>
      )

    case "camera-tile":
      return (
        <div
          aria-hidden="true"
          className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709]"
        >
          <img
            src="/demo/cam-nursing.webp"
            alt=""
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-3 py-2">
            <span className="text-[11px] font-medium text-white">
              Wing B · Cam 04
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/80 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
              <span className="sight-live-pulse size-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-3 py-2 font-mono text-[11px] text-zinc-200">
            <span>Asia/Ho_Chi_Minh</span>
            <span className="tabular-nums">09:00:14</span>
          </div>
        </div>
      )

    case "camera-grid":
      return (
        <div
          aria-hidden="true"
          className="grid h-48 w-full grid-cols-2 grid-rows-2 gap-1.5 rounded-xl border border-white/10 bg-[#09090b] p-2"
        >
          <div className="relative overflow-hidden rounded-lg bg-zinc-900">
            <img src="/demo/hero-intersection.webp" alt="" className="h-full w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-emerald-400">
              CAM 1 · LIVE
            </span>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-zinc-900">
            <img src="/demo/cam-retail.webp" alt="" className="h-full w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
              CAM 2 · REC
            </span>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-zinc-900">
            <img src="/demo/cam-nursing.webp" alt="" className="h-full w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-amber-300">
              CAM 3 · 3s LAG
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-red-400/25 bg-zinc-900/90 px-2 text-center">
            <span className="font-mono text-[11px] text-red-400">Cell isolated</span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-zinc-200">
              Retry stream
            </span>
          </div>
        </div>
      )

    case "event-list":
      return (
        <div
          aria-hidden="true"
          className="flex h-48 w-full flex-col justify-center gap-2 rounded-xl border border-white/10 bg-[#09090b] p-3"
        >
          <div className="sight-play-slide flex items-center gap-2.5 rounded-lg border border-red-400/35 bg-zinc-900/90 p-2">
            <img src="/demo/cam-nursing.webp" alt="" className="h-8 w-12 shrink-0 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-medium text-zinc-100">
                {vi ? "Nghi phát hiện té ngã" : "Possible fall detected"}
              </div>
              <div className="font-mono text-[11px] text-red-400">
                {vi ? "KHẨN CẤP · Khu B" : "CRITICAL · Wing B"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-zinc-900/50 p-2">
            <img src="/demo/hero-intersection.webp" alt="" className="h-8 w-12 shrink-0 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-medium text-zinc-200">
                {vi ? "Vượt đèn đỏ" : "Red light crossing"}
              </div>
              <div className="font-mono text-[11px] text-amber-300">
                {vi ? "CẢNH BÁO · Cổng 1" : "WARNING · Gate 1"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-zinc-900/30 p-1.5 opacity-80">
            <img src="/demo/cam-retail.webp" alt="" className="h-7 w-10 shrink-0 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] text-zinc-300">
                {vi ? "Hàng chờ thu ngân > 4" : "Checkout queue > 4"}
              </div>
            </div>
          </div>
        </div>
      )

    case "capture-guide":
      return (
        <div
          aria-hidden="true"
          className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#070709]"
        >
          <img
            src="/demo/repair-appliance.webp"
            alt=""
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-x-0 top-2.5 flex justify-center">
            <span className="rounded-full bg-black/85 px-2.5 py-0.5 text-[11px] font-medium text-zinc-100">
              {vi ? "Đưa van đồng vào giữa" : "Center brass valve"}
            </span>
          </div>
          {/* Clean aiming reticle */}
          <div className="pointer-events-none absolute inset-x-[24%] inset-y-[22%] rounded-lg border border-white/35">
            <span className="absolute -left-px -top-px size-3 border-l-2 border-t-2 border-emerald-400" />
            <span className="absolute -right-px -top-px size-3 border-r-2 border-t-2 border-emerald-400" />
            <span className="absolute -bottom-px -left-px size-3 border-b-2 border-l-2 border-emerald-400" />
            <span className="absolute -bottom-px -right-px size-3 border-b-2 border-r-2 border-emerald-400" />
          </div>
          <div className="absolute inset-x-4 bottom-2.5 flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-black/60">
              <div className="sight-play-fill h-full w-4/5 origin-left rounded-full bg-emerald-400" />
            </div>
            <span className="rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-emerald-400">
              80%
            </span>
          </div>
        </div>
      )

    case "machine-status":
      return (
        <div
          aria-hidden="true"
          className="flex h-48 w-full flex-col justify-between rounded-xl border border-white/10 bg-[#09090b] p-3.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-zinc-100">Rover-02</span>
            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 font-mono text-[11px] text-amber-300">
              {vi ? "Đang xin duyệt" : "Awaiting approval"}
            </span>
          </div>
          <div className="rounded-lg border border-white/10 bg-zinc-900/75 p-2.5">
            <div className="text-[11px] font-medium text-zinc-200">
              {vi ? "Xác nhận đi vòng qua pallet" : "Confirm path around pallet"}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-zinc-400 tabular-nums">
              {vi ? "84% pin · 38 ms · lối 3" : "84% bat · 38 ms · aisle 3"}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-black">
              {vi ? "Duyệt" : "Approve"}
            </span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-zinc-300">
              {vi ? "Từ chối" : "Deny"}
            </span>
            <span className="ml-auto rounded-full bg-red-500/20 px-2.5 py-1 font-mono text-[11px] text-red-400">
              {vi ? "Dừng" : "Stop"}
            </span>
          </div>
        </div>
      )

    case "glance-cue":
    default:
      return (
        <div
          aria-hidden="true"
          className="relative flex h-48 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070709]"
        >
          <img
            src="/demo/car-dashcam.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/55" />
          <div className="sight-play-cue relative flex flex-col items-center gap-1.5 rounded-2xl border border-red-400/50 bg-[#09090b]/90 px-4 py-2.5 shadow-lg">
            <span className="text-[18px] font-semibold tracking-tight text-white">
              {vi ? "Điểm mù bên phải →" : "Blind spot right →"}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-red-400">
              {vi ? "Khẩn cấp · tối đa 5 từ" : "Urgent · 5 words max"}
            </span>
          </div>
        </div>
      )
  }
}
