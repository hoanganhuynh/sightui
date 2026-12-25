/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { useId, useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Box, Compass, ScanFace, Sparkles } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

type ScanFxTab = "meal-mesh" | "face-pose" | "spatial-map"

const TABS: {
  id: ScanFxTab
  icon: typeof Box
  labelEn: string
  labelVi: string
  accent: string
  href: string
  ctaEn: string
  ctaVi: string
}[] = [
  {
    id: "meal-mesh",
    icon: Box,
    labelEn: "3D Surface & Volume Mesh",
    labelVi: "Quét Lưới Vật Thể 3D",
    accent: "#A3E635",
    href: "/use-cases/meal-3d-calorie-scan",
    ctaEn: "Open 3D Meal Scan blueprint",
    ctaVi: "Mở tình huống Quét 3D bữa ăn",
  },
  {
    id: "face-pose",
    icon: ScanFace,
    labelEn: "Friendly 3D Face & Pose",
    labelVi: "Lưới Khuôn Mặt & Tư Thế 3D",
    accent: "#38BDF8",
    href: "/use-cases/clinic-treatment-tracking",
    ctaEn: "Open 3D Face Topology blueprint",
    ctaVi: "Mở tình huống Soi cấu trúc mặt 3D",
  },
  {
    id: "spatial-map",
    icon: Compass,
    labelEn: "3D Spatial Camera Map",
    labelVi: "Bản Đồ Không Gian 3D",
    accent: "#34D399",
    href: "/use-cases/smart-traffic-signals",
    ctaEn: "Open 3D Traffic Map blueprint",
    ctaVi: "Mở tình huống Bản đồ giao thông 3D",
  },
]

const MEAL_VERTICES: [number, number][] = [
  [165, 132], [235, 120], [312, 126], [388, 138], [455, 152],
  [148, 184], [216, 174], [292, 168], [364, 176], [438, 192],
  [158, 240], [232, 228], [308, 224], [382, 232], [448, 244],
  [184, 292], [256, 286], [334, 282], [406, 290],
]

const MEAL_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [5, 6], [6, 7], [7, 8], [8, 9],
  [10, 11], [11, 12], [12, 13], [13, 14],
  [15, 16], [16, 17], [17, 18],
  [0, 5], [1, 6], [2, 7], [3, 8], [4, 9],
  [5, 10], [6, 11], [7, 12], [8, 13], [9, 14],
  [10, 15], [11, 16], [12, 17], [13, 18],
  [0, 6], [1, 7], [2, 8], [3, 9],
  [5, 11], [6, 12], [7, 13], [8, 14],
  [10, 16], [11, 17], [12, 18],
]

const MEAL_KEYPOINTS: { x: number; y: number; ring?: boolean }[] = [
  { x: 216, y: 174, ring: true },
  { x: 292, y: 168 },
  { x: 364, y: 176, ring: true },
  { x: 232, y: 228 },
  { x: 308, y: 224, ring: true },
  { x: 382, y: 232 },
  { x: 256, y: 286 },
  { x: 334, y: 282, ring: true },
]

