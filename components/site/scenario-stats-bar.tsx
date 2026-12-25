"use client"

import {
  Activity,
  AlertTriangle,
  Award,
  BadgeCheck,
  Boxes,
  Car,
  ChefHat,
  Clock3,
  Coffee,
  Coins,
  Dumbbell,
  Flame,
  FlaskConical,
  Gauge,
  MapPin,
  ScanEye,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Trophy,
  UserCheck,
  Zap,
} from "lucide-react"
import { isDetectedAnomaly } from "@/components/site/object-icon"
import { useLang } from "@/lib/i18n"
import type { Detection } from "@/registry/sightui/lib/sightui"

export type StatIconKind =
  | "scan"
  | "check"
  | "shield-ok"
  | "alert"
  | "critical"
  | "zap"
  | "speed"
  | "user"
  | "cart"
  | "boxes"
  | "clock"
  | "flame"
  | "coins"
  | "chef"
  | "flask"
  | "dumbbell"
  | "trophy"
  | "activity"
  | "map"
  | "coffee"
  | "car"
  | "award"

type StatCell = {
  icon: StatIconKind
  labelEn: string
  labelVi: string
  value: string
  subEn?: string
  subVi?: string
  tone?: "default" | "ok" | "warn" | "critical"
}

function StatCellIcon({ kind, className }: { kind: StatIconKind; className?: string }) {
  const p = { "aria-hidden": true as const, className }
  switch (kind) {
    case "scan":
      return <ScanEye {...p} />
    case "check":
      return <BadgeCheck {...p} />
    case "shield-ok":
      return <ShieldCheck {...p} />
    case "alert":
      return <AlertTriangle {...p} />
    case "critical":
      return <ShieldAlert {...p} />
    case "zap":
      return <Zap {...p} />
    case "speed":
      return <Gauge {...p} />
    case "user":
      return <UserCheck {...p} />
    case "cart":
      return <ShoppingCart {...p} />
    case "boxes":
      return <Boxes {...p} />
    case "clock":
      return <Clock3 {...p} />
    case "flame":
      return <Flame {...p} />
    case "coins":
      return <Coins {...p} />
    case "chef":
      return <ChefHat {...p} />
    case "flask":
      return <FlaskConical {...p} />
    case "dumbbell":
      return <Dumbbell {...p} />
    case "trophy":
      return <Trophy {...p} />
    case "activity":
      return <Activity {...p} />
    case "map":
      return <MapPin {...p} />
    case "coffee":
      return <Coffee {...p} />
    case "car":
      return <Car {...p} />
    case "award":
      return <Award {...p} />
  }
}

