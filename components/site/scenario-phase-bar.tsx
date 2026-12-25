"use client"

import { useEffect, useState } from "react"
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ScanLine,
  Siren,
} from "lucide-react"
import type { UseCase } from "@/content/use-cases"
import type { Lang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

export type PhaseStep = {
  phase: 1 | 2 | 3
  title: string
  detail: string
  tone: "scan" | "analyze" | "ok" | "warn" | "critical"
}

type CuratedPhaseTriple = {
  p1En: [string, string]
  p1Vi: [string, string]
  p2En: [string, string]
  p2Vi: [string, string]
  p3En: [string, string]
  p3Vi: [string, string]
  p3Tone: "ok" | "warn" | "critical"
}

const CURATED_PHASES: Record<string, CuratedPhaseTriple> = {
  "skin-nail-health-tracker": {
    p1En: ["Scan skin surface & mm scale", "Align lighting and lock 10.0 mm ruler baseline"],
    p1Vi: ["Quét bề mặt da & khóa thước mm", "Căn sáng đồng nhất và khóa tỷ lệ thước 10.0 mm"],
    p2En: ["Isolate border & pigment symmetry", "Measure Ø 2.1 mm contour & 96% border regularity"],
    p2Vi: ["Tách viền sắc tố & đo đối xứng", "Đo đường kính Ø 2.1 mm · Độ đều đường viền đạt 96%"],
    p3En: ["Verdict: Stable vs March log", "Δ +0.0 mm change · Saved to longitudinal dermatology log"],
    p3Vi: ["Kết luận: Ổn định, chưa biến đổi", "Δ +0.0 mm so với Tháng 3 · Lưu nhật ký theo dõi định kỳ"],
    p3Tone: "ok",
  },
  "ev-parking-fire-watch": {
    p1En: ["Thermal scan across charging bays", "EV Car Bay A normal at 34°C · Scanning scooter row"],
    p1Vi: ["Quét nhiệt toàn hầm trạm sạc", "Ô tô điện Khoang A mát 34°C · Rà nhiệt dãy xe Scooter"],
    p2En: ["Pre-fire heat spike in Scooter #12", "IR sensor spots scooter battery rising 44°C → 62°C before smoke"],
    p2Vi: ["Cảnh báo sớm pin Scooter nóng ngầm", "Camera nhiệt bắt được pin Scooter #12 vọt lên 62°C trước khi bốc khói"],
    p3En: ["Red Alert 78°C · Breaker auto-cut", "Thermal runaway triggered · Charger #12 isolated in 0.4s"],
    p3Vi: ["Báo động đỏ 78°C · Ngắt điện khẩn", "Pin Scooter bốc khói cháy · Tự ngắt trụ sạc #12 & gọi bảo vệ"],
    p3Tone: "critical",
  },
  "luxury-auth-check": {
    p1En: ["20× Macro surface & hardware lock", "Eliminate glare on palladium clasp & lock calfskin focus"],
    p1Vi: ["Quét Macro 20× bề mặt da & khóa", "Chống lóa trên khóa xoay kim loại & lấy nét vân da cận cảnh"],
    p2En: ["OCR brand 'SOHN' & stitch geometry", "Verify S·O·H·N deboss kerning, 9.2 SPI stitch & Voronoi grain"],
    p2Vi: ["Nhận diện thương hiệu SOHN & mũi chỉ", "Tách chữ dập chìm S·O·H·N, đo vân da Pebble & góc chỉ 18°"],
    p3En: ["Verdict: Authentic SOHN (98.6%)", "All 4 forensic checkpoints match archive spec"],
    p3Vi: ["Kết luận: Chính hãng SOHN (98.6%)", "Đạt 4/4 tiêu chí vi mô · Cấp chứng nhận kiểm định"],
    p3Tone: "ok",
  },
  "vocational-training-coach": {
    p1En: ["Scan green PCB & locate Pad R4", "Map circuit board orientation and through-hole R4"],
    p1Vi: ["Quét bo mạch PCB & định vị lỗ R4", "Nhận diện mặt bo xanh và tọa độ điểm hàn đích R4"],
    p2En: ["Verify Diode D1 lead & 45° iron tip", "Confirm axial lead seated in R4 & iron angled at 45°"],
    p2Vi: ["Kiểm tra chân Đi-ốt D1 & góc hàn 45°", "Xác nhận đang hàn chân Đi-ốt D1 đúng lỗ R4 · Mũi hàn chuẩn 45°"],
    p3En: ["Verdict: Clean joint · No bridge", "1.9s heat dwell complete · Ready for next pad"],
    p3Vi: ["Kết luận: Mối hàn chuẩn, đúng chân", "Đủ nhiệt 1.9s · Thiếc bám đều chân R4, không chạm chập"],
    p3Tone: "ok",
  },
  "music-instrument-tutor": {
    p1En: ["Scan guitar neck & 6 strings", "Lock frets 1–3 perspective and left-hand knuckle pose"],
    p1Vi: ["Quét cần đàn & định vị 6 dây", "Khóa tọa độ ngăn phím 1–3 và thế đặt bàn tay trái"],
    p2En: ["Map fingertips to notes C3·E3·G3·C4", "Index C4 (B1) · Middle E3 (D2) · Ring C3 (A3) · Open G3"],
    p2Vi: ["Khớp ngón tay & tách nốt C3·E3·G3·C4", "Trỏ bấm Đô C4 · Giữa bấm Mi E3 · Áp út bấm Đô C3 · Dây Sol G3"],
    p3En: ["C Major recognized · Arch ring finger", "Lift ring finger slightly so B string rings clear"],
    p3Vi: ["Hợp âm Đô trưởng (C) · Nhắc sửa ngón", "Đúng hợp âm C · Nhắc nâng nhẹ ngón áp út tránh tịt dây Si"],
    p3Tone: "warn",
  },
  "senior-care-virtual-nurse": {
    p1En: ["Monitor hallway & door state", "Room 104 door swings open · No person in frame yet"],
    p1Vi: ["Quét hành lang & trạng thái cửa", "Phát hiện cửa phòng 104 mở · Chưa có người bước ra"],
    p2En: ["Track resident gait via stick-pose", "Privacy-safe skeleton tracks stride balance & speed"],
    p2Vi: ["Bám dáng đi cư dân bằng khung xương", "Theo dõi bước chân bằng khung xương ẩn danh, không lưu mặt"],
    p3En: ["Verdict: Safe night walk · Logged", "Steady posture, zero fall risk · Quietly logged for nurse"],
    p3Vi: ["Kết luận: Dáng đi vững, an toàn", "Không có dấu hiệu loạng choạng · Ghi nhật ký trực đêm"],
    p3Tone: "ok",
  },
  "street-privacy-monitoring": {
    p1En: ["Scan street feed for PII targets", "Sweep incoming frames before disk or cloud storage"],
    p1Vi: ["Quét khung hình tìm dữ liệu nhạy cảm", "Rà soát luồng video trước khi ghi lưu trữ"],
    p2En: ["Classify Human Face & License Plate", "Identify pedestrian face (94%) and sedan plate (92%)"],
    p2Vi: ["Xác định Con người & Biển số xe", "Định danh khuôn mặt người đi bộ (94%) và biển số ô tô (92%)"],
    p3En: ["Auto-redact & hold mask across frames", "Opaque/blur GDPR redaction locked with 1s anti-flicker hold"],
    p3Vi: ["Che bảo mật & khóa chống nhấp nháy", "Tự động che kín Khuôn mặt + Biển số kèm nhãn xác nhận"],
    p3Tone: "ok",
  },
  "warehouse-robot-supervision": {
    p1En: ["2D LiDAR SLAM aisle sweep", "AMR-07 maps Aisle 12 bays L12-1..4 and R12-1..4"],
    p1Vi: ["Quét LiDAR dựng bản đồ kho Top-View", "Robot AMR-07 đi tới đâu quét sáng các ô kệ L-12 & R-12 tới đó"],
    p2En: ["Count 112 cartons & ID staff Huy #204", "48× 24V boxes + 64× IoT boxes · Blocking pallet detected"],
    p2Vi: ["Đếm 112 thùng hàng & nhận diện NV Huy", "Kệ trái 48 thùng, kệ phải 64 thùng · Phát hiện Pallet chắn lối"],
    p3En: ["Auto-detour approved (0.6m clearance)", "Smooth S-curve around pallet while keeping 4.2m from staff"],
    p3Vi: ["Kết luận: Duyệt lộ trình lách Pallet", "Lách phải cách Pallet 0.6m và giữ khoảng cách 4.2m với NV Huy"],
    p3Tone: "warn",
  },
  "hotel-room-inspection": {
    p1En: ["Sweep room surfaces & open minibar", "Scan nightstand, desk plane, bedding, and fridge racks"],
    p1Vi: ["Quét bề mặt phòng & tủ mát Minibar", "Lia qua giường, tủ đầu giường, mặt bàn làm việc và tủ mát"],
    p2En: ["Count 6/10 drinks & highlight left items", "4 drinks consumed · Highlight bedside charger & desk A4 sheet"],
    p2Vi: ["Đếm Minibar 6/10 & tô sáng đồ bỏ quên", "Khách uống 4 lon · Tô sáng dây sạc đầu giường & tờ giấy trên bàn"],
    p3En: ["Bill +185k₫ · Refund 815k₫ · Alert guest", "Instant deposit settlement + front-desk lost-item alert"],
    p3Vi: ["Tính 185.000₫ · Hoàn cọc 815.000₫", "Chốt bill tự động trong 10 giây & báo khách nhận lại 2 món quên"],
    p3Tone: "warn",
  },
  "fridge-recipe-waste": {
    p1En: ["Scan multi-shelf fridge contents", "Detect items across top, middle, and crisper drawers"],
    p1Vi: ["Quét nguyên liệu trên 3 ngăn tủ lạnh", "Nhận diện rau củ, vỉ trứng và hộc rau tươi"],
    p2En: ["Rank freshness: Spinach <24h left", "Tag A (Scallions 5d) + B (12 Eggs) + C (Wilting Spinach)"],
    p2Vi: ["Đánh giá độ tươi: Cải bó xôi còn <24h", "Tách ảnh A (Hành lá) + B (12 Trứng gà) + C (Cải bó xôi cần nấu gấp)"],
    p3En: ["Synthesize A+B+C → 12-min Skillet Dish", "340 kcal · 24g protein · Rescues 100% expiring greens"],
    p3Vi: ["Ghép A+B+C → Trứng áp chảo cải bó xôi", "Nấu 12 phút · 340 kcal · Giải cứu 100% rau sắp héo"],
    p3Tone: "ok",
  },
  "grocery-health-ar": {
    p1En: ["Scan store shelf & jar labels", "Lock AR anchors onto 4 pasta sauce & bean jars"],
    p1Vi: ["Quét kệ siêu thị & nhãn bao bì", "Khóa vị trí AR trên 4 hũ sốt cà và đậu hầm"],
    p2En: ["OCR ingredients vs personal diet profile", "Extract sugar (2g vs 18g), sodium (680mg), and peanut traces"],
    p2Vi: ["Bóc tách thành phần & đối chiếu hồ sơ", "Đọc hàm lượng đường (2g vs 18g), muối (680mg) và vết đậu phộng"],
    p3En: ["Flag Peanut Allergen ✕ · Pick Basil Jar ✓", " instant red warning on middle jar; green pick on left jar"],
    p3Vi: ["Cảnh báo đỏ Dị ứng đậu phộng · Chọn hũ trái", "Loại ngay hũ giữa 18g đường + đậu phộng · Khuyên chọn Sốt Húng Quế"],
    p3Tone: "critical",
  },
  "home-gym-coach": {
    p1En: ["Lock 3D body skeleton & 16kg dumbbell", "Track shoulder, elbow grip, hip, knee, and ankle joints"],
    p1Vi: ["Quét khung xương 3D & tư thế ôm tạ 16kg", "Bám khớp vai, khuỷu tay cầm tạ, hông, gối và cổ chân"],
    p2En: ["Measure 88° squat depth & VBT force", "0.64 m/s concentric velocity · 284 N force · 245 W power"],
    p2Vi: ["Đo độ sâu Squat 88° & lực đẩy VBT", "Tốc độ nâng 0.64 m/s · Lực 284 N · Công suất 245 W (Rep 8/12)"],
    p3En: ["Score 91/100 · Cue: Push knees out", " flag 7° right-knee valgus at bottom of rep"],
    p3Vi: ["Chấm 91/100 điểm · Nhắc: Mở gối ra ngoài", "Phát hiện gối phải hơi chụm 7° ở đáy nhịp squat"],
    p3Tone: "warn",
  },
  "insurance-60s-claim": {
    p1En: ["Verify live walkaround & license plate", "Anti-spoof optical check confirms live outdoor capture"],
    p1Vi: ["Quét xác thực xe thật & biển số tại chỗ", "Chống ảnh giả thư viện · Kiểm đèn hậu và cốp nguyên vẹn"],
    p2En: ["Laser surface scan isolates 18cm dent", "Classify Level 2/5 rear bumper deformation (paint + panel)"],
    p2Vi: ["Quét bề mặt tách vết móp cản 18×12 cm", "Phân loại hư hại Mức 2/5 · Bóc tách công gò + sơn vi tính 3 lớp"],
    p3En: ["Instant payout: 3.750.000₫ approved", "4.25M₫ repair − 500k₫ deductible → 60-second disbursement"],
    p3Vi: ["Kết luận: Duyệt chi trả ngay 3.750.000₫", "Tổng sửa 4.25tr₫ trừ miễn thường 500k₫ → Giải ngân trong 60 giây"],
    p3Tone: "ok",
  },
  "field-voice-site-report": {
    p1En: ["Scan opened LV-2 electrical enclosure", "Acquire breaker rows and busbar terminal connections"],
    p1Vi: ["Quét tủ điện hạ thế LV-2 đang mở", "Thu nhận hình ảnh 5 hàng cầu dao và đầu đấu dây"],
    p2En: ["Detect heat discoloration on Breaker B4", "Fuse visual oxidation wear at B4 copper lug with voice note"],
    p2Vi: ["Phát hiện đầu cos CB nhánh B4 quá nhiệt", "Nhận diện vết sẫm màu oxy hóa nhiệt ở cos đồng dưới CB B4"],
    p3En: ["Auto-create 48h work order + photo clip", "Ticket dispatched: re-torque & replace B4 lug within 48h"],
    p3Vi: ["Kết luận: Tạo phiếu thay đầu cos trong 48h", "Tự đính kèm ảnh bằng chứng tại 0:11 và gửi đội bảo trì"],
    p3Tone: "warn",
  },
  "predictive-cutin-blindspot": {
    p1En: ["Watch the parked row", "Doors and front wheels on the right"],
    p1Vi: ["Nhìn dãy xe đỗ", "Theo dõi cửa và bánh trước bên phải"],
    p2En: ["Door starts to open", "An arm is pushing it into your lane"],
    p2Vi: ["Cửa bắt đầu mở", "Có tay đẩy cửa ra phía làn bạn"],
    p3En: ["Keep slightly left", "The safe path bends around the door"],
    p3Vi: ["Đi lệch trái một chút", "Đường an toàn uốn vòng qua cánh cửa"],
    p3Tone: "warn",
  },
  "time-gated-traffic-signs": {
    p1En: ["Read the sign and hours", "No left turn, 06:00 to 09:00"],
    p1Vi: ["Đọc biển và khung giờ", "Cấm rẽ trái, 06:00 đến 09:00"],
    p2En: ["Compare with the clock", "It is 08:12, so the rule applies"],
    p2Vi: ["Đối chiếu với đồng hồ", "Bây giờ 08:12, biển đang có hiệu lực"],
    p3En: ["Go straight", "Left arrow struck out until 09:00"],
    p3Vi: ["Đi thẳng", "Mũi tên trái bị gạch tới 09:00"],
    p3Tone: "critical",
  },
  "pothole-flood-depth": {
    p1En: ["Read the wet road", "Reflections, edges and the SUV ahead"],
    p1Vi: ["Đọc mặt đường ướt", "Bóng nước, mép đường và xe phía trước"],
    p2En: ["Measure the water", "About 28 cm on the right"],
    p2Vi: ["Đo mực nước", "Khoảng 28 cm phía bên phải"],
    p3En: ["Pass the pothole left", "It sits right under your right wheels"],
    p3Vi: ["Lách trái qua ổ gà", "Hố nằm đúng đường bánh phải"],
    p3Tone: "critical",
  },
  "parking-360-narrow-alley": {
    p1En: ["Measure both sides", "Wall, pillar and scooters ahead"],
    p1Vi: ["Đo khoảng hở hai bên", "Tường, cột và xe máy phía trước"],
    p2En: ["Pillar close on the right", "About 10 cm from the mirror"],
    p2Vi: ["Cột sát bên phải", "Cách gương khoảng 10 cm"],
    p3En: ["Ease right, wall is near", "The left side is closing in"],
    p3Vi: ["Trả lái phải, tường sát", "Bên trái đang hẹp dần"],
    p3Tone: "warn",
  },
  "night-fog-vision-boost": {
    p1En: ["Calm the glare", "Oncoming headlights are dimmed"],
    p1Vi: ["Làm dịu ánh chói", "Giảm chói đèn xe ngược chiều"],
    p2En: ["Lift the dark shoulder", "A rider appears on the right"],
    p2Vi: ["Làm sáng lề tối", "Hiện ra người đi xe đạp bên phải"],
    p3En: ["Give the cyclist room", "Ease off and hold your lane"],
    p3Vi: ["Chừa chỗ cho xe đạp", "Giảm ga và giữ đúng làn"],
    p3Tone: "critical",
  },
  "cabin-drowsy-medical-alert": {
    p1En: ["Follow the eyes", "Blinks look normal at first"],
    p1Vi: ["Theo dõi đôi mắt", "Lúc đầu chớp mắt bình thường"],
    p2En: ["Eyes stay shut", "Longer than a blink, head drops"],
    p2Vi: ["Mắt nhắm lâu", "Lâu hơn cái chớp, đầu gục xuống"],
    p3En: ["Driver is awake again", "Rest at the next stop"],
    p3Vi: ["Người lái đã tỉnh lại", "Nên nghỉ ở trạm kế tiếp"],
    p3Tone: "ok",
  },
  "child-pet-cabin-check": {
    p1En: ["Look at every seat", "Back row and child seat"],
    p1Vi: ["Nhìn từng ghế", "Hàng sau và ghế trẻ em"],
    p2En: ["Find who is there", "A baby and a small dog"],
    p2Vi: ["Nhận ra ai đang ngồi", "Một em bé và một chú cún"],
    p3En: ["Belt on, both calm", "You get a call if they stay behind"],
    p3Vi: ["Đã cài dây, đều ổn", "Sẽ gọi bạn nếu bị bỏ lại"],
    p3Tone: "ok",
  },
  "cabin-comfort-auto-tune": {
    p1En: ["Notice someone asleep", "Head resting, eyes closed"],
    p1Vi: ["Thấy có người ngủ", "Đầu tựa ghế, mắt nhắm"],
    p2En: ["Build a quiet zone", "Sound moves to the front"],
    p2Vi: ["Tạo vùng yên tĩnh", "Chuyển âm thanh lên phía trước"],
    p3En: ["Rear seat stays calm", "Speaker down, fan at level 1"],
    p3Vi: ["Hàng sau được yên", "Loa nhỏ lại, quạt mức 1"],
    p3Tone: "ok",
  },
  "gesture-gaze-cabin-control": {
    p1En: ["Hands on the wheel", "Normal movement is ignored"],
    p1Vi: ["Tay trên vô lăng", "Cử động bình thường được bỏ qua"],
    p2En: ["Two fingers and a glance", "Both match, so volume opens"],
    p2Vi: ["Hai ngón và ánh mắt", "Khớp cả hai nên mở âm lượng"],
    p3En: ["Volume set to 38%", "The screen goes quiet again"],
    p3Vi: ["Âm lượng còn 38%", "Màn hình tự ẩn đi"],
    p3Tone: "ok",
  },
  "novice-driver-trip-coach": {
    p1En: ["One hand leaves the wheel", "For about a second, eyes still ahead"],
    p1Vi: ["Một tay rời vô lăng", "Khoảng một giây, mắt vẫn nhìn trước"],
    p2En: ["Good mirror check", "Looks at the mirror and the side window"],
    p2Vi: ["Nhìn gương tốt", "Có nhìn gương và cửa kính bên"],
    p3En: ["One habit to work on", "Keep both hands on until you have looked"],
    p3Vi: ["Còn một thói quen cần sửa", "Giữ đủ hai tay cho tới khi nhìn xong"],
    p3Tone: "ok",
  },
  "sentry-smart-guard": {
    p1En: ["Someone walks past", "Far away, so nothing is saved"],
    p1Vi: ["Có người đi ngang", "Ở xa nên không lưu gì"],
    p2En: ["Someone leans on the door", "The timer beside the car starts"],
    p2Vi: ["Có người áp sát cửa", "Bắt đầu đếm thời gian đứng sát xe"],
    p3En: ["Hand on the handle", "Lights flash and a clip is saved"],
    p3Vi: ["Tay chạm tay nắm cửa", "Nháy đèn và lưu clip"],
    p3Tone: "critical",
  },
  "auto-crash-reconstruction": {
    p1En: ["Record your lane", "Going straight through the junction"],
    p1Vi: ["Ghi lại làn của bạn", "Đi thẳng qua giao lộ"],
    p2En: ["White sedan crosses", "From right to left, across your lane"],
    p2Vi: ["Sedan trắng cắt ngang", "Từ phải sang trái, qua làn bạn"],
    p3En: ["Replay is ready", "Path drawn, best frame locked"],
    p3Vi: ["Bản dựng đã sẵn sàng", "Đã vẽ đường đi, khóa khung hình rõ"],
    p3Tone: "ok",
  },
  "valet-garage-guard": {
    p1En: ["Staff opens the door", "Normal, so it is only logged"],
    p1Vi: ["Nhân viên mở cửa", "Bình thường, chỉ ghi nhật ký"],
    p2En: ["Glovebox opened", "Not part of parking the car"],
    p2Vi: ["Hộc đồ bị mở", "Không thuộc việc đỗ xe"],
    p3En: ["Owner has been told", "A short clip is saved"],
    p3Vi: ["Đã báo cho chủ xe", "Đã lưu một clip ngắn"],
    p3Tone: "warn",
  },
  "basement-pillar-memory": {
    p1En: ["Look for a pillar", "The yellow one is easiest to find"],
    p1Vi: ["Tìm cột gần xe", "Cột vàng là dễ nhận nhất"],
    p2En: ["Read B2 E14", "Floor, zone and pillar"],
    p2Vi: ["Đọc B2 E14", "Tầng, khu và số cột"],
    p3En: ["Saved to your phone", "With the exit sign as a landmark"],
    p3Vi: ["Đã lưu vào điện thoại", "Kèm biển lối ra làm mốc"],
    p3Tone: "ok",
  },
  "rideshare-driver-sos": {
    p1En: ["All calm", "Only the driver is in front"],
    p1Vi: ["Mọi thứ bình thường", "Phía trước chỉ có tài xế"],
    p2En: ["Passenger leans in", "Arms reach past the front seats"],
    p2Vi: ["Khách chồm lên", "Tay vượt qua hàng ghế trước"],
    p3En: ["Help is watching", "Video sent without sound or light"],
    p3Vi: ["Đã có người theo dõi", "Gửi video, không kêu không sáng"],
    p3Tone: "warn",
  },
  "rideshare-lost-item-scan": {
    p1En: ["Scan the back seat", "While the door is still open"],
    p1Vi: ["Quét hàng ghế sau", "Khi cửa xe còn đang mở"],
    p2En: ["Two things left behind", "Wallet on the left, phone on the right"],
    p2Vi: ["Sót lại hai món", "Ví bên trái, điện thoại bên phải"],
    p3En: ["Call the rider back", "The door has just closed"],
    p3Vi: ["Gọi khách quay lại", "Cửa vừa đóng"],
    p3Tone: "warn",
  },
  "rental-exterior-360-diff": {
    p1En: ["Line up with pickup photos", "Same corner, same angle"],
    p1Vi: ["Khớp với ảnh lúc giao", "Cùng góc xe, cùng hướng nhìn"],
    p2En: ["One new scuff", "About 11 cm on the lower bumper"],
    p2Vi: ["Một vết quẹt mới", "Khoảng 11 cm ở cản dưới"],
    p3En: ["Rim and tyre are fine", "Only the scuff goes in the report"],
    p3Vi: ["Mâm và lốp còn tốt", "Báo cáo chỉ ghi vết quẹt"],
    p3Tone: "warn",
  },
  "crowd-curb-parking-map": {
    p1En: ["Pass the parked cars", "These bays are taken"],
    p1Vi: ["Đi qua dãy xe đỗ", "Các chỗ này đã có xe"],
    p2En: ["Read the parking sign", "Parking is allowed here"],
    p2Vi: ["Đọc biển đỗ xe", "Đoạn này được phép đỗ"],
    p3En: ["Free bay found", "About 5.8 m, now on the map"],
    p3Vi: ["Tìm thấy chỗ trống", "Khoảng 5,8 m, đã lên bản đồ"],
    p3Tone: "ok",
  },
  "roadtrip-vlog-highlight": {
    p1En: ["Look for beauty", "Hillside road, nothing special yet"],
    p1Vi: ["Tìm cảnh đẹp", "Đường ven đồi, chưa có gì nổi bật"],
    p2En: ["The sea opens up", "Golden light and a wide view"],
    p2Vi: ["Biển mở ra", "Nắng vàng và tầm nhìn rộng"],
    p3En: ["Moment kept", "Added to today's 60 second film"],
    p3Vi: ["Đã giữ khoảnh khắc", "Thêm vào phim 60 giây hôm nay"],
    p3Tone: "ok",
  },
  "ubi-driving-behavior-score": {
    p1En: ["Good distance", "Plenty of room to the SUV ahead"],
    p1Vi: ["Khoảng cách tốt", "Còn rộng tới xe SUV phía trước"],
    p2En: ["Blue car cuts in", "From the left, you ease off"],
    p2Vi: ["Xe xanh tạt đầu", "Từ bên trái, bạn nhả ga"],
    p3En: ["Score stays at 93", "That braking was not your fault"],
    p3Vi: ["Giữ nguyên 93 điểm", "Cú phanh đó không phải lỗi của bạn"],
    p3Tone: "ok",
  },
  "glasses-sign-translation": {
    p1En: ["Look where you look", "A red sign far down the street"],
    p1Vi: ["Nhìn theo mắt bạn", "Biển đỏ ở phía xa"],
    p2En: ["Read the sign", "No entry, for vehicles only"],
    p2Vi: ["Đọc biển báo", "Cấm vào, chỉ áp dụng cho xe"],
    p3En: ["Open the menu board", "Now close enough to be useful"],
    p3Vi: ["Mở bảng thực đơn", "Đã đủ gần để xem"],
    p3Tone: "ok",
  },
  "paper-ledger-ocr": {
    p1En: ["Flatten the receipt", "Reading waits until the curl is gone"],
    p1Vi: ["Vuốt phẳng hóa đơn", "Chờ giấy hết cong mới đọc"],
    p2En: ["Spot the smudge", "The last digits read 83 or 33"],
    p2Vi: ["Thấy chỗ nhòe mực", "Hai số cuối là 83 hoặc 33"],
    p3En: ["The total is wrong", "9 rows give 13,235, not 3,104"],
    p3Vi: ["Số tổng bị sai", "9 dòng ra 13.235, không phải 3.104"],
    p3Tone: "warn",
  },
  "ai-photo-director": {
    p1En: ["Light is behind them", "The face is too dark"],
    p1Vi: ["Đang ngược sáng", "Khuôn mặt bị tối"],
    p2En: ["Walk round to the side", "The window becomes soft light"],
    p2Vi: ["Đi vòng sang bên", "Cửa kính thành nguồn sáng dịu"],
    p3En: ["Tap now", "Face lit, whole outfit in frame"],
    p3Vi: ["Bấm chụp ngay", "Mặt sáng, đủ dáng trong khung"],
    p3Tone: "ok",
  },
}

export function resolveScenarioPhases(
  rawUseCase: UseCase,
  localizedUseCase: UseCase,
  lang: Lang
): PhaseStep[] {
  const curated = CURATED_PHASES[rawUseCase.slug]
  if (curated) {
    return [
      {
        phase: 1,
        title: lang === "vi" ? curated.p1Vi[0] : curated.p1En[0],
        detail: lang === "vi" ? curated.p1Vi[1] : curated.p1En[1],
        tone: "scan",
      },
      {
        phase: 2,
        title: lang === "vi" ? curated.p2Vi[0] : curated.p2En[0],
        detail: lang === "vi" ? curated.p2Vi[1] : curated.p2En[1],
        tone: "analyze",
      },
      {
        phase: 3,
        title: lang === "vi" ? curated.p3Vi[0] : curated.p3En[0],
        detail: lang === "vi" ? curated.p3Vi[1] : curated.p3En[1],
        tone: curated.p3Tone,
      },
    ]
  }

  const wf = localizedUseCase.workflow
  const s1 = wf[0]
  const s2 = wf[1] ?? wf[0]
  const s3 = wf[wf.length - 1] ?? wf[0]

  const hasCrit =
    localizedUseCase.scene.type === "overlay" &&
    localizedUseCase.scene.insights.some((i) => i.level === "critical")
  const hasWarn =
    (localizedUseCase.scene.type === "overlay" &&
      localizedUseCase.scene.insights.some((i) => i.level === "warning")) ||
    localizedUseCase.scene.type === "glance"

  return [
    {
      phase: 1,
      title: s1?.title ?? (lang === "vi" ? "Quét & thu nhận khung hình" : "Scan & acquire frame"),
      detail: s1?.detail ?? "",
      tone: "scan",
    },
    {
      phase: 2,
      title: s2?.title ?? (lang === "vi" ? "Phát hiện & phân tích đặc trưng" : "Detect & evaluate"),
      detail: s2?.detail ?? "",
      tone: "analyze",
    },
    {
      phase: 3,
      title: s3?.title ?? (lang === "vi" ? "Kết luận & đưa ra hành động" : "Verdict & action"),
      detail: s3?.detail ?? "",
      tone: hasCrit ? "critical" : hasWarn ? "warn" : "ok",
    },
  ]
}

/**
 * Tracks synchronized live phase (1 -> 2 -> 3) from video playback or a smooth 6s cycle,
 * while letting users click any phase pill to jump/inspect that phase directly.
 */
export function useScenarioPhase({
  videoRef,
  hasVideo,
  isPlaying,
  reducedMotion,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>
  hasVideo: boolean
  isPlaying: boolean
  reducedMotion: boolean
}) {
  const [progress, setProgress] = useState<number>(reducedMotion ? 0.85 : 0.1)
  const [pinnedPhase, setPinnedPhase] = useState<1 | 2 | 3 | null>(null)

  useEffect(() => {
    if (reducedMotion) return
    if (hasVideo) {
      const el = videoRef.current
      if (!el) return
      let raf = 0
      const sync = () => {
        if (el.duration > 0 && Number.isFinite(el.duration)) {
          const p = Math.max(0, Math.min(1, el.currentTime / el.duration))
          setProgress(p)
        }
        if (!el.paused && !el.ended) {
          raf = requestAnimationFrame(sync)
        }
      }
      const onPlay = () => {
        setPinnedPhase(null)
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(sync)
      }
      const onTime = () => {
        if (el.duration > 0 && Number.isFinite(el.duration)) {
          setProgress(Math.max(0, Math.min(1, el.currentTime / el.duration)))
        }
      }
      onTime()
      if (!el.paused) {
        raf = requestAnimationFrame(sync)
      }
      el.addEventListener("play", onPlay)
      el.addEventListener("timeupdate", onTime)
      el.addEventListener("seeked", onTime)
      return () => {
        cancelAnimationFrame(raf)
        el.removeEventListener("play", onPlay)
        el.removeEventListener("timeupdate", onTime)
        el.removeEventListener("seeked", onTime)
      }
    }

    if (!isPlaying) return
    const start = performance.now()
    const id = window.setInterval(() => {
      const elapsed = ((performance.now() - start) % 6600) / 6600
      setProgress(elapsed)
    }, 180)
    return () => window.clearInterval(id)
  }, [videoRef, hasVideo, isPlaying, reducedMotion])

  const computedPhase: 1 | 2 | 3 =
    reducedMotion ? 3 : progress < 0.32 ? 1 : progress < 0.66 ? 2 : 3
  const activePhase: 1 | 2 | 3 = pinnedPhase ?? computedPhase

  const selectPhase = (target: 1 | 2 | 3) => {
    playSound("tick")
    setPinnedPhase(target)
    const ratio = target === 1 ? 0.12 : target === 2 ? 0.48 : 0.84
    setProgress(ratio)
    const el = videoRef.current
    if (el && el.duration > 0 && Number.isFinite(el.duration)) {
      el.currentTime = el.duration * ratio
    }
  }

  return { activePhase, progress, selectPhase }
}

/**
 * Flat, single-depth 3-Phase Camera AI Progression Strip (zero nested cards inside card, >=11px type floor).
 */
export function ScenarioPhaseBar({
  phases,
  activePhase,
  onSelectPhase,
  lang,
}: {
  phases: PhaseStep[]
  activePhase: 1 | 2 | 3
  onSelectPhase: (p: 1 | 2 | 3) => void
  lang: Lang
}) {
  const vi = lang === "vi"

  return (
    <div
      data-phase-pipeline=""
      data-active-phase={activePhase}
      className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {phases.map((step) => {
        const isActive = step.phase === activePhase

        const badgeColor =
          step.phase === 1 || step.phase === 2
            ? "text-[var(--sight-active)]"
            : step.tone === "critical"
              ? "text-[var(--sight-critical)]"
              : step.tone === "warn"
                ? "text-[var(--sight-warning)]"
                : "text-[var(--sight-ok)]"

        const activeTopBar =
          step.phase === 1 || step.phase === 2
            ? "bg-[var(--sight-active)]"
            : step.tone === "critical"
              ? "bg-[var(--sight-critical)]"
              : step.tone === "warn"
                ? "bg-[var(--sight-warning)]"
                : "bg-[var(--sight-ok)]"

        return (
          <button
            key={step.phase}
            type="button"
            onClick={() => onSelectPhase(step.phase)}
            aria-pressed={isActive}
            className={`relative flex items-start gap-2.5 px-3.5 py-2.5 text-left transition-colors ${
              isActive ? "bg-background" : "bg-card hover:bg-secondary/60"
            }`}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] ${activeTopBar}`}
              />
            )}
            <span className={`mt-0.5 shrink-0 ${badgeColor}`}>
              {step.phase === 1 ? (
                <ScanLine aria-hidden="true" className="size-4" />
              ) : step.phase === 2 ? (
                <Cpu aria-hidden="true" className="size-4" />
              ) : step.tone === "critical" ? (
                <Siren aria-hidden="true" className="size-4" />
              ) : step.tone === "warn" ? (
                <AlertTriangle aria-hidden="true" className="size-4" />
              ) : (
                <CheckCircle2 aria-hidden="true" className="size-4" />
              )}
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className={`font-mono text-[11px] font-semibold ${badgeColor}`}>
                  {`Phase ${step.phase}/3`} ·{" "}
                  {step.phase === 1
                    ? vi
                      ? "Quét"
                      : "Scan"
                    : step.phase === 2
                      ? vi
                        ? "Phân tích"
                        : "Analyze"
                      : step.tone === "critical"
                        ? vi
                          ? "Báo động"
                          : "Alert"
                        : step.tone === "warn"
                          ? vi
                            ? "Cảnh báo"
                            : "Warning"
                          : vi
                            ? "Kết luận"
                            : "Verdict"}
                </span>
                {isActive && (
                  <span className={`sight-live-pulse size-1.5 shrink-0 rounded-full bg-current ${badgeColor}`} />
                )}
              </div>
              <span className="truncate text-[13px] font-semibold text-foreground">
                {step.title}
              </span>
              <span className="line-clamp-1 text-[12px] text-muted-foreground">
                {step.detail}
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}

/**
 * In-Viewport Phase Optical Feedback:
 * - Phase 1: Sweeping translucent optical scan beam across the camera frame.
 * - Phase 3 Critical Emergency (e.g., EV Scooter Battery Fire): Pulsing Crimson Emergency Screen Vignette & Alarm Banner!
 */
export function CameraPhaseViewportEffects({
  slug,
  activePhase,
  phases,
  hasCriticalFireNow,
  isPhone,
  isGlance = false,
  lang,
}: {
  slug: string
  activePhase: 1 | 2 | 3
  phases: PhaseStep[]
  hasCriticalFireNow: boolean
  isPhone: boolean
  isGlance?: boolean
  lang: Lang
}) {
  const vi = lang === "vi"
  const current = phases[activePhase - 1]
  const isFireEmergency =
    (slug === "ev-parking-fire-watch" && (hasCriticalFireNow || activePhase === 3)) ||
    (activePhase === 3 && current?.tone === "critical" && slug === "ev-parking-fire-watch")

  const pillTone =
    isFireEmergency
      ? "border-red-400/70 bg-red-950/92 text-red-100"
      : activePhase === 1
        ? "border-sky-400/40 bg-[#09090b]/88 text-sky-200"
        : activePhase === 2
          ? "border-indigo-400/40 bg-[#09090b]/88 text-indigo-200"
          : current?.tone === "critical"
            ? "border-red-400/55 bg-[#09090b]/90 text-red-200"
            : current?.tone === "warn"
              ? "border-amber-400/45 bg-[#09090b]/88 text-amber-200"
              : "border-emerald-400/45 bg-[#09090b]/88 text-emerald-200"

  return (
    <>
      {/* Phase 1 Optical Scan Beam sweeping across the live camera surface */}
      {activePhase === 1 && (
        <div
          aria-hidden="true"
          className="sight-phase-scanbar pointer-events-none absolute inset-x-0 top-0 z-[11] h-14 bg-gradient-to-b from-transparent via-sky-400/15 to-sky-300/35"
        >
          <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-sky-300/85" />
        </div>
      )}

      {/* Crimson Emergency Screen Strobe Vignette during Fire / Thermal Runaway */}
      {isFireEmergency && (
        <div
          aria-hidden="true"
          data-fire-emergency-alert=""
          className="sight-fire-vignette pointer-events-none absolute inset-0 z-[14] rounded-[inherit]"
        />
      )}

      {/* Compact Live Phase Status Chip — placed at bottom-left on phone (top-left on glance) & top-center on widescreen */}
      <div
        className={`pointer-events-none absolute z-20 inline-flex max-w-[74%] items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium shadow-md backdrop-blur-md ${pillTone} ${
          isPhone
            ? isGlance
              ? "left-2.5 top-2.5"
              : "bottom-3 left-2.5"
            : "left-3 top-3 @lg:left-1/2 @lg:-translate-x-1/2"
        }`}
      >
        {isFireEmergency ? (
          <Siren aria-hidden="true" className="size-3.5 shrink-0 text-red-300" />
        ) : (
          <span
            className={`sight-live-pulse size-1.5 shrink-0 rounded-full ${
              activePhase === 1
                ? "bg-sky-400"
                : activePhase === 2
                  ? "bg-indigo-400"
                  : current?.tone === "warn"
                    ? "bg-amber-400"
                    : "bg-emerald-400"
            }`}
          />
        )}
        <span className="truncate">
          {isFireEmergency
            ? vi
              ? "Báo động cháy pin Scooter 78°C · Đã ngắt trụ sạc #12"
              : "Fire alert · Scooter battery 78°C · Power cut"
            : `P${activePhase}/3 · ${current?.title ?? ""}`}
        </span>
      </div>
    </>
  )
}
