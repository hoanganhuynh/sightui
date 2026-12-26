import * as cameras from "../registry/sightui/icons/data/cameras.ts"
import * as detection from "../registry/sightui/icons/data/detection.ts"
import * as events from "../registry/sightui/icons/data/events.ts"
import * as interfaceIcons from "../registry/sightui/icons/data/interface.ts"
import * as machines from "../registry/sightui/icons/data/machines.ts"
import * as people from "../registry/sightui/icons/data/people.ts"
import * as places from "../registry/sightui/icons/data/places.ts"
import * as privacy from "../registry/sightui/icons/data/privacy.ts"
import * as signal from "../registry/sightui/icons/data/signal.ts"
import * as tracking from "../registry/sightui/icons/data/tracking.ts"
import * as vehicles from "../registry/sightui/icons/data/vehicles.ts"
import type { SightIconArt, SightIconVariant } from "../registry/sightui/icons/types.ts"

export type IconCategoryId =
  | "cameras"
  | "detection"
  | "tracking"
  | "privacy"
  | "signal"
  | "events"
  | "people"
  | "vehicles"
  | "machines"
  | "places"
  | "interface"

export type IconEntry = {
  name: string
  category: IconCategoryId
  en: string
  vi: string
  keywords: string
  art: SightIconArt
}

type Row = readonly [name: string, en: string, vi: string, keywords: string]

export const ICON_STYLES: readonly SightIconVariant[] = ["linear", "bulk", "bold"]

export const ICON_CATEGORIES: readonly { id: IconCategoryId; en: string; vi: string }[] = [
  { id: "cameras", en: "Cameras", vi: "Camera" },
  { id: "detection", en: "Detection", vi: "Nhận diện" },
  { id: "tracking", en: "Tracking & zones", vi: "Theo dõi & khu vực" },
  { id: "privacy", en: "Privacy", vi: "Riêng tư" },
  { id: "signal", en: "Picture & signal", vi: "Hình ảnh & tín hiệu" },
  { id: "events", en: "Events & playback", vi: "Sự kiện & xem lại" },
  { id: "people", en: "People & safety", vi: "Con người & an toàn" },
  { id: "vehicles", en: "Vehicles & roads", vi: "Xe cộ & đường sá" },
  { id: "machines", en: "Machines & goods", vi: "Máy móc & hàng hóa" },
  { id: "places", en: "Everyday & places", vi: "Đời sống & địa điểm" },
  { id: "interface", en: "Interface", vi: "Giao diện" },
]

