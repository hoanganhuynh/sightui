/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { AdaptiveVisionThumbPreview } from "@/components/site/adaptive-vision-overlay"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { VISION_MODES, type VisionModeId } from "@/lib/use-case-taxonomy"
import { useLang } from "@/lib/i18n"

const SHOWCASE_MEDIA: Record<
  VisionModeId,
  { image: string; href: string; caseEn: string; caseVi: string }
> = {
  "laser-contour": {
    image: "/demo/factory-qc.webp",
    href: "/use-cases/factory-quality-control",
    caseEn: "Factory Conveyor QC",
    caseVi: "Soi lỗi băng chuyền",
  },
  "mesh-3d": {
    image: "/demo/meal-3d-scan.webp",
    href: "/use-cases/meal-3d-calorie-scan",
    caseEn: "3D Volume & Floorplan",
    caseVi: "Quét 3D thể tích & mặt bằng",
  },
  "pose-trajectory": {
    image: "/demo/racket-swing.webp",
    href: "/use-cases/racket-swing-analyzer",
    caseEn: "Swing & Rehab Angles",
    caseVi: "Khớp xương & quỹ đạo",
  },
  "zone-thermal": {
    image: "/demo/parking-ev.webp",
    href: "/use-cases/ev-parking-fire-watch",
    caseEn: "Thermal & Crowd Flow",
    caseVi: "Vùng nhiệt & luồng khách",
  },
  "ar-spatial": {
    image: "/demo/repair-appliance.webp",
    href: "/use-cases/appliance-repair-coach",
    caseEn: "AR Repair & Guidance",
    caseVi: "Chỉ tay sửa chữa AR",
  },
  "lidar-corridor": {
    image: "/demo/warehouse-robot.webp",
    href: "/use-cases/warehouse-robot-supervision",
    caseEn: "Robot & ADAS Corridor",
    caseVi: "Hành lang tự hành & ADAS",
  },
}

export function AdaptiveVisionShowcase() {
  const lang = useLang()
  const vi = lang === "vi"

  return (
    <section className="w-full px-4 py-14 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <h2 className="text-balance text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[32px]">
            {vi
              ? " Vượt xa khung chữ nhật — UI tự biến hình theo từng ngữ cảnh camera"
              : "Beyond bounding boxes — vision UI that adapts to every scene"}
            <sup className="ml-1.5 font-mono text-[14px] font-medium text-muted-foreground">
              6
            </sup>
          </h2>
          <p className="mt-1.5 text-pretty text-[15px] text-muted-foreground">
            {vi
              ? "Khoanh khung thường thì camera nào cũng làm được. SightUI kết hợp quét laser, lưới 3D, đường viền bề mặt, góc khớp xương, vùng nhiệt và mũi tên AR trực quan theo đúng bài toán thực tế."
              : "Plain rectangles look generic. SightUI adapts its live visual layer — laser sweeps, 3D surface meshes, contour outlines, joint protractors, thermal zones, and spatial AR vectors — to match the decision."}
          </p>
        </div>
        <Link
          href="/use-cases"
          className="shrink-0 text-[13px] font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
        >
          {vi ? "Khám phá theo chủ đề →" : "Explore by topic →"}
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {VISION_MODES.map((m) => {
          const sample = SHOWCASE_MEDIA[m.id]
          return (
            <Link
              key={m.id}
              href={sample.href}
              className="group flex flex-col gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] border border-border/70 bg-[#09090b]">
                <img
                  src={sample.image}
                  alt=""
                  className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />
                <AdaptiveVisionThumbPreview mode={m.id} className="opacity-95" />
                <FeedSafeFrame compact />
                <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/80 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-zinc-100 ring-1 ring-white/15 backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: m.accent }}
                  />
                  {vi ? m.shortVi : m.shortEn}
                </span>
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 truncate font-mono text-[10.5px] text-zinc-200">
                  {vi ? sample.caseVi : sample.caseEn}
                </span>
              </div>

              <div className="flex flex-col gap-1 px-0.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-[14px] font-semibold tracking-[-0.02em] text-foreground">
                    {vi ? m.labelVi : m.labelEn}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>
                <p className="line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  {vi ? m.taglineVi : m.taglineEn}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
