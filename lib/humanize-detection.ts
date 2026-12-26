import type { Detection } from "@/registry/sightui/lib/sightui"
import type { Lang } from "@/lib/i18n"

type FriendlyEntry = {
  en: string
  vi: string
  noteEn?: string
  noteVi?: string
}

/**
 * Exact human-friendly labels & plain-language sub-notes for end-user camera UI
 * (Output 1: User View — zero raw X/Y/Z coordinates, zero developer float tokens).
 */
const EXACT_FRIENDLY_LABELS: Record<string, FriendlyEntry> = {
  // Field voice site report (electrical panel inspection)
  "panel · opening": {
    en: "Electrical panel open",
    vi: "Cánh tủ điện đang mở",
    noteEn: "LV-2 enclosure door unlocked",
    noteVi: "Tủ phân phối hạ thế LV-2",
  },
  "breakers · lv-2": {
    en: "LV-2 circuit breakers",
    vi: "Dàn cầu dao nhánh LV-2",
    noteEn: "5 rows · breaker switches ON",
    noteVi: "5 hàng CB đang đóng điện",
  },
  "b4 lug · heat wear": {
    en: "Breaker B4 lug · Overheated",
    vi: "Đầu cos CB B4 · Quá nhiệt",
    noteEn: "Check torque & replace within 48h",
    noteVi: "Kiểm tra lực siết & thay trong 48h",
  },

  // Luxury leather & brand authentication ("SOHN")
  "brand: sohn · font auth": {
    en: "Brand: SOHN · Verified",
    vi: "Thương hiệu: SOHN · Chính hãng",
    noteEn: "Font kerning & deboss depth matched",
    noteVi: "Khớp phông chữ & độ sâu dập chìm",
  },
  "grain emboss · auth": {
    en: "Brand: SOHN · Verified",
    vi: "Thương hiệu: SOHN · Chính hãng",
    noteEn: "Font kerning & deboss depth matched",
    noteVi: "Khớp phông chữ & độ sâu dập chìm",
  },
  "pebble grain & stitch": {
    en: "Pebble leather & saddle stitch",
    vi: "Vân da Pebble & Đường chỉ may",
    noteEn: "Natural grain · 9.2 stitches/inch",
    noteVi: "Vân da tự nhiên · 9.2 mũi/inch",
  },
  "metal clasp · auth": {
    en: "CNC palladium turn-lock",
    vi: "Khóa xoay kim loại chuẩn CNC",
    noteEn: "Crisp chamfer · zero plating pits",
    noteVi: "Cạnh vát sắc nét · không bọt rỗ",
  },

  // Kids living encyclopedia
  "7-spot ladybug": {
    en: "7-Spot Ladybug",
    vi: "Bọ rùa 7 chấm",
    noteEn: "Helpful garden beetle",
    noteVi: "Côn trùng có ích bắt rệp cây",
  },
  "hibiscus leaf": {
    en: "Hibiscus leaf",
    vi: "Lá dâm bụt răng cưa",
    noteEn: "Green leaf feeding the bloom",
    noteVi: "Gân lá dẫn nước nuôi hoa",
  },

  // Warehouse robot supervision
  "amr-07 · lidar slam": {
    en: "Warehouse Robot AMR-07",
    vi: "Robot chở hàng AMR-07",
    noteEn: "Auto-detouring safely",
    noteVi: "Đang lách chướng ngại an toàn",
  },
  "staff · huy #204 · shift a": {
    en: "Staff: Anthony Huynh (#204)",
    vi: "NV kho: Huỳnh Hoàng Ẩn (#204)",
    noteEn: "Morning shift · 4.2m ahead",
    noteVi: "Ca Sáng · Đứng cách 4.2m",
  },
  "blocked pallet · alert": {
    en: "Wooden pallet in aisle",
    vi: "Pallet gỗ chắn nửa lối đi",
    noteEn: "Detouring right with 0.6m clearance",
    noteVi: "Robot tự lách phải cách 0.6m",
  },
  "rack l12 · 48 boxes · 24v": {
    en: "Left Rack L-12 · 48 cartons",
    vi: "Kệ trái L-12 · 48 thùng hàng",
    noteEn: "24V industrial power units",
    noteVi: "Nguồn công nghiệp 24V · Đủ kệ",
  },
  "rack r12 · 64 boxes · iot": {
    en: "Right Rack R-12 · 64 cartons",
    vi: "Kệ phải R-12 · 64 thùng hàng",
    noteEn: "IoT sensor enclosures",
    noteVi: "Vỏ thiết bị IoT · Trống 2 ô",
  },

  // Hotel room checkout inspection
  "bed pillow · spotless": {
    en: "Bed linen · Clean & ready",
    vi: "Chăn gối giường · Sạch chuẩn",
  },
  "forgotten charger · bedside": {
    en: "Forgotten phone charger",
    vi: "Dây sạc khách để quên",
    noteEn: "Notify guest before departure",
    noteVi: "Nhắc khách ngay tại quầy lễ tân",
  },
  "guest note · nightstand": {
    en: "Note left on nightstand",
    vi: "Giấy ghi chú trên tủ đầu giường",
    noteEn: "Left by guest · highlighted",
    noteVi: "Vật khách bỏ quên · cần kiểm tra",
  },
  "forgotten paper · on desk": {
    en: "Document left on desk",
    vi: "Tờ tài liệu quên trên bàn",
    noteEn: "Guest A4 paper · notify front desk",
    noteVi: "Giấy tờ của khách · báo lễ tân",
  },
  "receipt slip · desk": {
    en: "Receipt slip on desk",
    vi: "Phiếu biên lai trên mặt bàn",
  },
  "chilled · 2/6 left": {
    en: "Chilled drinks · 2 of 6 left",
    vi: "Ngăn mát · Còn 2/6 lon",
  },
  "water · 4/4 free": {
    en: "Complimentary water · 4/4",
    vi: "Nước suối miễn phí · Đủ 4/4",
  },
  "4 drinks missing · +185k₫": {
    en: "4 minibar drinks used · +185k₫",
    vi: "Đã dùng 4 lon minibar · +185.000₫",
  },

  // Fridge & grocery
  "a · scallions · fresh 5d": {
    en: "A · Fresh scallions (5 days)",
    vi: "A · Hành lá tươi (còn 5 ngày)",
  },
  "b · 12 eggs · 3d left": {
    en: "B · 12 eggs (use in 3 days)",
    vi: "B · 12 quả trứng gà (còn 3 ngày)",
  },
  "c · spinach · cook in 24h": {
    en: "C · Baby spinach (cook today)",
    vi: "C · Cải bó xôi (nấu trong hôm nay)",
  },
  "basil tomato · 2g sugar ✓": {
    en: "Basil Marinara · Low sugar (2g) ✓",
    vi: "Sốt Cà Húng Quế · Ít đường (2g) ✓",
  },
  "sweet sauce · 18g sugar · peanut ✕": {
    en: "Sweet Sauce · Avoid (Peanut & 18g sugar)",
    vi: "Sốt Ngọt · Tránh dùng (Đậu phộng & 18g đường)",
  },
  "roasted sauce · 680mg na ⚠": {
    en: "Cream Sauce · High sodium (680mg)",
    vi: "Sốt Phô Mai · Muối cao (680mg)",
  },
  "herb beans · 7g fiber ✓": {
    en: "Herb Beans · Rich fiber (7g) ✓",
    vi: "Đậu Hầm Thảo Mộc · Giàu xơ (7g) ✓",
  },

  // AR tour guide, stylist, lego/chess, fnb, kitchen, pet
  "courtyard path": {
    en: "Heritage courtyard walk",
    vi: "Lối dạo sân cổ di tích",
  },
  "relief · 1694": {
    en: "Stone relief · Built 1694",
    vi: "Phù điêu đá cổ · Năm 1694",
  },
  "menu · fish noodles": {
    en: "Local dish: Fish noodle soup",
    vi: "Thực đơn dịch: Bún cá địa phương",
  },
  "olive overshirt": {
    en: "Olive overshirt · Balanced fit",
    vi: "Áo khoác sơ mi rêu · Vừa vai",
  },
  "cream trousers · fit": {
    en: "Cream trousers · Clean drape",
    vi: "Quần âu kem · Đứng phom chuẩn",
  },
  "leather derbies": {
    en: "Brown leather derby shoes",
    vi: "Giày da nâu · Phối hợp tông",
  },
  "sorted bricks": {
    en: "Sorted brick pile",
    vi: "Nhóm gạch lắp ráp đã gom",
  },
  "target 1×2 green": {
    en: "Needed piece: Green 1×2 brick",
    vi: "Mảnh đang tìm: Gạch xanh 1×2",
  },
  "chessboard · fen": {
    en: "Chessboard · Live position",
    vi: "Bàn cờ vua · Đã nhận thế cờ",
  },
  "center pawn fork": {
    en: "Best move: Center pawn fork",
    vi: "Nước đi hay: Tốt trung tâm bắt đôi",
  },
  barista: {
    en: "Barista on counter",
    vi: "Nhân viên pha chế tại quầy",
  },
  matcha: {
    en: "Iced matcha · Checked on bill",
    vi: "Ly Matcha · Đã khớp hóa đơn",
  },
  latte: {
    en: "Hot latte · Unbilled check",
    vi: "Ly Latte · Chưa nhập máy POS",
  },
  "pos terminal": {
    en: "Cashier POS screen",
    vi: "Màn hình tính tiền POS",
  },
  "veg board": {
    en: "Green board (Vegetables only)",
    vi: "Thớt xanh (Chuyên thái rau củ)",
  },
  "raw-meat board": {
    en: "Red board (Raw meat)",
    vi: "Thớt đỏ (Chuyên thịt sống)",
  },
  "raw beef": {
    en: "Raw beef portion",
    vi: "Phần thịt bò tươi sống",
  },
  "gloved hands · ok": {
    en: "Food-safe gloves worn",
    vi: "Đầu bếp đeo găng đạt chuẩn",
  },
  "cross-board slip · alert": {
    en: "Alert: Raw meat near veg board",
    vi: "Cảnh báo: Dao/thịt chạm sang thớt rau",
  },
  "litter box · ×4": {
    en: "Litter visits today: 4 times",
    vi: "Khay vệ sinh · Đi 4 lần hôm nay",
  },
  "food bowl": {
    en: "Food bowl · 75% eaten",
    vi: "Bát thức ăn · Đã ăn 75%",
  },
  "tabby cat": {
    en: "Miu (Tabby cat) · Active",
    vi: "Bé mèo Mướp · Khỏe mạnh",
  },

  // Factory, retail, construction, packing, gate, traffic, dashcam
  "bottle · cap ok": {
    en: "Bottle sealed properly",
    vi: "Chai đã đóng nắp chuẩn",
  },
  "bottle · uncapped": {
    en: "Missing cap · Auto-reject",
    vi: "Lỗi thiếu nắp · Gạt loại bỏ",
  },
  "2× bottle · uncapped": {
    en: "2 bottles missing caps",
    vi: "2 chai thiếu nắp liên tiếp",
  },
  "cashier #04 · 3h42m": {
    en: "Cashier Anthony (#04) · 3h 42m",
    vi: "Thu ngân Ẩn (#04) · Trực 3g42p",
  },
  "cust a · item #5": {
    en: "Customer A · Scanning item #5",
    vi: "Khách A · Đang quét món thứ 5",
  },
  "cust a · 5/5 items": {
    en: "Customer A · All 5 items billed",
    vi: "Khách A · Đủ 5/5 món trên bill",
  },
  "cart b · 1 missed": {
    en: "Cart B · 1 item left under basket",
    vi: "Xe Khách B · Sót 1 món dưới đáy giỏ",
  },
  "shelf · low stock": {
    en: "Shelf running low · Restock",
    vi: "Kệ vơi hàng · Cần châm thêm",
  },
  "shopper · browsing": {
    en: "Shopper in aisle",
    vi: "Khách đang chọn hàng",
  },
  "lane 3 · 0 staff": {
    en: "Lane 3 closed · Open backup lane",
    vi: "Quầy 3 trống · Gợi ý mở tăng cường",
  },
  "parcel box": {
    en: "Shipping carton #88412",
    vi: "Thùng đóng hàng #88412",
  },
  "t-shirt · m": {
    en: "Black T-shirt (Size M) · Packed",
    vi: "Áo thun đen cỡ M · Đã bỏ hộp",
  },
  "phone case": {
    en: "Clear phone case · Packed",
    vi: "Ốp lưng trong suốt · Đã bỏ hộp",
  },
  "tote gift · missing": {
    en: "Free canvas tote · Not packed yet",
    vi: "Túi vải quà tặng · Chưa bỏ vào hộp",
  },
  "zone b slab · l5 bim": {
    en: "Level 5 slab · 78% complete",
    vi: "Sàn tầng 5 Khu B · Đạt 78% tiến độ",
  },
  "fuel drums": {
    en: "Flammable drums nearby",
    vi: "Phuy vật liệu dễ cháy gần đó",
  },
  "crane hook": {
    en: "Overhead crane load",
    vi: "Móc cẩu tháp đang treo tải",
  },
  "l.v. hung #108 · 7h20m": {
    en: "Welder Anthony Huynh (#108) · 7h 20m",
    vi: "Thợ hàn Huỳnh Hoàng Ẩn (#108) · 7g20p",
  },
  "l.v. hung #108 · crane alert": {
    en: "Alert: Welder Anthony under crane zone",
    vi: "Cảnh báo: Thợ Ẩn đứng dưới vùng cẩu",
  },
  "workers · ppe ok": {
    en: "Crew wearing helmets & vests",
    vi: "Nhóm thợ đủ mũ & áo bảo hộ",
  },
  "hot-work · sparks": {
    en: "Welding sparks near drums (1.8m)",
    vi: "Tia lửa hàn gần phuy (cách 1.8m)",
  },
  "box truck": {
    en: "Delivery box truck · Authorized",
    vi: "Xe tải giao hàng · Đã cấp phép",
  },
  "exit gate": {
    en: "Barrier gate · Opening",
    vi: "Cổng chắn barrier · Đang mở",
  },
  cyclist: {
    en: "Cyclist ahead on right",
    vi: "Người đi xe đạp phía trước",
  },
  "parked car": {
    en: "Parked car on shoulder",
    vi: "Xe đỗ sát lề đường",
  },
  truck: {
    en: "Delivery truck",
    vi: "Xe tải vận chuyển",
  },
  car: {
    en: "Passenger car",
    vi: "Ô tô con",
  },
  person: {
    en: "Pedestrian",
    vi: "Người đi bộ",
  },
  face: {
    en: "Human face · Auto-redacted",
    vi: "Con người (Khuôn mặt) · Đã che",
  },
  plate: {
    en: "Vehicle license plate · Auto-redacted",
    vi: "Biển số xe ô tô · Đã che",
  },
  "room 104 · open": {
    en: "Room 104 · Door open (No person yet)",
    vi: "Cửa phòng 104 đang mở",
  },
  resident: {
    en: "Resident · Walking in hallway",
    vi: "Cư dân bước ra hành lang",
  },

  // Resale, declutter, interior, meal 3D, repair, training, music, solar, EV, apartment
  "mirrorless · grade a-": {
    en: "Mirrorless camera · Condition A-",
    vi: "Máy ảnh Mirrorless · Độ mới A-",
  },
  "kit lens · clean": {
    en: "Zoom lens · Clean glass",
    vi: "Ống kính đi kèm · Kính trong sạch",
  },
  "base scuff · minor": {
    en: "Tiny bottom scratch noted",
    vi: "Vết xước nhẹ dưới đáy máy",
  },
  "folded stacks": {
    en: "Folded knitwear stack",
    vi: "Chồng áo gấp gọn",
  },
  "hanging coats · 6": {
    en: "6 hanging coats",
    vi: "6 áo khoác đang treo",
  },
  "lower drawers": {
    en: "Lower drawer section",
    vi: "Hộc ngăn kéo bên dưới",
  },
  "open bay · 58 cm wide": {
    en: "Empty shelf space · Fits 58 cm box",
    vi: "Khoang trống · Vừa hộp rộng 58 cm",
  },
  "wall · 418 cm": {
    en: "Main wall · 4.18 m wide",
    vi: "Mảng tường chính · Rộng 4.18 m",
  },
  "window · 242×165": {
    en: "Window frame · 242 × 165 cm",
    vi: "Khung cửa sổ · 242 × 165 cm",
  },
  "outlet · 38 cm": {
    en: "Wall socket · 38 cm off floor",
    vi: "Ổ cắm điện · Cao 38 cm từ sàn",
  },
  "bowl · 680 ml": {
    en: "Noodle bowl (~680 ml)",
    vi: "Tô phở bò (~680 ml)",
  },
  "brisket · 145 g": {
    en: "Sliced beef (~145 g · 34g protein)",
    vi: "Thịt bò chín (~145 g · 34g đạm)",
  },
  "noodles · 220 g": {
    en: "Rice noodles (~220 g)",
    vi: "Bánh phở (~220 g)",
  },
  "left brass nut · ¼ turn": {
    en: "Turn this brass nut ¼ clockwise",
    vi: "Xoay ốc đồng này ¼ vòng theo chiều kim",
  },
  "c chord · grip": {
    en: "C Major chord hand shape",
    vi: "Thế bấm hợp âm Đô trưởng (C)",
  },
  "ring · b string": {
    en: "Lift ring finger slightly off B string",
    vi: "Nâng nhẹ ngón áp út khỏi dây Si (B)",
  },
  "sound hole · ref": {
    en: "Guitar sound hole aligned",
    vi: "Đã căn chuẩn thùng đàn",
  },
  "pcb · r4 target": {
    en: "Solder pad R4 on circuit board",
    vi: "Chân linh kiện R4 cần hàn",
  },
  "parts tray": {
    en: "Component tray",
    vi: "Khay đựng linh kiện",
  },
  "left hand · hold": {
    en: "Steadying hand · Safe distance",
    vi: "Tay giữ bo mạch · Đúng khoảng cách",
  },
  "soldering iron · 45°": {
    en: "Soldering tip · Good 45° angle",
    vi: "Mũi mỏ hàn · Nghiêng chuẩn 45°",
  },
  "cracked cell · b4": {
    en: "Panel B4 · Hot cracked solar cell",
    vi: "Tấm pin B4 · Nứt cell phát nhiệt",
  },
  "row 2 · scanning": {
    en: "Solar Row 2 · Normal temp",
    vi: "Dãy pin số 2 · Nhiệt ổn định",
  },
  "array 1 · ok": {
    en: "Solar Array 1 · Healthy",
    vi: "Cụm pin 1 · Hoạt động tốt",
  },
  "array 3 · ok": {
    en: "Solar Array 3 · Healthy",
    vi: "Cụm pin 3 · Hoạt động tốt",
  },
  "battery smoke · 78 °c": {
    en: "Danger: Battery overheating (78°C)",
    vi: "Nguy hiểm: Pin xe bốc nhiệt 78°C",
  },
  "thermal runaway · alert": {
    en: "Fire risk · Power cut triggered",
    vi: "Nguy cơ cháy pin · Đã ngắt điện trụ",
  },
  "heat spike · bay 12": {
    en: "Bay 12 · Rising temperature",
    vi: "Khoang 12 · Nhiệt độ tăng nhanh",
  },
  "charger 12 · 44 °c": {
    en: "Charger #12 · Warm (44°C)",
    vi: "Trụ sạc #12 · Ấm nhẹ (44°C)",
  },
  "charger · power cut": {
    en: "Charger breaker auto-disconnected",
    vi: "Trụ sạc đã tự ngắt nguồn an toàn",
  },
  "ev · bay a": {
    en: "EV Car (Bay A) · 34°C normal",
    vi: "Ô tô điện Khoang A · 34°C bình thường",
  },
  "scooter · bay 12": {
    en: "E-Scooter #12 · Early battery heat risk",
    vi: "Xe Scooter #12 · Cảnh báo sớm pin nóng ngầm",
  },
  "step crack · 1.8 mm": {
    en: "Wall crack (1.8 mm wide)",
    vi: "Vết nứt tường răng cưa (1.8 mm)",
  },
  "damp blister": {
    en: "Moisture stain & paint blister",
    vi: "Vệt thấm ẩm làm phồng sơn",
  },
  "window seal": {
    en: "Damp window corner seal",
    vi: "Mép cửa sổ thấm ẩm phồng sơn",
  },
  "baseboard · ok": {
    en: "Floor baseboard · Straight & dry",
    vi: "Len chân tường · Khô ráo đạt chuẩn",
  },
  "bumper dent · 18 cm": {
    en: "Rear bumper dent (18 cm) · 4.25M₫",
    vi: "Vết móp cản sau (18 cm) · 4.25tr₫",
  },
  "left taillight · ok": {
    en: "Left taillight · Intact (0₫)",
    vi: "Đèn hậu trái · Nguyên vẹn (0₫)",
  },
  "right taillight · ok": {
    en: "Right taillight · Intact (0₫)",
    vi: "Đèn hậu phải · Nguyên vẹn (0₫)",
  },
  "quarter panel · ok": {
    en: "Side panel · No damage (0₫)",
    vi: "Hông vè sau · Không trầy móp (0₫)",
  },
  "plate · verified live": {
    en: "License plate · Live shot verified",
    vi: "Biển số xe · Đã xác thực quay thật",
  },
  "forearm baseline": {
    en: "Skin tone & lighting matched",
    vi: "Đã khớp vùng da & ánh sáng chuẩn",
  },
  "skin spot roi": {
    en: "Tracked spot · 2.1 mm (Unchanged)",
    vi: "Nốt theo dõi · Ø 2.1 mm (Không đổi)",
  },
  "mm scale card": {
    en: "10 mm ruler scale locked",
    vi: "Đã khóa thước đo chuẩn 10 mm",
  },
  "tomato canopy": {
    en: "Tomato plant foliage",
    vi: "Tán cây cà chua",
  },
  "leaf · early blight": {
    en: "Leaf with Early Blight spots",
    vi: "Lá nhiễm đốm vòng nấm sớm",
  },
  "concentric spot": {
    en: "7 fungal spots detected",
    vi: "Phát hiện 7 ổ đốm nấm trên lá",
  },
  "yellowing margin": {
    en: "Yellowing leaf edge",
    vi: "Viền lá chuyển vàng",
  },
  "stem & fruit": {
    en: "Main stem & fruit · Healthy",
    vi: "Thân chính & quả non · Khỏe mạnh",
  },

  // Vehicle cabins, dashcams and street scenes
  "receipt · curled": { en: "Receipt · still curled", vi: "Hóa đơn · còn cong" },
  "receipt · flat": { en: "Receipt · ready to read", vi: "Hóa đơn · đã phẳng" },
  "handwritten ledger": { en: "Notebook · 9 rows", vi: "Sổ tay · 9 dòng" },
  "smudged digit · 83?": { en: "Smudged number · 83?", vi: "Số bị nhòe · 83?" },
  "written total · 3104": { en: "Written total · 3,104", vi: "Tổng ghi tay · 3.104" },
  "no entry sign": { en: "No entry · vehicles", vi: "Cấm xe đi vào" },
  "menu board": { en: "Menu board", vi: "Bảng thực đơn" },
  "front wheel": { en: "Front wheel", vi: "Bánh trước" },
  "door opening": { en: "Door opening", vi: "Cửa đang mở" },
  "no left turn · 06:00-09:00": { en: "No left turn · 06:00 to 09:00", vi: "Cấm rẽ trái · 06:00 đến 09:00" },
  "work cone": { en: "Work cone", vi: "Cọc tiêu" },
  "left arrow · restricted now": { en: "Left arrow · not now", vi: "Mũi tên trái · đang cấm" },
  "pothole": { en: "Pothole", vi: "Ổ gà" },
  "suv in water": { en: "SUV standing in water", vi: "Xe SUV đứng trong nước" },
  "flooded lane": { en: "Flooded lane", vi: "Làn bị ngập" },
  "concrete pillar": { en: "Concrete pillar", vi: "Cột bê tông" },
  "parked scooters": { en: "Parked scooters", vi: "Dãy xe máy đỗ" },
  "alley wall": { en: "Wall on the left", vi: "Tường bên trái" },
  "person in frame": { en: "Person in frame", vi: "Người trong khung" },
  "face · backlit": { en: "Face · too dark", vi: "Khuôn mặt · bị tối" },
  "face · good light": { en: "Face · nicely lit", vi: "Khuôn mặt · đủ sáng" },
  "shoulder bag": { en: "Shoulder bag", vi: "Túi đeo vai" },
  "driver face": { en: "Driver", vi: "Người lái" },
  "driver face · nodding": { en: "Driver · head dropping", vi: "Người lái · đang gục" },
  "eyes open": { en: "Eyes open", vi: "Mắt mở" },
  "eyes closed": { en: "Eyes closed", vi: "Mắt nhắm" },
  "steering wheel": { en: "Steering wheel", vi: "Vô lăng" },
  "oncoming headlights": { en: "Oncoming headlights", vi: "Đèn xe ngược chiều" },
  "cyclist · no front light": { en: "Cyclist · no front light", vi: "Xe đạp · không đèn trước" },
  "right lane line": { en: "Right lane line", vi: "Vạch làn bên phải" },
  "baby · belted": { en: "Baby · belt on", vi: "Em bé · đã cài dây" },
  "child seat": { en: "Child seat", vi: "Ghế trẻ em" },
  "dog on seat": { en: "Dog on the seat", vi: "Cún trên ghế" },
  "passenger asleep": { en: "Passenger asleep", vi: "Khách đang ngủ" },
  "driver": { en: "Driver", vi: "Người lái" },
  "rear quiet zone": { en: "Rear quiet zone", vi: "Vùng yên phía sau" },
  "right hand": { en: "Right hand", vi: "Tay phải" },
  "two-finger gesture": { en: "Two fingers · volume", vi: "Hai ngón · âm lượng" },
  "center screen": { en: "Center screen", vi: "Màn hình giữa" },
  "driver glance": { en: "Driver's glance", vi: "Ánh mắt người lái" },
  "left hand · steering": { en: "Left hand on the wheel", vi: "Tay trái trên vô lăng" },
  "right hand · steering": { en: "Right hand on the wheel", vi: "Tay phải trên vô lăng" },
  "passer-by · ignored": { en: "Walking past · ignored", vi: "Đi ngang · bỏ qua" },
  "person at window": { en: "Person at the window", vi: "Người áp sát cửa kính" },
  "person touching handle": { en: "Hand on the car door", vi: "Có tay chạm cửa xe" },
  "door handle": { en: "Door handle", vi: "Tay nắm cửa" },
  "driver head": { en: "Driver · eyes ahead", vi: "Người lái · nhìn trước" },
  "driver head · mirror check": { en: "Driver · checking mirror", vi: "Người lái · nhìn gương" },
  "side mirror": { en: "Side mirror", vi: "Gương bên" },
  "yellow pillar": { en: "Yellow pillar", vi: "Cột vàng" },
  "pillar code · b2 e14": { en: "Floor B2 · Pillar E14", vi: "Tầng B2 · Cột E14" },
  "exit sign": { en: "Exit sign", vi: "Biển lối ra" },
  "crossing white sedan": { en: "White sedan crossing", vi: "Sedan trắng cắt ngang" },
  "valet attendant": { en: "Garage staff", vi: "Nhân viên bãi xe" },
  "valet attendant · reaching in": { en: "Garage staff · reaching in", vi: "Nhân viên · với tay vào" },
  "glovebox closed": { en: "Glovebox closed", vi: "Hộc đồ đóng" },
  "glovebox open": { en: "Glovebox open", vi: "Hộc đồ đang mở" },
  "passenger door": { en: "Passenger door", vi: "Cửa bên phụ" },
  "passenger door open": { en: "Passenger door open", vi: "Cửa bên phụ đang mở" },
  "new scuff · front bumper": { en: "New scuff on the bumper", vi: "Vết quẹt mới ở cản trước" },
  "front wheel · ok": { en: "Front wheel · fine", vi: "Bánh trước · còn tốt" },
  "fog lamp · ok": { en: "Fog lamp · fine", vi: "Đèn sương mù · còn tốt" },
  "left-behind wallet": { en: "Wallet left behind", vi: "Ví để quên" },
  "left-behind phone": { en: "Phone left behind", vi: "Điện thoại để quên" },
  "rear door open": { en: "Rear door open", vi: "Cửa sau đang mở" },
  "rear door closed": { en: "Rear door closed", vi: "Cửa sau đã đóng" },
  "sea view · golden hour": { en: "Sea view · golden light", vi: "Cảnh biển · nắng vàng" },
  "coastal cliff": { en: "Coastal cliff", vi: "Vách đá ven biển" },
  "coastal bend": { en: "Coastal bend", vi: "Khúc cua ven biển" },
  "rear passenger leaning in": { en: "Rear passenger leaning in", vi: "Khách sau chồm lên" },
  "parking sign": { en: "Parking allowed", vi: "Biển cho đỗ xe" },
  "free parking bay": { en: "Free parking bay", vi: "Chỗ đỗ còn trống" },
  "lead suv": { en: "SUV ahead", vi: "Xe SUV phía trước" },
  "car cutting in": { en: "Car cutting in", vi: "Xe tạt đầu" },
  "car ahead": { en: "Car ahead", vi: "Xe phía trước" },
}