const SCENARIO_KPI_PRESETS: Record<string, StatCell[]> = {
  "factory-quality-control": [
    { icon: "scan", labelEn: "INSPECTED", labelVi: "ĐÃ KIỂM TRA", value: "1,428", subEn: "units", subVi: "chai" },
    { icon: "check", labelEn: "VERIFIED OK", labelVi: "ĐẠT CHUẨN", value: "1,425", subEn: "99.8%", subVi: "99.8%", tone: "ok" },
    { icon: "alert", labelEn: "UNCAPPED", labelVi: "LỖI THIẾU NẮP", value: "3", subEn: "st.3 reject", subVi: "gạt trạm 3", tone: "warn" },
    { icon: "speed", labelEn: "LINE SPEED", labelVi: "TỐC ĐỘ CHUYỀN", value: "120", subEn: "units/min", subVi: "chai/phút" },
  ],
  "retail-store-operations": [
    { icon: "user", labelEn: "ON DUTY", labelVi: "TRỰC QUẦY 2", value: "Minh #04", subEn: "3h 42m", subVi: "3g 42p", tone: "ok" },
    { icon: "cart", labelEn: "POS SCANNED", labelVi: "ĐÃ QUÉT POS", value: "9 / 10", subEn: "2 carts", subVi: "2 khách" },
    { icon: "alert", labelEn: "MISSED SCAN", labelVi: "SÓT DƯỚI GIỎ", value: "1", subEn: "Cart B", subVi: "Xe Khách B", tone: "warn" },
    { icon: "clock", labelEn: "QUEUE DENSITY", labelVi: "MẬT ĐỘ QUẦY", value: "85%", subEn: "4 waiting", subVi: "4 khách chờ", tone: "warn" },
  ],
  "construction-safety-progress": [
    { icon: "user", labelEn: "ACTIVE CREW", labelVi: "QUÂN SỐ CA", value: "18", subEn: "FaceID", subVi: "FaceID" },
    { icon: "zap", labelEn: "PRODUCTIVITY", labelVi: "HIỆU SUẤT", value: "93%", subEn: "+8% shift", subVi: "+8% ca", tone: "ok" },
    { icon: "shield-ok", labelEn: "SAFETY SCORE", labelVi: "ĐIỂM AN TOÀN", value: "84/100", subEn: "1 alert", subVi: "1 cảnh báo", tone: "warn" },
    { icon: "boxes", labelEn: "BIM PROGRESS", labelVi: "TIẾN ĐỘ BIM", value: "78%", subEn: "L5 Slab", subVi: "Sàn T5" },
  ],
  "warehouse-robot-supervision": [
    { icon: "boxes", labelEn: "RACK SCANNED", labelVi: "ĐÃ QUÉT KỆ", value: "112", subEn: "cartons", subVi: "thùng", tone: "ok" },
    { icon: "scan", labelEn: "L-12 / R-12", labelVi: "KỆ L-12 / R-12", value: "48 / 64", subEn: "2 SKUs", subVi: "2 mã hàng" },
    { icon: "user", labelEn: "STAFF AHEAD", labelVi: "NHÂN SỰ LỐI 12", value: "Huy #204", subEn: "Shift A", subVi: "Ca Sáng", tone: "ok" },
    { icon: "map", labelEn: "SLAM MAP", labelVi: "BẢN ĐỒ SLAM", value: "4.2 m", subEn: "clear", subVi: "an toàn" },
  ],
  "ecommerce-packing-check": [
    { icon: "scan", labelEn: "WAYBILL", labelVi: "MÃ VẬN ĐƠN", value: "#88412", subEn: "clip 15s", subVi: "clip 15s" },
    { icon: "boxes", labelEn: "IN CARTON", labelVi: "ĐÃ BỎ HỘP", value: "2 / 3", subEn: "verified", subVi: "khớp đơn", tone: "ok" },
    { icon: "alert", labelEn: "MISSING", labelVi: "CÒN THIẾU", value: "1", subEn: "tote gift", subVi: "quà tote", tone: "warn" },
    { icon: "clock", labelEn: "PACK PACE", labelVi: "TỐC ĐỘ ĐÓNG", value: "18s", subEn: "per order", subVi: "/ đơn" },
  ],
  "fnb-loss-control": [
    { icon: "coffee", labelEn: "CUPS MADE", labelVi: "LY ĐÃ PHA", value: "142", subEn: "shift", subVi: "trong ca" },
    { icon: "check", labelEn: "POS MATCHED", labelVi: "KHỚP BILL POS", value: "140", subEn: "98.6%", subVi: "98.6%", tone: "ok" },
    { icon: "alert", labelEn: "UNBILLED", labelVi: "LỆCH HÓA ĐƠN", value: "2", subEn: "clip saved", subVi: "đã cắt clip", tone: "warn" },
    { icon: "clock", labelEn: "TABLE TURN", labelVi: "CHỜ DỌN BÀN", value: "3m 10s", subEn: "Table 04", subVi: "Bàn 04" },
  ],
  "ev-parking-fire-watch": [
    { icon: "car", labelEn: "EV CAR BAY A", labelVi: "Ô TÔ KHOANG A", value: "34°C", subEn: "normal", subVi: "an toàn", tone: "ok" },
    { icon: "scan", labelEn: "IR THERMAL", labelVi: "CAMERA NHIỆT", value: "24", subEn: "bays live", subVi: "khoang sạc" },
    { icon: "flame", labelEn: "SCOOTER #12", labelVi: "PIN SCOOTER #12", value: "62→78°C", subEn: "pre-fire→cut", subVi: "nóng ngầm→cháy", tone: "critical" },
    { icon: "zap", labelEn: "BREAKER CUT", labelVi: "NGẮT TỰ ĐỘNG", value: "0.4s", subEn: "isolated", subVi: "đã khóa điện", tone: "ok" },
  ],
  "smart-traffic-signals": [
    { icon: "car", labelEn: "FLOW RATE", labelVi: "LƯU LƯỢNG NÚT", value: "46", subEn: "veh/min", subVi: "xe/phút" },
    { icon: "clock", labelEn: "GREEN EXTEND", labelVi: "ƯU TIÊN ĐÈN", value: "+15s", subEn: "E-W lane", subVi: "Đông-Tây", tone: "ok" },
    { icon: "user", labelEn: "CROSSWALK", labelVi: "NGƯỜI QUA ĐƯỜNG", value: "2", subEn: "active", subVi: "đang sang", tone: "warn" },
    { icon: "zap", labelEn: "WAIT DROP", labelVi: "GIẢM ÙN CHỜ", value: "-28%", subEn: "vs fixed", subVi: "so chu kỳ cố định", tone: "ok" },
  ],
  "hotel-room-inspection": [
    { icon: "coffee", labelEn: "MINIBAR LEFT", labelVi: "MINIBAR CÒN", value: "6 / 10", subEn: "4 consumed", subVi: "đã uống 4", tone: "warn" },
    { icon: "coins", labelEn: "MINIBAR BILL", labelVi: "TIỀN MINIBAR", value: "+185k₫", subEn: "2 beer·2 soda", subVi: "2 bia·2 nước", tone: "warn" },
    { icon: "alert", labelEn: "LEFT ITEMS", labelVi: "ĐỒ ĐỂ QUÊN", value: "2", subEn: "cord + paper", subVi: "sạc + tờ giấy", tone: "warn" },
    { icon: "check", labelEn: "AUTO REFUND", labelVi: "HOÀN CỌC NGAY", value: "815k₫", subEn: "of 1,000k₫", subVi: "/ 1.000k₫", tone: "ok" },
  ],
  "fridge-recipe-waste": [
    { icon: "boxes", labelEn: "INGREDIENTS", labelVi: "NGUYÊN LIỆU", value: "A+B+C", subEn: "3 shelves", subVi: "3 ngăn tủ", tone: "ok" },
    { icon: "clock", labelEn: "USE IN 24H", labelVi: "CẦN NẤU GẤP", value: "Spinach", subVi: "Cải bó xôi", subEn: "priority #1", tone: "warn" },
    { icon: "chef", labelEn: "BEST RECIPE", labelVi: "MÓN GHÉP RA", value: "12 min", subEn: "340 kcal", subVi: "340 kcal", tone: "ok" },
    { icon: "check", labelEn: "WASTE SAVED", labelVi: "CHỐNG LÃNG PHÍ", value: "100%", subEn: "24g protein", subVi: "24g đạm", tone: "ok" },
  ],
  "luxury-auth-check": [
    { icon: "award", labelEn: "BRAND OCR", labelVi: "THƯƠNG HIỆU", value: "SOHN", subEn: "debossed", subVi: "dập chìm", tone: "ok" },
    { icon: "scan", labelEn: "FONT KERNING", labelVi: "CHỮ & ĐỘ SÂU", value: "98.8%", subEn: "S·O·H·N", subVi: "khớp mẫu gốc", tone: "ok" },
    { icon: "check", labelEn: "GRAIN · STITCH", labelVi: "VÂN DA & CHỈ", value: "9.2 SPI", subEn: "18° slant", subVi: "nghiêng 18°", tone: "ok" },
    { icon: "shield-ok", labelEn: "AUTH VERDICT", labelVi: "KẾT LUẬN", value: "98.6%", subEn: "authentic", subVi: "chính hãng", tone: "ok" },
  ],
  "grocery-health-ar": [
    { icon: "flask", labelEn: "JARS SCANNED", labelVi: "HŨ ĐÃ SOI", value: "4", subEn: "OCR live", subVi: "bóc thành phần" },
    { icon: "shield-ok", labelEn: "SAFE MATCH", labelVi: "PHÙ HỢP HỒ SƠ", value: "2", subEn: "2g sugar", subVi: "2g đường", tone: "ok" },
    { icon: "critical", labelEn: "ALLERGEN", labelVi: "CẢNH BÁO ĐỎ", value: "1", subEn: "peanut·18g", subVi: "đậu phộng·18g", tone: "critical" },
    { icon: "alert", labelEn: "HIGH SODIUM", labelVi: "MUỐI CAO", value: "680mg", subEn: "1 jar", subVi: "1 hũ kem", tone: "warn" },
  ],
  "home-gym-coach": [
    { icon: "check", labelEn: "FORM SCORE", labelVi: "ĐIỂM TƯ THẾ", value: "91/100", subEn: "goblet 16kg", subVi: "ôm tạ 16kg", tone: "ok" },
    { icon: "dumbbell", labelEn: "REP COUNT", labelVi: "SỐ REP HIỆP 3", value: "8 / 12", subEn: "88° depth", subVi: "sâu 88°", tone: "ok" },
    { icon: "speed", labelEn: "VELOCITY", labelVi: "TỐC ĐỘ NÂNG", value: "0.64", subEn: "m/s VBT", subVi: "m/s VBT" },
    { icon: "zap", labelEn: "FORCE · POWER", labelVi: "LỰC · CÔNG SUẤT", value: "284 N", subEn: "245 W", subVi: "245 W", tone: "ok" },
  ],
  "insurance-60s-claim": [
    { icon: "alert", labelEn: "SEVERITY", labelVi: "MỨC ĐỘ HƯ HẠI", value: "Lv 2/5", subEn: "18cm dent", subVi: "móp cản 18cm", tone: "warn" },
    { icon: "car", labelEn: "REPAIR COST", labelVi: "TỔNG THIỆT HẠI", value: "4.25M₫", subEn: "panel+paint", subVi: "gò + sơn 3 lớp", tone: "warn" },
    { icon: "coins", labelEn: "DEDUCTIBLE", labelVi: "MIỄN THƯỜNG", value: "-500k₫", subEn: "policy", subVi: "theo HĐ" },
    { icon: "check", labelEn: "INSTANT PAY", labelVi: "DUYỆT CHI TRẢ", value: "3.75M₫", subEn: "60s payout", subVi: "giải ngân 60s", tone: "ok" },
  ],
  "sports-ai-referee": [
    { icon: "speed", labelEn: "BALL SPEED", labelVi: "TỐC ĐỘ BÓNG", value: "68", subEn: "km/h arc", subVi: "km/h quỹ đạo", tone: "ok" },
    { icon: "critical", labelEn: "LINE CALL", labelVi: "PHÁN QUYẾT BIÊN", value: "OUT", subEn: "+2.4 cm", subVi: "ngoài 2.4cm", tone: "critical" },
    { icon: "activity", labelEn: "POSE TRACK", labelVi: "KHUNG XƯƠNG VĐV", value: "2 / 2", subEn: "skeleton", subVi: "dạng que", tone: "ok" },
    { icon: "trophy", labelEn: "LIVE SCORE", labelVi: "TỶ SỐ SÂN", value: "9 – 7", subEn: "18-shot clip", subVi: "clip 18 chạm" },
  ],
  "physio-rehab-coach": [
    { icon: "activity", labelEn: "KNEE ROM", labelVi: "GÓC DUỖI GỐI", value: "166°", subEn: "goal 165°", subVi: "mục tiêu 165°", tone: "ok" },
    { icon: "speed", labelEn: "ANGULAR VEL", labelVi: "TỐC ĐỘ DUỖI", value: "42°/s", subEn: "smooth", subVi: "êm, đều" },
    { icon: "clock", labelEn: "PEAK HOLD", labelVi: "GIỮ ĐỈNH DUỖI", value: "2.4s", subEn: "rep 6/10", subVi: "lần 6/10", tone: "ok" },
    { icon: "check", labelEn: "SYMMETRY", labelVi: "ĐỘ CÂN XỨNG", value: "94%", subEn: "vs right leg", subVi: "so chân lành", tone: "ok" },
  ],
}