export function Scan3dShowcase() {
  const lang = useLang()
  const vi = lang === "vi"
  const uid = useId()
  const [tab, setTab] = useState<ScanFxTab>("meal-mesh")
  const activeMeta = TABS.find((t) => t.id === tab) ?? TABS[0]

  return (
    <section className="w-full border-b border-border/60 py-14">
      <div className="sight-container">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <Sparkles aria-hidden="true" className="size-3.5 text-[var(--sight-ok)]" />
              <span>
                {vi
                  ? "Đồ họa Quét 3D Hậu Thuật Toán · Hiện đại & Thân thiện"
                  : "Post-Algorithm 3D Scan FX · Modern & Human-Friendly"}
              </span>
            </div>
            <h2 className="text-balance text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[32px] sm:leading-[1.12]">
              {vi
                ? "Không còn khung vuông khô cứng. Quét 3D trực quan cho mọi ngữ cảnh."
                : "Beyond flat bounding boxes. Approachable 3D spatial & mesh FX."}
            </h2>
            <p className="mt-2 text-pretty text-[15px] text-muted-foreground">
              {vi
                ? "Biến tọa độ điểm mốc (landmarks), độ sâu RGB-D và vector không gian thành lưới tam giác nhẹ nhàng, vòm tư thế 3D thân thiện và bản đồ không gian trực quan — không làm rối mắt người dùng cuối."
                : "Transform raw landmark arrays, depth maps, and camera telemetry into gossamer 3D surface meshes, approachable head-pose visors, and perspective spatial maps."}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={vi ? "Chọn chế độ hiệu ứng quét 3D" : "Select 3D scan effect mode"}
            className="flex flex-wrap gap-1.5 xl:shrink-0"
          >
            {TABS.map((item) => {
              const Icon = item.icon
              const selected = item.id === tab
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playSound("tick")
                    setTab(item.id)
                  }}
                  className={`relative inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors ${
                    selected
                      ? "border-transparent text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-scan3d-pill`}
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <Icon aria-hidden="true" className="relative z-10 size-3.5" />
                  <span className="relative z-10">{vi ? item.labelVi : item.labelEn}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="sight-surface mt-7 overflow-hidden rounded-2xl border border-border bg-card lg:grid lg:grid-cols-[minmax(0,1.28fr)_minmax(0,0.72fr)] lg:divide-x lg:divide-border/70">
          {/* Left: Live 3D FX Optical Viewport */}
          <div className="bg-[#09090b] p-3 sm:p-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
              {tab === "meal-mesh" && (
                <>
                  <img
                    src="/demo/meal-3d-scan.webp"
                    alt=""
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35"
                  />
                  {/* Friendly frosted top status pill inspired by modern consumer AI */}
                  <div className="pointer-events-none absolute left-1/2 top-3.5 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#18181b]/88 px-4 py-1.5 text-[12.5px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
                    <span className="sight-live-pulse size-2 rounded-full bg-[#A3E635]" />
                    <span>
                      {vi ? "Đang quét thể tích khẩu phần 3D..." : "Analyzing your meal in 3D..."}
                    </span>
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 338"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A3E635" stopOpacity="0" />
                        <stop offset="48%" stopColor="#A3E635" stopOpacity="0.24" />
                        <stop offset="52%" stopColor="#D9F99D" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Soft rounded white optical corner frame */}
                    <path
                      d="M 118 112 V 92 Q 118 76 134 76 H 156 M 444 76 H 466 Q 482 76 482 92 V 112 M 482 272 V 292 Q 482 308 466 308 H 444 M 156 308 H 134 Q 118 308 118 292 V 272"
                      fill="none"
                      stroke="#FAFAFA"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />

                    {/* Subtle dot-matrix grid */}
                    {Array.from({ length: 7 }).map((_, row) =>
                      Array.from({ length: 9 }).map((__, col) => (
                        <circle
                          key={`dot-${row}-${col}`}
                          cx={144 + col * 39}
                          cy={104 + row * 31}
                          r="1.15"
                          fill="#D9F99D"
                          fillOpacity="0.34"
                        />
                      ))
                    )}

                    {/* Gossamer 3D triangulated surface mesh */}
                    {MEAL_EDGES.map(([a, b], idx) => (
                      <line
                        key={`edge-${idx}`}
                        x1={MEAL_VERTICES[a][0]}
                        y1={MEAL_VERTICES[a][1]}
                        x2={MEAL_VERTICES[b][0]}
                        y2={MEAL_VERTICES[b][1]}
                        stroke="#BEF264"
                        strokeOpacity="0.38"
                        strokeWidth="0.95"
                      />
                    ))}

                    {/* Sweeping horizontal 3D laser ribbon */}
                    <g className="sight-3d-scan-beam">
                      <rect x="122" y="168" width="356" height="46" fill={`url(#${uid}-beam)`} />
                      <line
                        x1="122"
                        y1="192"
                        x2="478"
                        y2="192"
                        stroke="#ECFCCB"
                        strokeOpacity="0.85"
                        strokeWidth="1.4"
                      />
                    </g>

                    {/* Hollow dark-centered keypoint anchor nodes + concentric ripples */}
                    {MEAL_KEYPOINTS.map((kp, i) => (
                      <g key={`kp-${i}`}>
                        {kp.ring && (
                          <circle
                            cx={kp.x}
                            cy={kp.y}
                            r="11.5"
                            fill="none"
                            stroke="#BEF264"
                            strokeOpacity="0.55"
                            strokeWidth="1.1"
                            className="sight-3d-node-ripple"
                          />
                        )}
                        <circle
                          cx={kp.x}
                          cy={kp.y}
                          r="4.5"
                          fill="#BEF264"
                          stroke="#09090B"
                          strokeWidth="1.8"
                        />
                      </g>
                    ))}
                  </svg>
                </>
              )}

              {tab === "face-pose" && (
                <>
                  <img
                    src="/demo/clinic-skin.webp"
                    alt=""
                    className="h-full w-full object-contain opacity-92"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70"
                  />
                  <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-2 rounded-full bg-[#18181b]/88 px-3.5 py-1.5 text-[12px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
                    <span className="sight-live-pulse size-2 rounded-full bg-[#38BDF8]" />
                    <span>
                      {vi
                        ? "Lưới mặt 3D · 106 điểm mốc"
                        : "3D Face Mesh · 106-pt alignment"}
                    </span>
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 338"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Soft rounded optical framing corners around centered 9:16 portrait */}
                    <path
                      d="M 204 54 V 38 Q 204 26 216 26 H 232 M 368 26 H 384 Q 396 26 396 38 V 54 M 396 284 V 300 Q 396 312 384 312 H 368 M 232 312 H 216 Q 204 312 204 300 V 284"
                      fill="none"
                      stroke="#E0F2FE"
                      strokeOpacity="0.88"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />

                    {/* Curved 3D Head-Pose Gimbal Visor Arcs */}
                    <path
                      d="M 224 44 Q 304 28 382 48"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 236 294 Q 312 312 380 292"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />

                    {/* Anatomical 3D Profile Silhouette & Ricketts E-Line aligned to clinic-skin.webp */}
                    <path
                      d="M 304 42 Q 300 72 308 88 C 292 118, 266 142, 270 158 Q 276 172 288 178 Q 282 202 286 218 Q 284 242 294 256 Q 302 292 346 304"
                      fill="none"
                      stroke="#7DD3FC"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <line
                      x1="270"
                      y1="158"
                      x2="294"
                      y2="282"
                      stroke="#34D399"
                      strokeOpacity="0.8"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                    />

                    {/* Gossamer 3D UV Cheekbone & Jawline Geodesic Quad-Mesh (InsightFace-style, friendly) */}
                    {[0, 1, 2, 3, 4].map((ri) => {
                      const y0 = 104 + ri * 38
                      return (
                        <path
                          key={`lat-arc-${ri}`}
                          d={`M ${292 + ri * 3} ${y0} Q ${338} ${y0 + 14} ${382} ${y0 - 4}`}
                          fill="none"
                          stroke="#38BDF8"
                          strokeOpacity="0.44"
                          strokeWidth="0.95"
                        />
                      )
                    })}
                    {[0, 1, 2, 3, 4].map((ci) => {
                      const x0 = 298 + ci * 21
                      return (
                        <path
                          key={`lon-arc-${ci}`}
                          d={`M ${x0} ${98 - ci * 2} Q ${x0 + 8} 184 ${x0 - 4} ${266}`}
                          fill="none"
                          stroke="#7DD3FC"
                          strokeOpacity="0.36"
                          strokeWidth="0.9"
                        />
                      )
                    })}
                    {/* Diagonal Delaunay mesh accents */}
                    <path
                      d="M 298 104 L 340 148 L 382 138 M 298 142 L 340 186 L 382 176 M 302 180 L 342 224 L 380 214"
                      fill="none"
                      stroke="#34D399"
                      strokeOpacity="0.28"
                      strokeWidth="0.8"
                    />

                    {/* Soft Eye / Iris Focus Ring aligned to profile eye */}
                    <circle cx="318" cy="78" r="11" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" strokeWidth="1.35" />
                    <circle cx="314" cy="78" r="2.6" fill="#4ADE80" />

                    {/* Micro-landmark constellation dots */}
                    {[
                      [308, 88], [270, 158], [288, 178], [286, 218], [294, 282],
                      [319, 108], [340, 112], [361, 106],
                      [319, 146], [340, 150], [361, 144],
                      [320, 184], [341, 188], [362, 182],
                      [322, 222], [342, 226], [362, 220],
                    ].map(([lx, ly], idx) => (
                      <circle key={`pt-${idx}`} cx={lx} cy={ly} r="1.8" fill="#E0F2FE" />
                    ))}
                  </svg>
                </>
              )}

              {tab === "spatial-map" && (
                <>
                  <img
                    src="/demo/hero-intersection.webp"
                    alt=""
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041014]/80 via-transparent to-black/40"
                  />
                  <div className="pointer-events-none absolute left-1/2 top-3.5 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#18181b]/88 px-4 py-1.5 text-[12.5px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
                    <span className="sight-live-pulse size-2 rounded-full bg-[#34D399]" />
                    <span>
                      {vi
                        ? "Bản đồ không gian Camera 3D · Đo chiều sâu & quỹ đạo"
                        : "3D Spatial Camera Mapping · Live depth & occupancy"}
                    </span>
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 338"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Perspective 3D Ground-Plane Road Mapping Grid (Natix-inspired) */}
                    {[-260, -170, -90, -25, 25, 90, 170, 260].map((offset, i) => (
                      <line
                        key={`ray-${i}`}
                        x1={300 + offset * 0.18}
                        y1={146}
                        x2={300 + offset * 1.35}
                        y2={338}
                        stroke="#34D399"
                        strokeOpacity="0.24"
                        strokeWidth="1"
                      />
                    ))}
                    {[168, 198, 238, 286].map((gy, i) => (
                      <line
                        key={`lat-${i}`}
                        x1={40}
                        y1={gy}
                        x2={560}
                        y2={gy}
                        stroke="#38BDF8"
                        strokeOpacity={0.16 + i * 0.06}
                        strokeWidth="1"
                        strokeDasharray="5 5"
                      />
                    ))}

                    {/* Expanding 3D Spatial LiDAR / Radar Ground Wave */}
                    <path
                      d="M 110 318 Q 300 185 490 318"
                      fill="none"
                      stroke="#34D399"
                      strokeWidth="2.2"
                      className="sight-3d-radar-wave"
                    />

                    {/* 3D Isometric Bounding Prism 1: Vehicle with ground footprint & Z-pillars */}
                    <g>
                      <polygon
                        points="146,246 254,246 272,226 164,226"
                        fill="rgba(56,189,248,0.18)"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                      />
                      <polygon
                        points="146,196 254,196 272,178 164,178"
                        fill="rgba(56,189,248,0.08)"
                        stroke="#7DD3FC"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M146,246 V196 M254,246 V196 M272,226 V178 M164,226 V178"
                        stroke="#38BDF8"
                        strokeOpacity="0.75"
                        strokeWidth="1.2"
                      />
                      {/* Forward trajectory arrow on 3D ground plane */}
                      <path
                        d="M 200 246 L 182 286"
                        stroke="#34D399"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <line x1="208" y1="178" x2="208" y2="152" stroke="#38BDF8" strokeWidth="1.3" />
                      <rect x="138" y="128" width="144" height="24" rx="12" fill="#09090B" fillOpacity="0.9" stroke="#38BDF8" strokeWidth="1.2" />
                      <text x="210" y="144" textAnchor="middle" fill="#F4F4F5" fontSize="11.5" fontWeight="600">
                        {vi ? "Ô tô · 28 km/h · Cách 18m" : "Sedan · 28 km/h · 18m"}
                      </text>
                    </g>

                    {/* 3D Isometric Bounding Prism 2: Pedestrian safety cylinder / prism */}
                    <g>
                      <ellipse
                        cx="422"
                        cy="256"
                        rx="24"
                        ry="10"
                        fill="rgba(52,211,153,0.22)"
                        stroke="#34D399"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="404"
                        y="182"
                        width="36"
                        height="74"
                        rx="8"
                        fill="rgba(52,211,153,0.08)"
                        stroke="#34D399"
                        strokeOpacity="0.75"
                        strokeWidth="1.25"
                        strokeDasharray="4 3"
                      />
                      <line x1="422" y1="182" x2="422" y2="156" stroke="#34D399" strokeWidth="1.3" />
                      <rect x="342" y="132" width="160" height="24" rx="12" fill="#09090B" fillOpacity="0.9" stroke="#34D399" strokeWidth="1.2" />
                      <text x="422" y="148" textAnchor="middle" fill="#F4F4F5" fontSize="11.5" fontWeight="600">
                        {vi ? "Người đi bộ · Vùng ưu tiên" : "Pedestrian · Safe zone"}
                      </text>
                    </g>
                  </svg>
                </>
              )}
            </div>
          </div>

          {/* Right: Structured Spec & Human-Friendly Principles */}
          <div className="flex flex-col justify-between gap-5 p-6">
            <div className="flex flex-col gap-3.5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: activeMeta.accent }}
                />
                {tab === "meal-mesh"
                  ? "RGB-D Point Cloud · Triangulated Mesh"
                  : tab === "face-pose"
                    ? "InsightFace 106-pt · 3D Head Pose"
                    : "Spatial Occupancy · 3D Ground Frustum"}
              </span>

              <h3 className="text-balance text-xl font-medium tracking-[-0.02em] text-foreground">
                {tab === "meal-mesh"
                  ? vi
                    ? "Lưới tam giác 3D & dải quét mềm cho thực phẩm, vật thể, bề mặt"
                    : "Gossamer 3D mesh & laser ribbon for meals, objects, and surfaces"
                  : tab === "face-pose"
                    ? vi
                      ? "Lưới cấu trúc mặt & góc nghiêng 3D thân thiện, không gây áp lực"
                      : "Approachable 3D facial topology & curved head-pose visor"
                    : vi
                      ? "Lưới mặt phẳng 3D & khối lăng trụ không gian theo thời gian thực"
                      : "Perspective 3D ground grid & volumetric spatial prisms"}
              </h3>

              <p className="text-pretty text-[14px] leading-relaxed text-muted-foreground">
                {tab === "meal-mesh"
                  ? vi
                    ? "Thay cho khung chữ nhật thô, SightUI dựng khung bo góc sáng sạch, dải quét mượt trên GPU và các điểm neo rỗng phát sáng nhẹ để người dùng cảm nhận rõ AI đang đo thể tích 3D."
                    : "Replaces harsh rectangles with rounded optical corners, a GPU-composited laser sweep, and hollow pulsing keypoint anchors that communicate volumetric depth effortlessly."
                  : tab === "face-pose"
                    ? vi
                      ? "Lấy cảm hứng từ lưới 106 điểm mốc & góc xoay 3D của InsightFace nhưng loại bỏ hoàn toàn kiểu HUD quân sự rối rắm: nét mảnh bán trong suốt, vòng lấy nét ánh mắt dịu và nhãn ngôn ngữ tự nhiên."
                      : "Distills InsightFace 106-point landmarks and 3D pitch/yaw/roll vectors into calm, hair-thin geodesic curves, soft gaze rings, and reassuring plain-language feedback."
                    : vi
                      ? "Phóng chiếu lưới tọa độ mặt đường 3D, sóng quét không gian và khối hộp 3D có chân đế chiều cao — giúp camera giao thông, robot kho và xe tự hành hiển thị rõ khoảng cách thực."
                      : "Projects a receding 3D ground plane, radial LiDAR wave, and extruded 3D footprints so traffic, fleet, and robotics feeds convey true metric distance at a glance."}
              </p>

              <div className="mt-1 flex flex-col divide-y divide-border/70 border-y border-border/70 text-[13px]">
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <span className="text-muted-foreground">
                    {vi ? "Đầu vào từ thuật toán" : "Algorithm input"}
                  </span>
                  <span className="font-mono text-[11.5px] text-foreground">
                    {tab === "meal-mesh"
                      ? "box + depth_keypoints[]"
                      : tab === "face-pose"
                        ? "landmark_2d_106 + pose[3]"
                        : "box_3d + ground_homography"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-2.5">
                  <span className="text-muted-foreground">
                    {vi ? "Hiệu năng dựng hình" : "Render budget"}
                  </span>
                  <span className="font-mono text-[11.5px] text-[var(--sight-ok)]">
                    60 FPS SVG + CSS Transform
                  </span>
                </div>
              </div>
            </div>

            <Link
              href={activeMeta.href}
              className="inline-flex h-10 w-fit items-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{vi ? activeMeta.ctaVi : activeMeta.ctaEn}</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