export function humanizeDetectionLabel(rawLabel: string, lang: Lang): string {
  const key = rawLabel.trim().toLowerCase()
  const found = EXACT_FRIENDLY_LABELS[key]
  if (found) return lang === "vi" ? found.vi : found.en

  // Clean fallback: capitalize first letter and replace technical separators nicely
  const cleaned = rawLabel.replace(/\s*·\s*auth\b/i, lang === "vi" ? " · Chính hãng" : " · Verified")
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

export function humanizeDetectionNote(
  rawLabel: string,
  lang: Lang,
  fallbackEn?: string,
  fallbackVi?: string
): string | undefined {
  const key = rawLabel.trim().toLowerCase()
  const found = EXACT_FRIENDLY_LABELS[key]
  if (found) {
    return lang === "vi" ? (found.noteVi ?? fallbackVi) : (found.noteEn ?? fallbackEn)
  }
  return lang === "vi" ? fallbackVi : fallbackEn
}

export function buildFriendlyLabelMap(detections: Detection[], lang: Lang): Record<string, string> {
  const out: Record<string, string> = {}
  for (const d of detections) {
    out[d.label] = humanizeDetectionLabel(d.label, lang)
  }
  return out
}

/**
 * Generates an actionable MCP / Function-Calling payload and SightUI TSX code snippet
 * for Output 2 (AI Agent & Developer Code Console).
 */
export function buildAgentActionAndCode(params: {
  lang?: Lang
  slug: string
  components: string[]
  detections: Detection[]
}): {
  toolName: string
  toolArgsJson: string
  tsxSnippet: string
} {
  const { slug, components, detections } = params
  const top = detections[0]

  const toolPreset: Record<string, { name: string; args: Record<string, unknown> }> = {
    "field-voice-site-report": {
      name: "create_maintenance_ticket",
      args: {
        asset_id: "LV-2",
        component: "breaker_B4_bottom_lug",
        defect: "thermal_oxidation_discoloration",
        sla_hours: 48,
        recommended_action: "retorque_and_replace_copper_lug",
        evidence_timestamp_sec: 11.0,
      },
    },
    "luxury-auth-check": {
      name: "issue_authentication_certificate",
      args: {
        detected_brand: "SOHN",
        typography_kerning_match: 0.988,
        pebble_grain_topology: 0.984,
        saddle_stitch_spi: 9.2,
        hardware_cnc_match: 0.976,
        verdict: "AUTHENTIC",
      },
    },
    "warehouse-robot-supervision": {
      name: "update_amr_slam_navigation",
      args: {
        unit_id: "AMR-07",
        aisle: "B-12",
        scanned_inventory: { "L-12": 48, "R-12": 64, total_cartons: 112 },
        obstacle_avoidance: { type: "pallet", clearance_m: 0.6 },
        authorized_staff_ahead: { id: "WH-204", name: params.lang === "vi" ? "Huỳnh Hoàng Ẩn" : "Anthony Huynh", distance_m: 4.2 },
      },
    },
    "hotel-room-inspection": {
      name: "settle_checkout_and_alert_guest",
      args: {
        minibar_remaining: "6/10",
        consumed_charge_vnd: 185000,
        auto_refund_deposit_vnd: 815000,
        forgotten_items: ["bedside_white_charger", "desk_a4_document"],
      },
    },
    "insurance-60s-claim": {
      name: "approve_instant_claim_payout",
      args: {
        damage_zone: "rear_bumper_18x12cm",
        severity_tier: "2/5",
        gross_repair_vnd: 4250000,
        deductible_vnd: 500000,
        net_payout_vnd: 3750000,
        anti_spoof_live_video: true,
      },
    },
  }

  const chosen = toolPreset[slug] ?? {
    name: "emit_vision_event",
    args: {
      scenario: slug,
      primary_target: top?.label ?? "none",
      confidence: top ? Number(top.confidence.toFixed(3)) : 0.96,
      bbox_xywh_norm: top ? top.box.map((n) => Number(n.toFixed(3))) : [0, 0, 0, 0],
      active_tracks: detections.length,
    },
  }

  const primaryComp = components[0] ?? "detection-overlay"
  const pascal = primaryComp
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("")

  const tsxSnippet = `import { ${pascal} } from "@/components/sightui/${primaryComp}"

export function CameraHud({ videoRef, detections }) {
  return (
    <${pascal}
      media={videoRef}
      detections={detections}
      fit="cover"
    />
  )
}`

  return {
    toolName: chosen.name,
    toolArgsJson: JSON.stringify(chosen.args, null, 2),
    tsxSnippet,
  }
}
