"use client"

import {
  Activity,
  Blocks,
  Bug,
  Cat,
  Coffee,
  DoorOpen,
  Dumbbell,
  FileText,
  Gift,
  Music,
  Shirt,
  ShoppingBag,
  Soup,
  Trophy,
  UserCheck,
  Wrench,
} from "lucide-react"
import {
  BicycleIcon as Bike,
  RobotIcon as Bot,
  BoundingCuboidIcon as Box,
  CameraIcon as Camera,
  CarIcon as Car,
  FireIcon as Flame,
  HelmetIcon as HardHat,
  PlantIcon as Leaf,
  MeasureIcon as Ruler,
  DetectionFrameIcon as Scan,
  PhoneCameraIcon as Smartphone,
  TruckIcon as Truck,
} from "@/registry/sightui/icons"

const ANOMALY_TEXT_RE =
  /(missing|missed|unscanned|low stock|bỏ sót|chưa quét|chưa bỏ|thiếu|uncapped|no cap|defect|lỗi|fault|crack|nứt|dent|móp|scratch|scuff|pothole|eyes closed|nodding|cutting in|leaning in|touching handle|left-behind|smudged|restricted now|xước|leak|rò|sparks|tia lửa|hot-work|fire|cháy|alert|bare hand|damp|ẩm|ố|peanut|allergen|18g sugar|680mg|cook in 24h|use today|forgotten|OUT )/i

export function isDetectedAnomaly(text: string): boolean {
  return ANOMALY_TEXT_RE.test(text)
}

export type DetectedItemKind =
  | "shirt"
  | "phone"
  | "gift"
  | "bag"
  | "blocks"
  | "box"
  | "coffee"
  | "soup"
  | "bike"
  | "truck"
  | "car"
  | "flame"
  | "wrench"
  | "bot"
  | "camera"
  | "cat"
  | "bug"
  | "leaf"
  | "doc"
  | "door"
  | "ruler"
  | "dumbbell"
  | "music"
  | "trophy"
  | "activity"
  | "hardhat"
  | "user"
  | "scan"

