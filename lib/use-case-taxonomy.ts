import type { UseCase } from "@/content/use-cases"

export type TopicId =
  | "retail-fnb"
  | "industrial-field"
  | "health-sports"
  | "security-city"
  | "lifestyle-ar"
  | "automotive-fleet"

export type TopicMeta = {
  id: TopicId
  labelEn: string
  shortEn: string
  labelVi: string
  shortVi: string
  descriptionEn: string
  descriptionVi: string
}

export const TOPICS: TopicMeta[] = [
  {
    id: "retail-fnb",
    labelEn: "Retail, F&B & Warehouse",
    shortEn: "Retail & F&B",
    labelVi: "Bán lẻ, F&B & Kho vận",
    shortVi: "Bán lẻ & F&B",
    descriptionEn: "POS loss prevention, queue flow, packing verification, and shelf intelligence.",
    descriptionVi: "Chống thất thoát quầy pha chế, luồng khách, đóng gói đơn hàng và kệ siêu thị.",
  },
  {
    id: "industrial-field",
    labelEn: "Factory, Construction & Field",
    shortEn: "Factory & Field",
    labelVi: "Nhà máy, Công trường & Bảo trì",
    shortVi: "Nhà máy & Bảo trì",
    descriptionEn: "Conveyor defect scanning, BIM site safety, drone inspection, and guided repair.",
    descriptionVi: "Soi lỗi băng chuyền, an toàn công trường BIM, drone pin mặt trời và sửa chữa AR.",
  },
  {
    id: "health-sports",
    labelEn: "Health, Sports & Care",
    shortEn: "Health & Sports",
    labelVi: "Y tế, Thể thao & Chăm sóc",
    shortVi: "Y tế & Thể thao",
    descriptionEn: "Biomechanics, rehab joint angles, swing trajectories, elder care, and clinical tracking.",
    descriptionVi: "Đo góc khớp vật lý trị liệu, quỹ đạo thể thao, điều dưỡng người cao tuổi và da liễu.",
  },
  {
    id: "security-city",
    labelEn: "Security, Building & Smart City",
    shortEn: "Security & City",
    labelVi: "An ninh, Tòa nhà & Đô thị",
    shortVi: "An ninh & Đô thị",
    descriptionEn: "Context-aware perimeter search, traffic signal control, EV thermal watch, and redaction.",
    descriptionVi: "Giám sát hiểu ngữ cảnh, điều tiết đèn giao thông, phòng cháy trạm sạc và che danh tính.",
  },
  {
    id: "lifestyle-ar",
    labelEn: "Daily Life, Learning & AR",
    shortEn: "Daily Life & AR",
    labelVi: "Đời sống, Học tập & AR",
    shortVi: "Đời sống & AR",
    descriptionEn: "Smart home kitchen, space planning, hands-on tutoring, travel AR, and family discovery.",
    descriptionVi: "Tủ lạnh thông minh, tối ưu không gian, gia sư thực hành, du lịch AR và khám phá.",
  },
  {
    id: "automotive-fleet",
    labelEn: "Driving, Cabin & Fleet",
    shortEn: "Driving & Fleet",
    labelVi: "Ô tô, Cabin & Đội xe",
    shortVi: "Ô tô & Đội xe",
    descriptionEn: "Road hazard prediction, cabin wellness, smart sentry, and instant insurance claims.",
    descriptionVi: "Cảnh báo va chạm sớm, an toàn trong cabin, vệ sĩ đỗ xe và giám định bảo hiểm 60 giây.",
  },
]

