"use client"

import {
  Activity,
  Bike,
  Blocks,
  Bot,
  Box,
  Camera,
  Car,
  Cat,
  Coffee,
  Flame,
  Gift,
  HardHat,
  Leaf,
  Music,
  Scan,
  Shirt,
  ShoppingBag,
  Smartphone,
  Soup,
  Trophy,
  Truck,
  UserCheck,
  Wrench,
} from "lucide-react"

const ANOMALY_TEXT_RE =
  /(missing|chưa bỏ|thiếu|uncapped|no cap|defect|lỗi|fault|crack|nứt|dent|móp|scratch|xước|leak|rò|sparks|tia lửa|hot-work|fire|cháy|alert|bare hand|damp|ẩm|ố)/i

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
  | "leaf"
  | "music"
  | "trophy"
  | "activity"
  | "hardhat"
  | "user"
  | "scan"

export function resolveDetectedItemKind(text: string): DetectedItemKind {
  const s = text.toLowerCase()
  if (/(t-shirt|shirt|áo|coat|overshirt|quần|trouser|sneaker|giày|shoe|outfit|trang phục|găng|glove)/.test(s)) {
    return "shirt"
  }
  if (/(phone case|clear case|iphone|phone|ốp lưng|điện thoại|charger|sạc|tablet|pos\b|màn hình|screen|cable)/.test(s)) {
    return "phone"
  }
  if (/(gift|quà|tặng)/.test(s)) {
    return "gift"
  }
  if (/(tote|túi|bag|suitcase|ví|wallet|leather|da\b|stitch|đường chỉ|buckle|khóa)/.test(s)) {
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
  if (/(cyclist|bike|xe đạp|scooter|xe máy)/.test(s)) {
    return "bike"
  }
  if (/(truck|xe tải|trailer|van\b|forklift)/.test(s)) {
    return "truck"
  }
  if (/(\bcar\b|ô tô|xe hơi|sedan|pickup|bumper|cản sau|vehicle|\bev\b|wheel|tire|lốp)/.test(s)) {
    return "car"
  }
  if (/(spark|tia lửa|hot-work|hàn|fire|cháy|thermal|nhiệt|drum|phuy|fuel|hóa chất|fault)/.test(s)) {
    return "flame"
  }
  if (/(crane|cẩu|hook|móc|valve|van\b|coil|cuộn|pipe|ống|nut\b|đai ốc|wrench|solder|mỏ hàn|pcb|ổ cắm|outlet|panel|nguồn điện)/.test(s)) {
    return "wrench"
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
  if (/(leaf|lá\b|plant|cây|tomato|canopy|ladybug|bọ rùa|côn trùng|insect)/.test(s)) {
    return "leaf"
  }
  if (/(guitar|đàn|fret|chord|hợp âm|piano|music|nhạc)/.test(s)) {
    return "music"
  }
  if (/(racket|vợt|ball|bóng|swing|court|sân|golf|tạ|barbell|gym)/.test(s)) {
    return "trophy"
  }
  if (/(skin|da\b|pore|lỗ chân lông|pigment|mole|nốt ruồi|nail|móng|medicine|thuốc|pill|gối|khớp|knee|angle|góc)/.test(s)) {
    return "activity"
  }
  if (/(ppe|mũ|hardhat|helmet|slab|sàn|bim|wall|tường|door|cửa|room|phòng|bed|giường|gate|cổng)/.test(s)) {
    return "hardhat"
  }
  if (/(person|người|worker|công nhân|shopper|khách|cashier|barista|lifter|player|student|học viên|hand|tay|posture|tư thế)/.test(s)) {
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
    case "leaf":
      return <Leaf {...props} />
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