export function resolveDetectedItemKind(text: string): DetectedItemKind {
  const s = text.toLowerCase()
  if (/(t-shirt|shirt|áo|coat|overshirt|quần|trouser|sneaker|giày|shoe|outfit|trang phục|găng|glove(?!box))/.test(s)) {
    return "shirt"
  }
  if (/(phone case|clear case|iphone|phone|ốp lưng|điện thoại|charger|sạc|tablet|pos\b|màn hình|screen|cable)/.test(s)) {
    return "phone"
  }
  if (/(gift|quà|tặng)/.test(s)) {
    return "gift"
  }
  if (/(tote|túi|bag|cart|basket|items|giỏ|xe đẩy|suitcase|ví|wallet|leather|da\b|stitch|đường chỉ|buckle|khóa|brand|sohn|clasp)/.test(s)) {
    return "bag"
  }
  if (/(chess|cờ|pawn|tốt|knight|mã|boardgame|fen\b|brick|lego|mảnh)/.test(s)) {
    return "blocks"
  }
  if (/(parcel|box|hộp|thùng|carton|pallet|bin\b|crate|tray|khay|kệ|shelf|tủ|closet|ngăn)/.test(s)) {
    return "box"
  }
  if (/(cup|ly\b|cốc|drink|coffee|cà phê|latte|pitcher|ca đánh sữa|bottle|chai|\bcap\b|nắp|jar\b|sauce|nước|minibar|milk)/.test(s)) {
    return "coffee"
  }
  if (/(bowl|tô\b|phở|noodle|brisket|broth|meat|thịt|veg|rau|scallion|tofu|egg|trứng|food|món|dish|thớt|cutting board|fridge|bữa)/.test(s)) {
    return "soup"
  }
  if (/(spark|tia lửa|hot-work|hàn|fire|cháy|thermal|nhiệt|drum|phuy|fuel|hóa chất|fault)/.test(s)) {
    return "flame"
  }
  if (/(valve|van đồng|van nước|van khóa|van\b|phích cắm|rút phích|gioăng|cao su|vòi|crane|cẩu|hook|móc|coil|cuộn|pipe|ống|nut\b|đai ốc|ốc\b|wrench|solder|mỏ hàn|pcb|ổ cắm|outlet|panel|nguồn điện)/.test(s)) {
    return "wrench"
  }
  if (/(cyclist|bike|xe đạp|scooter|xe máy)/.test(s)) {
    return "bike"
  }
  if (/(truck|xe tải|trailer|delivery van|cargo van|forklift)/.test(s)) {
    return "truck"
  }
  if (/(\bcar\b|ô tô|xe hơi|sedan|suv|headlights|pickup|bumper|cản sau|vehicle|\bev\b|wheel|tire|lốp|plate|biển số)/.test(s)) {
    return "car"
  }
  if (/(robot|amr)/.test(s)) {
    return "bot"
  }
  if (/(camera|máy ảnh|mirrorless|lens|ống kính|drone|solar|pin mặt trời)/.test(s)) {
    return "camera"
  }
  if (/(cat\b|mèo|dog\b|chó|pet\b|thú cưng|litter)/.test(s)) {
    return "cat"
  }
  if (/(paper|giấy|note|slip|receipt|hóa đơn|phiếu|ledger|sổ|biên bản|doc)/.test(s)) {
    return "doc"
  }
  if (/(scale card|mm scale|ruler|thước|khoảng cách chụp|mốc tháng)/.test(s)) {
    return "ruler"
  }
  if (/(ladybug|bọ rùa|bọ\b|côn trùng|insect|beetle|bug|rệp)/.test(s)) {
    return "bug"
  }
  if (/(leaf|lá\b|plant|cây|tomato|canopy|hibiscus|spinach|cải)/.test(s)) {
    return "leaf"
  }
  if (/(dumbbell|barbell|tạ\b|squat|gym|kettlebell)/.test(s)) {
    return "dumbbell"
  }
  if (/(guitar|đàn|fret|chord|hợp âm|piano|music|nhạc)/.test(s)) {
    return "music"
  }
  if (/(racket|vợt|ball|bóng|swing|court|sân|golf|paddle)/.test(s)) {
    return "trophy"
  }
  if (/(skin|da\b|pore|lỗ chân lông|pigment|mole|nốt ruồi|nail|móng|medicine|thuốc|pill|gối|khớp|knee|angle|góc)/.test(s)) {
    return "activity"
  }
  if (/(door|cửa|room|phòng|gate|cổng)/.test(s)) {
    return "door"
  }
  if (/(ppe|mũ|hardhat|helmet|slab|sàn|bim|wall|tường|bed|giường)/.test(s)) {
    return "hardhat"
  }
  if (/(person|passenger|passer-by|driver|attendant|baby|eyes|người|face|khuôn mặt|resident|cư dân|worker|công nhân|shopper|khách|cashier|barista|lifter|player|student|học viên|hand|tay|posture|tư thế)/.test(s)) {
    return "user"
  }
  return "scan"
}

export function DetectedObjectIcon({
  text,
  className = "size-3.5",
}: {
  text: string
  className?: string
}) {
  const kind = resolveDetectedItemKind(text)
  const props = {
    "aria-hidden": true as const,
    "data-object-icon": kind,
    className,
  }
  switch (kind) {
    case "shirt":
      return <Shirt {...props} />
    case "phone":
      return <Smartphone {...props} />
    case "gift":
      return <Gift {...props} />
    case "bag":
      return <ShoppingBag {...props} />
    case "blocks":
      return <Blocks {...props} />
    case "box":
      return <Box {...props} />
    case "coffee":
      return <Coffee {...props} />
    case "soup":
      return <Soup {...props} />
    case "bike":
      return <Bike {...props} />
    case "truck":
      return <Truck {...props} />
    case "car":
      return <Car {...props} />
    case "flame":
      return <Flame {...props} />
    case "wrench":
      return <Wrench {...props} />
    case "bot":
      return <Bot {...props} />
    case "camera":
      return <Camera {...props} />
    case "cat":
      return <Cat {...props} />
    case "bug":
      return <Bug {...props} />
    case "leaf":
      return <Leaf {...props} />
    case "doc":
      return <FileText {...props} />
    case "door":
      return <DoorOpen {...props} />
    case "ruler":
      return <Ruler {...props} />
    case "dumbbell":
      return <Dumbbell {...props} />
    case "music":
      return <Music {...props} />
    case "trophy":
      return <Trophy {...props} />
    case "activity":
      return <Activity {...props} />
    case "hardhat":
      return <HardHat {...props} />
    case "user":
      return <UserCheck {...props} />
    default:
      return <Scan {...props} />
  }
}