const ROWS: Record<IconCategoryId, readonly Row[]> = {
  cameras: [
    ["camera", "Camera", "Máy ảnh", "photo lens chụp ảnh"],
    ["camera-off", "Camera off", "Tắt camera", "disabled blocked no video"],
    ["dome-camera", "Dome camera", "Camera bán cầu", "cctv ceiling security trần an ninh"],
    ["bullet-camera", "Bullet camera", "Camera thân dài", "cctv wall security giám sát an ninh"],
    ["ptz-camera", "PTZ camera", "Camera xoay", "pan tilt zoom quay quét"],
    ["camera-360", "360 camera", "Camera 360", "panorama fisheye toàn cảnh"],
    ["thermal-camera", "Thermal camera", "Camera nhiệt", "infrared heat hồng ngoại nhiệt độ"],
    ["depth-camera", "Depth camera", "Camera đo chiều sâu", "stereo 3d tof khoảng cách"],
    ["webcam", "Webcam", "Webcam", "desktop video call máy tính"],
    ["phone-camera", "Phone camera", "Camera điện thoại", "mobile handheld aim di động"],
    ["camera-wall", "Camera wall", "Lưới camera", "grid multi view monitor nhiều camera"],
    ["camera-coverage", "Camera coverage", "Vùng camera quan sát", "cone floor area phủ sóng"],
    ["field-of-view", "Field of view", "Góc nhìn", "fov angle lens tầm nhìn"],
    ["edge-device", "Edge device", "Thiết bị xử lý tại chỗ", "chip cpu gpu jetson vi xử lý"],
  ],
  detection: [
    ["detection-frame", "Detection frame", "Khung nhận diện", "bounding box object detect vật thể"],
    ["tracking-frame", "Tracking frame", "Khung bám theo", "follow motion moving di chuyển"],
    ["scan", "Scan", "Quét", "scanner line quét hình"],
    ["focus", "Focus", "Lấy nét", "autofocus af sharp nét"],
    ["reticle", "Reticle", "Tâm ngắm", "crosshair aim center căn giữa"],
    ["face-frame", "Face frame", "Khung khuôn mặt", "face detect smile mặt người"],
    ["pose-skeleton", "Pose skeleton", "Khung xương dáng người", "keypoints joints body khớp tư thế"],
    ["hand-pose", "Hand pose", "Khung xương bàn tay", "gesture fingers cử chỉ ngón tay"],
    ["segmentation-mask", "Segmentation mask", "Vùng tách vật thể", "segment outline shape tách nền"],
    ["bounding-cuboid", "3D box", "Khung hộp 3D", "cuboid bounding 3d khối"],
    ["point-cloud", "Point cloud", "Đám mây điểm", "points 3d scan điểm"],
    ["lidar", "LiDAR", "LiDAR", "laser sensor range cảm biến"],
    ["depth-map", "Depth map", "Bản đồ chiều sâu", "distance tunnel khoảng cách"],
    ["confidence", "Confidence", "Độ tin cậy", "score gauge percent điểm số"],
    ["class-label", "Class label", "Nhãn vật thể", "tag name category tên loại"],
    ["vision-ai", "Vision AI", "AI thị giác", "model eye spark smart mắt thông minh"],
    ["visual-question", "Visual question", "Hỏi về hình ảnh", "vqa ask answer hỏi đáp"],
    ["ocr-text", "Text reading", "Đọc chữ", "ocr letters recognise văn bản"],
    ["barcode", "Barcode", "Mã vạch", "product code scan sản phẩm"],
    ["qr-code", "QR code", "Mã QR", "scan link quét mã"],
    ["document-scan", "Document scan", "Quét tài liệu", "paper page receipt giấy tờ hóa đơn"],
    ["license-plate", "License plate", "Biển số xe", "lpr anpr number car xe"],
  ],
  tracking: [
    ["zone", "Zone", "Khu vực theo dõi", "region of interest roi polygon area vùng"],
    ["tripwire", "Tripwire", "Vạch ảo", "line virtual fence hàng rào ảo"],
    ["line-in", "Crossing in", "Đi vào", "enter entry line crossing vượt vạch"],
    ["line-out", "Crossing out", "Đi ra", "exit leave line crossing vượt vạch"],
    ["people-count", "People count", "Đếm người", "counter footfall plus one lượt khách"],
    ["crowd", "Crowd", "Đám đông", "group people density nhóm người"],
    ["queue", "Queue", "Hàng chờ", "waiting line xếp hàng"],
    ["dwell-time", "Dwell time", "Thời gian dừng lại", "stay wait timer nán lại"],
    ["heat-map", "Heat map", "Bản đồ nhiệt", "density hot spot điểm nóng"],
    ["trail", "Trail", "Đường di chuyển", "path route history lộ trình"],
    ["same-track", "Same object again", "Gặp lại vật thể", "re-identified reid match track nhận lại"],
    ["measure", "Measure", "Đo kích thước", "ruler length size thước"],
    ["angle", "Angle", "Đo góc", "degrees joint độ"],
    ["calibrate", "Calibrate", "Hiệu chỉnh camera", "checkerboard setup căn chỉnh"],
  ],
  privacy: [
    ["face-blur", "Face blur", "Làm mờ khuôn mặt", "pixelate anonymous che mặt"],
    ["plate-blur", "Plate blur", "Làm mờ biển số", "pixelate anonymous car che biển số"],
    ["privacy-mask", "Privacy mask", "Che người", "redact hide block che kín"],
    ["privacy-shield", "Privacy shield", "Bảo vệ riêng tư", "protect safe secure an toàn"],
  ],
  signal: [
    ["no-signal", "No signal", "Mất tín hiệu", "offline disconnected mất kết nối"],
    ["weak-signal", "Weak signal", "Tín hiệu yếu", "bars network low mạng yếu"],
    ["low-light", "Low light", "Thiếu sáng", "dark dim tối"],
    ["night-vision", "Night vision", "Nhìn đêm", "moon dark infrared ban đêm"],
    ["glare", "Glare", "Chói sáng", "flare sun backlight lóa"],
    ["out-of-focus", "Out of focus", "Mất nét", "blur blurry mờ nhòe"],
    ["occluded", "Occluded", "Bị che khuất", "hidden behind blocked khuất"],
    ["stream", "Stream", "Luồng hình", "video flow feed truyền hình"],
    ["frame-rate", "Frame rate", "Tốc độ khung hình", "fps frames khung hình"],
    ["latency", "Latency", "Độ trễ", "delay speed lag stopwatch chậm"],
  ],
  events: [
    ["snapshot", "Evidence snapshot", "Ảnh bằng chứng", "photo image proof hình chụp"],
    ["clip", "Clip", "Đoạn video", "trim cut video cắt"],
    ["live", "Live", "Trực tiếp", "broadcast on air phát sóng"],
    ["recording", "Recording", "Đang ghi hình", "record rec quay"],
    ["playback", "Playback", "Xem lại", "replay rewind phát lại"],
    ["timeline", "Timeline", "Dòng thời gian", "history scrub playhead lịch sử"],
    ["event", "Event", "Sự kiện", "bell notification thông báo chuông"],
    ["alert", "Alert", "Cảnh báo", "siren alarm beacon báo động còi"],
    ["false-alarm", "False alarm", "Báo động nhầm", "dismiss wrong bell báo sai"],
    ["acknowledge", "Acknowledge", "Đã xác nhận", "confirm seen handled đã xem"],
  ],
  people: [
    ["person", "Person", "Người", "user human profile"],
    ["worker", "Worker", "Công nhân", "construction site builder công trường"],
    ["helmet", "Helmet", "Mũ bảo hộ", "hard hat ppe safety an toàn lao động"],
    ["safety-vest", "Safety vest", "Áo phản quang", "hi-vis ppe reflective bảo hộ"],
    ["pedestrian", "Pedestrian", "Người đi bộ", "walk walking crossing"],
    ["fall", "Fall", "Té ngã", "slip accident elderly trượt ngã"],
    ["intruder", "Intruder", "Người lạ xâm nhập", "trespass security person alert đột nhập"],
    ["fire", "Fire", "Lửa", "flame burn cháy"],
    ["smoke", "Smoke", "Khói", "fume cloud cháy"],
  ],
  vehicles: [
    ["car", "Car", "Ô tô", "vehicle auto xe hơi"],
    ["truck", "Truck", "Xe tải", "lorry delivery vehicle giao hàng"],
    ["bus", "Bus", "Xe buýt", "transit coach vehicle xe khách"],
    ["motorbike", "Motorbike", "Xe máy", "motorcycle scooter vehicle mô tô"],
    ["bicycle", "Bicycle", "Xe đạp", "bike cycle"],
    ["traffic-light", "Traffic light", "Đèn giao thông", "signal road stop đèn đỏ"],
    ["lane", "Lane", "Làn đường", "road marking highway vạch đường"],
    ["parking", "Parking", "Bãi đỗ xe", "park spot chỗ đậu"],
    ["ev-charger", "EV charger", "Trạm sạc xe điện", "electric station plug sạc pin"],
  ],
  machines: [
    ["forklift", "Forklift", "Xe nâng", "warehouse lift kho"],
    ["robot", "Robot", "Robot", "bot machine người máy"],
    ["robot-arm", "Robot arm", "Cánh tay robot", "industrial gripper công nghiệp"],
    ["drone", "Drone", "Drone", "uav quadcopter flycam máy bay"],
    ["smart-glasses", "Smart glasses", "Kính thông minh", "ar wearable đeo"],
    ["warehouse-shelf", "Warehouse shelf", "Kệ kho", "rack storage boxes hàng"],
    ["package", "Package", "Kiện hàng", "box parcel delivery thùng"],
    ["pallet", "Pallet", "Pallet", "load stack kê hàng"],
    ["conveyor", "Conveyor", "Băng chuyền", "belt factory line dây chuyền"],
    ["defect", "Defect", "Sản phẩm lỗi", "crack quality qc nứt"],
    ["bottle", "Bottle", "Chai", "drink water nước"],
  ],
  places: [
    ["retail-shelf", "Retail shelf", "Kệ hàng", "store stock products siêu thị"],
    ["cart", "Cart", "Giỏ hàng", "shopping trolley mua sắm"],
    ["checkout", "Checkout", "Thanh toán", "payment terminal receipt pos tính tiền"],
    ["plant", "Plant", "Cây trồng", "leaf crop garden lá"],
    ["animal", "Animal", "Động vật", "pet paw cat dog thú cưng"],
    ["pill", "Medicine", "Thuốc", "pill medical capsule health y tế"],
    ["bed", "Bed", "Giường", "patient hospital sleep bệnh viện"],
    ["body", "Body", "Cơ thể", "human figure health dáng người"],
    ["muscle", "Muscle", "Cơ bắp", "arm strength gym fitness tập luyện"],
    ["ball", "Sport ball", "Bóng thể thao", "basketball game bóng rổ"],
    ["pitch", "Pitch", "Sân bóng", "field court football soccer sân"],
    ["home", "Home", "Nhà", "house family"],
    ["factory", "Factory", "Nhà máy", "plant industry xưởng"],
    ["building", "Building", "Tòa nhà", "office apartment chung cư văn phòng"],
    ["crane", "Crane", "Cần cẩu", "construction site tower công trường"],
  ],
  interface: [
    ["search", "Search", "Tìm kiếm", "find magnifier kính lúp"],
    ["filter", "Filter", "Lọc", "funnel sort bộ lọc"],
    ["settings", "Settings", "Cài đặt", "gear options thiết lập"],
    ["check", "Check", "Xong", "done ok tick yes đúng"],
    ["close", "Close", "Đóng", "x cancel remove hủy"],
    ["plus", "Plus", "Thêm", "add new cộng"],
    ["minus", "Minus", "Bớt", "remove less trừ"],
    ["arrow-right", "Arrow right", "Mũi tên phải", "next forward tiếp"],
    ["arrow-left", "Arrow left", "Mũi tên trái", "back previous quay lại"],
    ["arrow-up", "Arrow up", "Mũi tên lên", "top upload"],
    ["arrow-down", "Arrow down", "Mũi tên xuống", "bottom"],
    ["chevron-right", "Chevron right", "Dấu mở phải", "next expand tiếp"],
    ["chevron-left", "Chevron left", "Dấu mở trái", "back collapse quay lại"],
    ["chevron-up", "Chevron up", "Dấu mở lên", "collapse thu gọn"],
    ["chevron-down", "Chevron down", "Dấu mở xuống", "expand dropdown mở rộng"],
    ["play", "Play", "Phát", "start video bắt đầu"],
    ["pause", "Pause", "Tạm dừng", "stop hold"],
    ["eye", "Show", "Hiện", "eye visible view mắt xem"],
    ["eye-off", "Hide", "Ẩn", "eye hidden invisible mắt"],
    ["copy", "Copy", "Sao chép", "duplicate clipboard chép"],
    ["download", "Download", "Tải xuống", "save export lưu"],
    ["code", "Code", "Mã nguồn", "developer brackets lập trình"],
    ["info", "Info", "Thông tin", "about help details"],
    ["warning", "Warning", "Lưu ý", "caution triangle danger cảnh báo"],
    ["layers", "Layers", "Lớp", "stack overlay chồng lớp"],
    ["map-pin", "Map pin", "Vị trí", "location place bản đồ"],
    ["clock", "Clock", "Đồng hồ", "time hour thời gian giờ"],
    ["moon", "Dark mode", "Nền tối", "moon night theme trăng"],
    ["sun", "Light mode", "Nền sáng", "sun day theme mặt trời"],
    ["menu", "Menu", "Menu", "hamburger navigation danh mục"],
    ["external-link", "External link", "Mở liên kết ngoài", "open new tab link"],
    ["expand", "Expand", "Phóng to", "fullscreen maximize toàn màn hình"],
    ["rotate-3d", "Rotate 3D", "Xoay 3D", "orbit turn cube khối"],
  ],
}

const ART_MODULES: Record<IconCategoryId, Record<string, SightIconArt>> = {
  cameras,
  detection,
  tracking,
  privacy,
  signal,
  events,
  people,
  vehicles,
  machines,
  places,
  interface: interfaceIcons,
}

function toEntries(category: IconCategoryId): IconEntry[] {
  const artByName = new Map(Object.values(ART_MODULES[category]).map((art) => [art.name, art]))
  return ROWS[category].map(([name, en, vi, keywords]) => {
    const art = artByName.get(name)
    if (!art) throw new Error(`Icon "${name}" is listed in "${category}" but has no art.`)
    return { name, category, en, vi, keywords, art }
  })
}

export const icons: readonly IconEntry[] = ICON_CATEGORIES.flatMap(({ id }) => toEntries(id))

/** detection-frame → DetectionFrameIcon */
export function iconComponentName(name: string): string {
  return `${name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())}Icon`
}