const TONE_CLASS: Record<NonNullable<StatCell["tone"]>, string> = {
  default: "text-foreground",
  ok: "text-[var(--sight-ok)]",
  warn: "text-[var(--sight-warning)]",
  critical: "text-[var(--sight-critical)]",
}

const ICON_TILE_CLASS: Record<NonNullable<StatCell["tone"]>, string> = {
  default: "border-border bg-card text-[var(--sight-active)]",
  ok: "border-emerald-500/30 bg-emerald-500/10 text-[var(--sight-ok)]",
  warn: "border-[var(--sight-warning)]/35 bg-amber-500/10 text-[var(--sight-warning)]",
  critical: "border-[var(--sight-critical)]/35 bg-red-500/10 text-[var(--sight-critical)]",
}

/**
 * Compact 1-row live telemetry & statistics bar placed directly beneath the camera feed.
 */
export function ScenarioBottomStatsBar({
  slug,
  detections,
}: {
  slug: string
  detections: Detection[]
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const preset = SCENARIO_KPI_PRESETS[slug]

  const cells: StatCell[] =
    preset ??
    (() => {
      const count = detections.length
      const anomalies = detections.filter((d) => isDetectedAnomaly(d.label)).length
      const avgConf =
        count > 0
          ? Math.round((detections.reduce((s, d) => s + d.confidence, 0) / count) * 100)
          : 96
      return [
        {
          icon: "scan",
          labelEn: "ACTIVE TARGETS",
          labelVi: "ĐANG THEO DÕI",
          value: String(count),
          subEn: "live",
          subVi: "trực tiếp",
        },
        {
          icon: "check",
          labelEn: "AVG CONFIDENCE",
          labelVi: "ĐỘ TIN CẬY TB",
          value: `${avgConf}%`,
          subEn: "verified",
          subVi: "ổn định",
          tone: "ok",
        },
        {
          icon: anomalies > 0 ? "alert" : "shield-ok",
          labelEn: "ANOMALIES",
          labelVi: "CẢNH BÁO / LỖI",
          value: String(anomalies),
          subEn: anomalies > 0 ? "flagged" : "clear",
          subVi: anomalies > 0 ? "cần xử lý" : "bình thường",
          tone: anomalies > 0 ? "warn" : "ok",
        },
        {
          icon: "zap",
          labelEn: "UI LATENCY",
          labelVi: "TỐC ĐỘ XỬ LÝ",
          value: "12 FPS",
          subEn: "18ms",
          subVi: "18ms",
        },
      ]
    })()

  return (
    <div
      data-bottom-stats=""
      className="grid grid-cols-2 divide-border/80 overflow-hidden rounded-xl border border-border bg-card text-xs sm:grid-cols-4 sm:divide-x"
    >
      {cells.map((c, idx) => {
        const tone = c.tone ?? "default"
        return (
          <div
            key={c.labelEn}
            className={`flex items-center gap-2.5 px-3 py-2.5 ${
              idx >= 2 ? "border-t border-border/80 sm:border-t-0" : ""
            } ${idx % 2 === 1 ? "border-l border-border/80 sm:border-l-0" : ""}`}
          >
            <span
              className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg border ${ICON_TILE_CLASS[tone]}`}
            >
              <StatCellIcon kind={c.icon} className="size-3.5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-[11px] font-medium text-muted-foreground">
                {vi ? c.labelVi : c.labelEn}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span
                  className={`font-mono text-[14px] font-semibold tabular-nums ${TONE_CLASS[tone]}`}
                >
                  {c.value}
                </span>
                {(c.subVi || c.subEn) && (
                  <span className="truncate text-[12px] text-muted-foreground">
                    {vi ? c.subVi : c.subEn}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