const SLUG_TOPIC: Record<string, TopicId> = {
  // Retail, F&B & Warehouse
  "retail-store-operations": "retail-fnb",
  "fnb-loss-control": "retail-fnb",
  "ecommerce-packing-check": "retail-fnb",
  "kitchen-hygiene-waste": "retail-fnb",
  "grocery-health-ar": "retail-fnb",
  "resale-pricing-listing": "retail-fnb",
  "luxury-auth-check": "retail-fnb",
  "paper-ledger-ocr": "retail-fnb",
  "warehouse-robot-supervision": "retail-fnb",

  // Factory, Construction & Field
  "factory-quality-control": "industrial-field",
  "construction-safety-progress": "industrial-field",
  "appliance-repair-coach": "industrial-field",
  "apartment-defect-inspection": "industrial-field",
  "field-voice-site-report": "industrial-field",
  "interior-ar-floorplan": "industrial-field",
  "drone-solar-inspection": "industrial-field",

  // Health, Sports & Care
  "senior-care-virtual-nurse": "health-sports",
  "pet-health-watch": "health-sports",
  "sports-ai-referee": "health-sports",
  "physio-rehab-coach": "health-sports",
  "clinic-treatment-tracking": "health-sports",
  "home-gym-coach": "health-sports",
  "racket-swing-analyzer": "health-sports",
  "meal-3d-calorie-scan": "health-sports",
  "skin-nail-health-tracker": "health-sports",

  // Security, Building & Smart City
  "smart-traffic-signals": "security-city",
  "natural-language-security": "security-city",
  "ev-parking-fire-watch": "security-city",
  "street-privacy-monitoring": "security-city",
  "hotel-room-inspection": "security-city",

  // Daily Life, Learning & AR
  "vocational-training-coach": "lifestyle-ar",
  "orchard-crop-doctor": "lifestyle-ar",
  "fridge-recipe-waste": "lifestyle-ar",
  "declutter-space-planner": "lifestyle-ar",
  "presentation-speech-coach": "lifestyle-ar",
  "music-instrument-tutor": "lifestyle-ar",
  "ar-tour-guide": "lifestyle-ar",
  "ai-photo-director": "lifestyle-ar",
  "kids-living-encyclopedia": "lifestyle-ar",
  "ai-mirror-stylist": "lifestyle-ar",
  "lego-boardgame-ar": "lifestyle-ar",
  "glasses-sign-translation": "lifestyle-ar",
}

export type UiPatternId =
  | "triage"
  | "checklist"
  | "vlm-answer"
  | "supervise"
  | "glance"
  | "redact"

export type UiPatternMeta = {
  id: UiPatternId
  labelEn: string
  shortEn: string
  labelVi: string
  shortVi: string
  accent: string
}

export const UI_PATTERNS: UiPatternMeta[] = [
  {
    id: "triage",
    labelEn: "Incident & Triage Alert",
    shortEn: "Triage HUD",
    labelVi: "Cảnh báo & Điều phối",
    shortVi: "Cảnh báo AI",
    accent: "#38BDF8",
  },
  {
    id: "checklist",
    labelEn: "Guided Capture & Checklist",
    shortEn: "Step Checklist",
    labelVi: "Khung dẫn & Checklist",
    shortVi: "Checklist",
    accent: "#4ADE80",
  },
  {
    id: "vlm-answer",
    labelEn: "VLM Scene Summary & Q&A",
    shortEn: "VLM Summary",
    labelVi: "Tóm tắt & Hỏi đáp VLM",
    shortVi: "Hỏi đáp VLM",
    accent: "#A78BFA",
  },
  {
    id: "supervise",
    labelEn: "Human-in-the-Loop Approval",
    shortEn: "Operator Loop",
    labelVi: "Giám sát & Phê duyệt",
    shortVi: "Phê duyệt",
    accent: "#2DD4BF",
  },
  {
    id: "glance",
    labelEn: "Hands-Free Glance Cue",
    shortEn: "Glance HUD",
    labelVi: "HUD Liếc Nhanh",
    shortVi: "HUD Liếc",
    accent: "#FBBF24",
  },
  {
    id: "redact",
    labelEn: "Privacy Redact & Audit Log",
    shortEn: "Redact & Log",
    labelVi: "Ẩn danh & Nhật ký",
    shortVi: "Ẩn danh",
    accent: "#F472B6",
  },
]

export function getUseCaseUiPattern(uc: Pick<UseCase, "scene">): UiPatternId {
  switch (uc.scene.type) {
    case "capture":
      return "checklist"
    case "answer":
      return "vlm-answer"
    case "machine":
      return "supervise"
    case "glance":
      return "glance"
    case "privacy":
    case "events":
      return "redact"
    default:
      return "triage"
  }
}

export function getUiPatternMeta(id: UiPatternId): UiPatternMeta {
  return UI_PATTERNS.find((p) => p.id === id) ?? UI_PATTERNS[0]
}

export function getUseCaseTopic(uc: Pick<UseCase, "slug" | "sector">): TopicId {
  return SLUG_TOPIC[uc.slug] ?? (uc.sector === "mobility" ? "automotive-fleet" : "lifestyle-ar")
}

export function getTopicMeta(id: TopicId): TopicMeta {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0]
}
