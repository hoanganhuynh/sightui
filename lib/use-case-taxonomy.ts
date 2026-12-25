import type { UseCase } from "@/content/use-cases"

export type TopicId =
  | "retail-fnb"
  | "industrial-field"
  | "health-sports"
  | "security-city"
  | "lifestyle-ar"
  | "automotive-fleet"

export type VisionModeId =
  | "mesh-3d"
  | "laser-contour"
  | "pose-trajectory"
  | "zone-thermal"
  | "ar-spatial"
  | "lidar-corridor"

export type TopicMeta = {
  id: TopicId
  labelEn: string
  shortEn: string
  labelVi: string
  shortVi: string
  descriptionEn: string
  descriptionVi: string
}

export type VisionModeMeta = {
  id: VisionModeId
  labelEn: string
  shortEn: string
  labelVi: string
  shortVi: string
  accent: string
  taglineEn: string
  taglineVi: string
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

export const VISION_MODES: VisionModeMeta[] = [
  {
    id: "laser-contour",
    labelEn: "Laser Scan & Contour Outline",
    shortEn: "Laser & Contour",
    labelVi: "Quét Laser & Viền bề mặt",
    shortVi: "Quét Laser & Viền",
    accent: "#38BDF8",
    taglineEn: "Sweeping optical beam + pixel-hugging defect & micro-surface contour.",
    taglineVi: "Tia quét quang học kết hợp đường viền bám sát vết lỗi, tem mác hoặc tổn thương.",
  },
  {
    id: "mesh-3d",
    labelEn: "3D Grid Mesh & Volume",
    shortEn: "3D Grid Mesh",
    labelVi: "Lưới 3D & Đo thể tích",
    shortVi: "Lưới 3D",
    accent: "#A78BFA",
    taglineEn: "Warped perspective wireframe mesh, depth planes, and architectural rulers.",
    taglineVi: "Lưới không gian 3D biến dạng theo bề mặt vật thể kèm thước đo kích thước/thể tích.",
  },
  {
    id: "pose-trajectory",
    labelEn: "Pose Skeleton & Trajectory Arc",
    shortEn: "Pose & Arc",
    labelVi: "Khung xương & Quỹ đạo",
    shortVi: "Khung xương & Quỹ đạo",
    accent: "#34D399",
    taglineEn: "Articulated joint vectors, live angle protractors, and motion velocity ribbons.",
    taglineVi: "Khớp xương chuyển động, thước đo góc gập khớp và dải quỹ đạo tốc độ thực.",
  },
  {
    id: "zone-thermal",
    labelEn: "Spatial Zone, Flow & Thermal",
    shortEn: "Zone & Thermal",
    labelVi: "Vùng đa giác, Luồng & Nhiệt",
    shortVi: "Vùng & Nhiệt",
    accent: "#FBBF24",
    taglineEn: "Perspective floor polygons, dwell/thermal radar ripples, and crowd flow vectors.",
    taglineVi: "Đa giác khoanh vùng sàn, sóng radar nhiệt độ/mật độ và vector luồng di chuyển.",
  },
  {
    id: "ar-spatial",
    labelEn: "AR Spatial Pointer & Halo",
    shortEn: "AR Spatial",
    labelVi: "Chỉ dẫn AR không gian",
    shortVi: "Chỉ dẫn AR",
    accent: "#60A5FA",
    taglineEn: "Target-locked halo rings, 3D action vectors, and tethered spatial callout pins.",
    taglineVi: "Vòng khóa mục tiêu, mũi tên thao tác AR trực tiếp và ghim chú thích không gian.",
  },
  {
    id: "lidar-corridor",
    labelEn: "Path Corridor & Distance Radar",
    shortEn: "Path Corridor",
    labelVi: "Hành lang tự hành & Cự ly",
    shortVi: "Hành lang & Cự ly",
    accent: "#2DD4BF",
    taglineEn: "Forward clearance trapezoid, animated distance chevrons, and range horizons.",
    taglineVi: "Hành lang di chuyển an toàn phía trước kèm vạch cự ly và mũi tên dẫn hướng.",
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

const SLUG_VISION: Record<string, VisionModeId> = {
  // 3D Grid Mesh & Volume
  "meal-3d-calorie-scan": "mesh-3d",
  "interior-ar-floorplan": "mesh-3d",
  "declutter-space-planner": "mesh-3d",
  "resale-pricing-listing": "mesh-3d",
  "hotel-room-inspection": "mesh-3d",
  "apartment-defect-inspection": "mesh-3d",
  "construction-safety-progress": "mesh-3d",
  "pothole-flood-depth": "mesh-3d",
  "rental-exterior-360-diff": "mesh-3d",

  // Laser Scan & Contour Outline
  "factory-quality-control": "laser-contour",
  "luxury-auth-check": "laser-contour",
  "orchard-crop-doctor": "laser-contour",
  "insurance-60s-claim": "laser-contour",
  "clinic-treatment-tracking": "laser-contour",
  "skin-nail-health-tracker": "laser-contour",
  "drone-solar-inspection": "laser-contour",
  "ecommerce-packing-check": "laser-contour",
  "paper-ledger-ocr": "laser-contour",

  // Pose Skeleton & Trajectory Arc
  "home-gym-coach": "pose-trajectory",
  "physio-rehab-coach": "pose-trajectory",
  "racket-swing-analyzer": "pose-trajectory",
  "sports-ai-referee": "pose-trajectory",
  "vocational-training-coach": "pose-trajectory",
  "presentation-speech-coach": "pose-trajectory",
  "music-instrument-tutor": "pose-trajectory",
  "senior-care-virtual-nurse": "pose-trajectory",
  "pet-health-watch": "pose-trajectory",
  "cabin-drowsy-medical-alert": "pose-trajectory",
  "gesture-gaze-cabin-control": "pose-trajectory",
  "novice-driver-trip-coach": "pose-trajectory",

  // Spatial Zone, Flow & Thermal
  "smart-traffic-signals": "zone-thermal",
  "natural-language-security": "zone-thermal",
  "retail-store-operations": "zone-thermal",
  "fnb-loss-control": "zone-thermal",
  "ev-parking-fire-watch": "zone-thermal",
  "kitchen-hygiene-waste": "zone-thermal",
  "child-pet-cabin-check": "zone-thermal",
  "cabin-comfort-auto-tune": "zone-thermal",
  "sentry-smart-guard": "zone-thermal",
  "valet-garage-guard": "zone-thermal",
  "rideshare-driver-sos": "zone-thermal",
  "rideshare-lost-item-scan": "zone-thermal",
  "crowd-curb-parking-map": "zone-thermal",

  // AR Spatial Pointer & Halo
  "appliance-repair-coach": "ar-spatial",
  "fridge-recipe-waste": "ar-spatial",
  "grocery-health-ar": "ar-spatial",
  "field-voice-site-report": "ar-spatial",
  "ar-tour-guide": "ar-spatial",
  "ai-photo-director": "ar-spatial",
  "kids-living-encyclopedia": "ar-spatial",
  "ai-mirror-stylist": "ar-spatial",
  "lego-boardgame-ar": "ar-spatial",
  "glasses-sign-translation": "ar-spatial",
  "basement-pillar-memory": "ar-spatial",
  "roadtrip-vlog-highlight": "ar-spatial",

  // Path Corridor & Distance Radar
  "warehouse-robot-supervision": "lidar-corridor",
  "fleet-driver-safety": "lidar-corridor",
  "street-privacy-monitoring": "lidar-corridor",
  "predictive-cutin-blindspot": "lidar-corridor",
  "time-gated-traffic-signs": "lidar-corridor",
  "parking-360-narrow-alley": "lidar-corridor",
  "night-fog-vision-boost": "lidar-corridor",
  "auto-crash-reconstruction": "lidar-corridor",
  "ubi-driving-behavior-score": "lidar-corridor",
}

export function getUseCaseTopic(uc: Pick<UseCase, "slug" | "sector">): TopicId {
  return SLUG_TOPIC[uc.slug] ?? (uc.sector === "mobility" ? "automotive-fleet" : "lifestyle-ar")
}

export function getTopicMeta(id: TopicId): TopicMeta {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0]
}

export function getUseCaseVisionMode(uc: Pick<UseCase, "slug">): VisionModeId {
  return SLUG_VISION[uc.slug] ?? "zone-thermal"
}

export function getVisionModeMeta(id: VisionModeId): VisionModeMeta {
  return VISION_MODES.find((m) => m.id === id) ?? VISION_MODES[0]
}
