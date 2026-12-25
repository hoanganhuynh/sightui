import type { UseCase, UseCaseScene } from "@/content/use-cases"
import { DOMAIN_VI } from "@/content/i18n/site-vi"
import type { Lang } from "@/lib/i18n"

type UseCaseSceneVi =
  | { type: "overlay"; insights: { title: string; detail: string }[] }
  | { type: "capture"; checklist: string[] }
  | { type: "answer"; question: string; answer: string }
  | {
      type: "machine"
      doing: string
      next: string
      request?: { title: string; detail: string }
    }
  | { type: "glance"; cueText: string; reason: string }
  | { type: "privacy" }
  | { type: "events"; typeLabels: Record<string, string>; cameraNames: Record<string, string> }

type UseCaseTranslation = {
  title: string
  tagline: string
  device: string
  problem: string
  withoutAi: string
  withAi: string
  workflow: { title: string; detail: string }[]
  outcomes: string[]
  value: string
  backend: string
  scene: UseCaseSceneVi
}

export const USE_CASES_VI: Record<string, UseCaseTranslation> = {
  "smart-traffic-signals": {
    title: "Điều tiết đèn giao thông thông minh",
    tagline: "Chỉnh nhịp đèn theo mật độ xe thực tế và giữ nhịp xanh an toàn cho người qua đường.",
    device: "Camera ngã tư có sẵn + hộp AI xử lý tại tủ điều khiển đèn",
    problem:
      "Chu kỳ đèn cố định gây lãng phí đèn xanh ở hướng vắng trong khi các làn khác ùn ứ, còn tình huống suýt va chạm chỉ được biết khi có phản ánh.",
    withoutAi: "Người trực nhìn hàng chục màn hình ngã tư và đèn vẫn chạy theo bộ đếm cố định.",
    withAi: "“Vạch qua đường phía Nam đang có người — kéo dài pha đi bộ thêm 6 giây” kèm số hàng đợi từng hướng.",
    workflow: [
      { title: "Thu nhận", detail: "Camera ngã tư đẩy luồng về hộp xử lý biên tại tủ tín hiệu." },
      { title: "Nhận diện", detail: "Model đếm lượng xe theo làn và bám người đi bộ qua đường." },
      { title: "Quyết định", detail: "SightUI hiển thị độ dài hàng đợi và đề xuất thay đổi pha đèn." },
      { title: "Hành động", detail: "Bộ điều khiển áp dụng nhịp mới; người vận hành thấy rõ lý do." },
    ],
    outcomes: [
      "Hiện độ dài hàng đợi từng hướng thay vì một rừng khung rối mắt",
      "Xung đột người đi bộ gom thành một thẻ kèm khung hình bằng chứng",
      "Mọi lần đổi nhịp đèn đều kèm giải thích bằng tiếng Việt dễ hiểu",
    ],
    value: "Giảm thời gian chờ đèn đỏ vô ích, tăng an toàn qua đường và có nhật ký minh bạch.",
    backend: "Python · YOLO + ByteTrack tại biên, phát qua WebSocket",
    scene: {
      type: "overlay",
      insights: [
        { title: "Có người tại vạch qua đường phía Nam", detail: "Kéo dài pha đi bộ thêm 6 giây" },
        { title: "Hướng Tây: 1 xe tải, 1 xe con", detail: "Hàng chờ ngắn — ưu tiên xanh cho hướng Bắc" },
        { title: "Chưa phát hiện vượt đèn đỏ chu kỳ này", detail: "Lưu ảnh bằng chứng 24 giờ" },
      ],
    },
  },
  "natural-language-security": {
    title: "Giám sát an ninh biết suy luận ngữ cảnh",
    tagline: "Phân biệt shipper với người trèo tường, và tìm lại hàng giờ video chỉ bằng một câu gõ.",
    device: "Camera cổng & vòng ngoài + dịch vụ tìm kiếm ngôn ngữ tự nhiên (VLM)",
    problem:
      "Cảnh báo chuyển động kêu liên tục vì chó chạy hay lá rụng khiến bảo vệ bỏ qua; khi có sự cố phải tua thủ công cả buổi.",
    withoutAi: "Báo động giả vài phút một lần và mất hàng giờ tua tìm đúng đoạn video.",
    withAi: "Gõ “xe tải trắng rời bãi sau 2 giờ chiều” và bấm nhảy thẳng đến đúng giây.",
    workflow: [
      { title: "Thu nhận", detail: "Camera cổng ghi hình liên tục theo ca." },
      { title: "Nhận diện", detail: "Model thị giác-ngôn ngữ gắn nhãn đối tượng và hành động theo ngữ cảnh." },
      { title: "Quyết định", detail: "SightUI trả lời kèm mức độ chắc chắn thật thà và chip mốc thời gian." },
      { title: "Hành động", detail: "Bấm một lần để tua ngay trình phát tới khoảnh khắc đó." },
    ],
    outcomes: [
      "Tìm kiếm như chat thay vì ngồi tua timeline",
      "Câu trả lời chưa chắc sẽ báo rõ “Chưa chắc chắn” thay vì đoán bừa",
      "Shipper và cư dân không bị báo nhầm như người lạ đột nhập",
    ],
    value: "Bảo vệ tin tưởng lại cảnh báo, tra cứu sự cố chỉ mất vài phút thay vì cả buổi.",
    backend: "Python · API VLM trả về chuẩn JSON VisionAnswerData",
    scene: {
      type: "answer",
      question: "Tìm xe tải thùng trắng rời bãi sau 14:00",
      answer: "Xe tải thùng trắng đi qua barie cổng Bắc lúc 14:23:08. Tài xế xuất trình thẻ tại bốt; không có người đi bộ khác theo sau.",
    },
  },
  "senior-care-virtual-nurse": {
    title: "Điều dưỡng ảo chăm sóc người lớn tuổi",
    tagline: "Phát hiện sớm dấu hiệu bất thường chứ không đợi té ngã, đồng thời giữ riêng tư không lưu video.",
    device: "Camera gia đình chạy AI tại chỗ (chỉ lưu khung xương & trạng thái)",
    problem:
      "Hệ thống cũ chỉ kêu sau khi đã xảy ra tai nạn. Gia đình cần phát hiện sớm: đi chậm lại, quên uống thuốc hoặc ở trong nhà vệ sinh quá lâu.",
    withoutAi: "Nhân viên trực đêm nhìn hành lang trống và không biết có người vừa rời phòng.",
    withAi: "“Phòng 104 mở cửa 6 phút — chưa quay lại” ghim trên đầu kèm loa hỏi thăm trước.",
    workflow: [
      { title: "Thu nhận", detail: "Camera xử lý tại chỗ, chỉ giữ trạng thái và khung xương." },
      { title: "Nhận diện", detail: "Model học thói quen hàng ngày và nhận ra thay đổi nhỏ." },
      { title: "Quyết định", detail: "SightUI mở sự kiện nhẹ nhàng; ưu tiên phát giọng nói hỏi thăm." },
      { title: "Hành động", detail: "Không phản hồi sau 15 giây: gọi người thân và nối y tế." },
    ],
    outcomes: [
      "Phòng cần kiểm tra được ghim kèm đúng tên hành lang",
      "Ghi nhận sớm dấu hiệu đi chậm, quên thuốc trước khi xảy ra ngã",
      "Không truyền video nhạy cảm lên đám mây",
    ],
    value: "Hỗ trợ kịp thời cho người cao tuổi, giảm áp lực trực đêm và giữ trọn riêng tư.",
    backend: "Edge AI · Model tư thế ONNX gửi JSON CameraEvent",
    scene: {
      type: "events",
      typeLabels: {
        "out-of-room": "Ra khỏi phòng 6 phút",
        medicine: "Chưa thấy uống thuốc",
        gait: "Dáng đi chậm hơn tuần trước",
      },
      cameraNames: { "wing-b": "Hành lang Khu B", "room-112": "Phòng 112", "wing-a": "Hành lang Khu A" },
    },
  },
  "construction-safety-progress": {
    title: "Giám sát an toàn & tiến độ công trường",
    tagline: "Hiểu bối cảnh nguy hiểm thay vì chỉ soi mũ bảo hộ, và đối chiếu thực tế với bản vẽ BIM.",
    device: "Camera góc rộng công trường + mô hình thiết kế 3D (BIM)",
    problem:
      "Kỹ sư không thể trực mọi phân khu, còn báo cáo tiến độ phải đi bộ chấm tay. Nguy hiểm thật nằm ở ngữ cảnh: công nhân đứng sau xe lùi hay hàn gần chất dễ cháy.",
    withoutAi: "Bảo vệ thấy xe tải và công nhân trong sân và phải tự phán đoán rủi ro.",
    withAi: "“Công nhân-3 đứng cách xe tải 4 m — cảnh báo tài xế” kèm trạng thái đồ bảo hộ từng người.",
    workflow: [
      { title: "Thu nhận", detail: "Camera góc rộng bao quát cổng, vận thăng và các khu thi công." },
      { title: "Nhận diện", detail: "Model nhận diện người, đồ PPE, xe cơ giới, điểm hàn và vùng nguy hiểm." },
      { title: "Quyết định", detail: "SightUI ghép ngữ cảnh thành cảnh báo rõ ràng tại đúng phân khu." },
      { title: "Hành động", detail: "Bật còi/loa cảnh báo tại chỗ và tự lập báo cáo BIM cuối ngày." },
    ],
    outcomes: [
      "Cảnh báo ngữ cảnh nêu rõ người, phương tiện và khu vực",
      "Kiểm tra đồ bảo hộ gắn theo từng cá nhân thay vì chung cả khung",
      "Ghi chú tiến độ hằng ngày kiểu “Sàn Khu B tầng 5 chậm 2 ngày”",
    ],
    value: "Giảm tai nạn lao động nghiêm trọng và minh bạch tiến độ với chủ đầu tư.",
    backend: "Golang · Worker ONNX phát luồng DetectionFrame qua SSE",
    scene: {
      type: "overlay",
      insights: [
        { title: "Công nhân-3 đứng cách xe tải 4 m", detail: "Phát loa cảnh báo khu vực & báo tài xế" },
        { title: "Công nhân-3: đã đội mũ & áo phản quang", detail: "Đạt chuẩn PPE" },
        { title: "Đối chiếu BIM cuối ngày", detail: "Sàn Khu B tầng 5 — chậm 2 ngày so với kế hoạch" },
      ],
    },
  },
  "retail-store-operations": {
    title: "Vận hành siêu thị & cửa hàng bán lẻ",
    tagline: "Mở thêm quầy trước khi ùn khách, báo châm hàng kịp lúc và giảm thất thoát thu ngân.",
    device: "Camera trần phía trên quầy thu ngân và các dãy kệ",
    problem:
      "Quản lý chỉ biết hàng chờ đông hay kệ trống khi khách phàn nàn. Họ cần số lượng thực tế từng khu vực và gợi ý hành động ngay.",
    withoutAi: "Quản lý thấy cửa hàng đông người và xử lý chậm sau khi khách đợi lâu.",
    withAi: "“Quầy 2 đang xếp 4 người — mở thêm quầy 3” chỉ cần một chạm báo nhân viên.",
    workflow: [
      { title: "Thu nhận", detail: "Camera trần bao quát quầy tính tiền và lối đi kệ hàng." },
      { title: "Nhận diện", detail: "Đếm khách theo vùng và phát hiện khoảng trống trên kệ." },
      { title: "Quyết định", detail: "SightUI đối chiếu với ngưỡng định biên và quy tắc tồn kệ." },
      { title: "Hành động", detail: "Nhân viên nhận nhắc việc qua đồng hồ hoặc tai nghe đúng số quầy/kệ." },
    ],
    outcomes: [
      "Hiện một con số rõ ràng cho từng quầy thay vì đống khung thô",
      "Báo châm hàng trước khi kệ cạn sạch",
      "Chỉ đếm lượt khách, tuyệt đối không nhận diện danh tính",
    ],
    value: "Giảm thời gian chờ thanh toán, kệ luôn đầy và hạn chế thất thoát tại quầy.",
    backend: "Rust · Dịch vụ axum phát bộ đếm theo từng vùng",
    scene: {
      type: "overlay",
      insights: [
        { title: "Quầy 2 có 4 khách đang đợi", detail: "Vượt ngưỡng 3 — cần mở thêm quầy 3" },
        { title: "Kệ bánh kẹo trống 40%", detail: "Châm thêm hàng trước giờ cao điểm tối" },
        { title: "Số món giỏ hàng khớp hoá đơn quét", detail: "Không phát hiện lệch tại thu ngân" },
      ],
    },
  },
  "fnb-loss-control": {
    title: "Chuỗi F&B kiểm soát thất thoát & tốc độ phục vụ",
    tagline: "Đối chiếu từng ly đồ uống pha ra với máy POS và nhắc dọn bàn tự động.",
    device: "CCTV có sẵn tại quầy pha chế & sàn bàn + 1 hộp AI Box tại chỗ",
    problem:
      "Nguyên liệu thất thoát giữa quầy pha chế và thu ngân, khách xếp hàng lâu mà quản lý không thể theo sát mọi ca.",
    withoutAi: "Chủ quán xem lại camera cuối ngày để đoán xem hụt nguyên liệu ở đâu.",
    withAi: "“Pha 10 ly nhưng chỉ có 8 hoá đơn — đã cắt clip gửi quản lý” tự động hoàn toàn.",
    workflow: [
      { title: "Thu nhận", detail: "Camera quầy bar và khu bàn gửi luồng về AI Box tại quán." },
      { title: "Nhận diện", detail: "Nhận diện cỡ ly, topping pha ra và thời gian bàn chờ dọn." },
      { title: "Quyết định", detail: "SightUI đối chiếu số ly với webhook hoá đơn POS theo thời gian thực." },
      { title: "Hành động", detail: "Chênh lệch được cắt clip báo quản lý; nhân viên nhận nhắc dọn bàn." },
    ],
    outcomes: [
      "Đồ uống thiếu hoá đơn tự động ghim kèm đúng đoạn video minh chứng",
      "Hàng đợi quá 5 người hoặc bàn trống chưa dọn quá 3 phút tự báo nhân viên",
      "Cuối ngày mở app hỏi thẳng: “Khung giờ nào khách đợi lâu nhất?”",
    ],
    value: "Cắt giảm thất thoát nguyên liệu, giảm tải quản lý và tăng vòng xoay bàn.",
    backend: "Golang · AI Box ghép nhận diện với webhook POS",
    scene: {
      type: "overlay",
      insights: [
        { title: "Pha 10 ly, chỉ xuất 8 hoá đơn (14:00–14:15)", detail: "Đã đánh dấu clip gửi quản lý" },
        { title: "Bàn 6 chưa dọn hơn 4 phút", detail: "Đã gửi nhắc nhở tới đồng hồ phục vụ" },
        { title: "Đỉnh hàng chờ 7 khách lúc 12:20", detail: "Nghẽn tại bước đánh sữa" },
      ],
    },
  },
  "factory-quality-control": {
    title: "Nhà máy kiểm tra lỗi sản phẩm trên băng chuyền",
    tagline: "Phát hiện sản phẩm lỗi ngay trên dây chuyền trước khi đóng thùng.",
    device: "Camera gắn thẳng trên băng chuyền + máy tính công nghiệp",
    problem: "Công nhân không thể soi đều từng sản phẩm ở tốc độ cao; cần tô rõ sản phẩm lỗi đủ sớm để gạt ra.",
    withoutAi: "Công nhân căng mắt nhìn hàng loạt chai giống hệt nhau trôi qua.",
    withAi: "Chai thiếu nắp duy nhất được khoanh nổi bật và đếm tự động vào rổ loại.",
    workflow: [
      { title: "Thu nhận", detail: "Camera công nghiệp đặt từ trên xuống băng tải." },
      { title: "Nhận diện", detail: "Model kiểm tra nắp, nhãn, vết nứt trên từng sản phẩm." },
      { title: "Quyết định", detail: "SightUI đánh dấu sản phẩm lỗi và ghi nhận tổng số loại." },
      { title: "Hành động", detail: "Nhân viên xác nhận loại bỏ hoặc gắn cờ báo nhầm để huấn luyện lại." },
    ],
    outcomes: [
      "Sản phẩm lỗi nổi bật rõ giữa hàng loạt mẫu giống nhau",
      "Báo nhầm (false alarm) gắn cờ nhanh để cải thiện model",
      "Trạng thái dây chuyền nhìn một lần là nắm ngay",
    ],
    value: "Giảm tỷ lệ hàng lỗi lọt ra thị trường và có vòng lặp chuẩn hoá model.",
    backend: "Golang · Máy công nghiệp chạy ONNX theo tốc độ chuyền",
    scene: {
      type: "overlay",
      insights: [
        { title: "Phát hiện chai thiếu nắp", detail: "Loại sản phẩm tại trạm 3" },
        { title: "Dây chuyền ổn định", detail: "Các chai khác đều đủ nắp chuẩn" },
        { title: "Ngưỡng tin cậy đang đặt 0.80", detail: "Có thể chỉnh trực tiếp ở bộ lọc" },
      ],
    },
  },
  "ev-parking-fire-watch": {
    title: "Hầm xe & trạm sạc điện phòng cháy sớm",
    tagline: "Phát hiện cụm pin quá nhiệt trước khi khói bốc tới đầu báo cháy trên trần.",
    device: "Camera thường kết hợp camera nhiệt giá rẻ tại từng khoang sạc xe điện",
    problem:
      "Chờ đến khi khói lên tới đầu báo cháy thì lửa pin xe điện đã bùng lớn. Hầm xe cần tín hiệu sớm hơn vài phút kèm đúng vị trí trụ sạc.",
    withoutAi: "3 giờ sáng không ai kịp nhìn góc khuất hầm xe cho đến khi còi báo cháy hú.",
    withAi: "“Trụ sạc 12: pin nóng 78 °C đang tăng nhanh — đã ngắt điện, báo bảo vệ.”",
    workflow: [
      { title: "Thu nhận", detail: "Camera nhiệt + thường theo dõi từng trụ sạc xe máy/ô tô điện." },
      { title: "Nhận diện", detail: "Model bám nhiệt độ bất thường và tia lửa điện ở cụm pin." },
      { title: "Quyết định", detail: "SightUI phát cảnh báo đỏ khẩn cấp kèm số trụ sạc chính xác." },
      { title: "Hành động", detail: "Ngắt điện trụ đó, mở chốt cửa thoát hiểm gần nhất và báo bảo vệ." },
    ],
    outcomes: [
      "Bắt nhiệt tăng sớm 2–3 phút trước khi bốc khói kèm đúng số khoang",
      "Hiện rõ hành động tự động vừa thực thi để bảo vệ xử lý tiếp",
      "Lưu ảnh hiện trạng xe ra/vào giải quyết tranh chấp va quẹt",
    ],
    value: "Giảm nguy cơ hoả hoạn thảm khốc ở chung cư và giảm tải trực màn hình 24/7.",
    backend: "Rust · Bộ phân tích luồng nhiệt phát JSON CameraEvent",
    scene: {
      type: "events",
      typeLabels: {
        heat: "Pin 78 °C, tiếp tục tăng",
        "power-cut": "Đã ngắt điện trụ sạc",
        scrape: "Nghi va quẹt nhẹ",
      },
      cameraNames: { "bay-12": "Khoang sạc 12", "ramp-b2": "Ram dốc B2" },
    },
  },
  "ecommerce-packing-check": {
    title: "Kho bãi & đóng gói E-commerce không cần quét tay",
    tagline: "Camera trên bàn tự đếm món, kiểm quà tặng và lưu clip 15 giây theo mã vận đơn.",
    device: "Camera gắn thẳng trên bàn đóng gói & dọc kệ lấy hàng",
    problem:
      "Bỏ thiếu quà tặng hay nhầm size khiến hoàn trả tăng vọt, còn cầm máy quét từng món làm nghẽn tốc độ những ngày siêu sale.",
    withoutAi: "Nhân viên quét mã từng món vẫn dễ sót quà tặng kèm.",
    withAi: "Đèn báo đỏ ngay tại bàn: “Thiếu 1 túi quà, đơn cần áo size M” trước khi dán băng keo.",
    workflow: [
      { title: "Thu nhận", detail: "Camera gắn phía trên mỗi bàn đóng hàng." },
      { title: "Nhận diện", detail: "Model nhận dạng và đếm từng món đồ bỏ vào thùng." },
      { title: "Quyết định", detail: "SightUI đối chiếu trực tiếp với danh sách sản phẩm trong đơn hàng." },
      { title: "Hành động", detail: "Nháy đỏ khi lệch đơn; tự cắt clip 15 giây gắn mã vận đơn." },
    ],
    outcomes: [
      "Bắt nhầm lẫn ngay trước khi dán băng keo",
      "Gõ mã vận đơn là ra đúng 15 giây video đóng gói làm bằng chứng",
      "Không cần quét tay từng mã vạch",
    ],
    value: "Tăng tốc đóng gói mùa cao điểm, giảm đổi trả và hết tranh cãi thiếu hàng.",
    backend: "Golang · Webhook OMS + bộ nhận diện tại bàn",
    scene: {
      type: "capture",
      checklist: [
        "Áo thun đen, size M",
        "Ốp lưng điện thoại trong suốt",
        "Quà tặng kèm: túi tote vải",
      ],
    },
  },
  "kitchen-hygiene-waste": {
    title: "Bếp công nghiệp kiểm soát vệ sinh & chống lãng phí",
    tagline: "Nhắc nhẹ lỗi vệ sinh ngay trên bàn sơ chế và đo chính xác món ăn bị bỏ thừa.",
    device: "Camera phía trên bàn sơ chế và khu thu gom khay thừa",
    problem: "Vi phạm vệ sinh diễn ra chỉ trong vài giây, còn bếp trưởng nấu theo cảm tính vì không đo được món nào bị thừa nhiều.",
    withoutAi: "Bếp trưởng chỉ biết lỗi khi đoàn kiểm tra nhắc nhở.",
    withAi: "“Đang dùng nhầm thớt thịt sống cho rau — đổi sang thớt xanh” nhắc nhẹ qua loa bếp.",
    workflow: [
      { title: "Thu nhận", detail: "Camera phía trên bàn thớt sơ chế và băng trả khay." },
      { title: "Nhận diện", detail: "Nhận diện găng tay, màu thớt và ước lượng khối lượng đồ thừa." },
      { title: "Quyết định", detail: "SightUI chuyển lỗi thành nhắc nhở tức thì và bảng tổng hợp cuối ngày." },
      { title: "Hành động", detail: "Loa nhắc ngay tại bếp; điều chỉnh định lượng thực đơn tuần sau." },
    ],
    outcomes: [
      "Bắt kịp lúc quên găng tay hoặc dùng nhầm thớt sống/chín",
      "Ước lượng lượng thức ăn bỏ thừa theo từng món mỗi ngày",
      "Tổng kết ngắn gọn: “Cá kho thừa 35% trưa thứ Ba” cho bếp trưởng",
    ],
    value: "Giữ chuẩn vệ sinh đồng bộ toàn chuỗi và giảm 15–30% chi phí thực phẩm bỏ đi.",
    backend: "Python · Bộ nhận diện biên + tác vụ tổng hợp cuối ngày",
    scene: {
      type: "overlay",
      insights: [
        { title: "Dùng nhầm thớt thịt sống cắt rau", detail: "Đã phát loa nhắc tại bàn sơ chế" },
        { title: "Khu đồ chín mang đủ găng tay", detail: "Đạt chuẩn vệ sinh" },
        { title: "Món cá kho thừa 35% trưa thứ Ba", detail: "Gợi ý giảm định lượng tuần tới" },
      ],
    },
  },
  "pet-health-watch": {
    title: "Chăm sóc thú cưng & Pet Hotel phát hiện bệnh sớm",
    tagline: "Nhận ra thay đổi thói quen tinh vi mà chó mèo thường giấu đến khi trở nặng.",
    device: "Camera trong nhà hoặc gắn tại từng phòng ở khách sạn thú cưng",
    problem: "Chó mèo có bản năng giấu bệnh. Chủ nuôi và Pet Hotel cần cảnh báo thay đổi hành vi sớm chứ không chỉ xem clip dễ thương.",
    withoutAi: "Chủ nuôi mở app buổi trưa chỉ thấy mèo đang nằm ngủ.",
    withAi: "“Đi vệ sinh 4 lần trong 2 giờ nhưng không ra — nguy cơ tắc tiểu, nên đi khám sớm.”",
    workflow: [
      { title: "Thu nhận", detail: "Camera quan sát khu ăn uống, nằm ngủ và khay vệ sinh." },
      { title: "Nhận diện", detail: "Model học thói quen sinh hoạt bình thường của từng bé." },
      { title: "Quyết định", detail: "SightUI gắn cờ dấu hiệu bất thường: gãi tai nhiều, đi khập khiễng, bỏ ăn." },
      { title: "Hành động", detail: "Gửi cảnh báo kèm clip tổng hợp để chủ mang đi bác sĩ thú y." },
    ],
    outcomes: [
      "Thay đổi thói quen tinh vi kèm clip minh chứng cho bác sĩ",
      "Khách sạn thú cưng gửi nhật ký sức khoẻ hằng ngày cho chủ",
      "Tự lọc các khoảnh khắc đáng yêu nhất trong ngày",
    ],
    value: "Can thiệp thú y sớm và xây dựng niềm tin tuyệt đối với khách gửi thú cưng.",
    backend: "App di động · Phân loại tại chỗ + tóm tắt cloud",
    scene: {
      type: "events",
      typeLabels: { litter: "Vào khay 4 lần, không ra", meal: "Bỏ bữa trưa" },
      cameraNames: { "home-cam": "Phòng khách" },
    },
  },
  "vocational-training-coach": {
    title: "Đào tạo nghề & trợ giảng chấm thao tác tay",
    tagline: "Theo dõi từng động tác tay, góc cầm dụng cụ và thứ tự bước theo thời gian thực.",
    device: "Camera góc cao gắn trên từng bàn thực hành (hoặc điện thoại đặt trên giá)",
    problem: "Một giảng viên không thể soi sát 20–30 học viên cùng lúc; sai quy trình hay góc cầm chỉ biết khi nộp bài.",
    withoutAi: "Giảng viên đi vòng quanh lớp và chỉ sửa kịp cho một vài bạn.",
    withAi: "“Đang làm bước 3 trước bước 2 — hãy đeo dây chống tĩnh điện trước” hiện ngay trước mặt.",
    workflow: [
      { title: "Thu nhận", detail: "Camera chiếu từ trên xuống từng bàn thực hành." },
      { title: "Nhận diện", detail: "Bám chuyển động bàn tay, dụng cụ và trình tự thao tác." },
      { title: "Quyết định", detail: "SightUI đối chiếu trực tiếp với quy trình chuẩn." },
      { title: "Hành động", detail: "Nhắc chỉnh ngay khi sai và tự chấm bảng điểm kỹ năng cuối buổi." },
    ],
    outcomes: [
      "Phát hiện sai thứ tự thao tác ngay tức thì",
      "Kiểm tra góc cầm dụng cụ theo từng học viên",
      "Xuất phiếu điểm kỹ năng chi tiết cuối buổi học",
    ],
    value: "Mở rộng quy mô lớp học vẫn giữ tay nghề đồng đều và giảm thời gian kèm 1-1.",
    backend: "Python · Model khung tay + kiểm tra trình tự bước",
    scene: {
      type: "capture",
      checklist: [
        "Bước 1 · Đeo vòng chống tĩnh điện (ESD)",
        "Bước 2 · Hàn điện trở R4 đúng cực",
        "Bước 3 · Soi mối hàn dưới đèn",
      ],
    },
  },
  "sports-ai-referee": {
    title: "Sân thể thao trọng tài AI & xuất highlight tự động",
    tagline: "Bắt lỗi bóng trong/ngoài chuẩn centimet và gửi clip highlight 60 giây về app người chơi.",
    device: "2–4 camera góc rộng gắn cố định trên sân + ứng dụng người chơi",
    problem: "Người chơi phong trào hay tranh cãi bóng chạm vạch và mất hàng giờ tự cắt ghép video trận đấu.",
    withoutAi: "Tự cãi nhau xem bóng chạm vạch hay chưa và quay tạm bằng một góc điện thoại.",
    withAi: "Phát lại “NGOÀI 2 cm” ngay trên màn hình sân kèm clip highlight 60 giây sau trận.",
    workflow: [
      { title: "Thu nhận", detail: "Camera góc rộng cố định phủ toàn bộ mặt sân." },
      { title: "Nhận diện", detail: "Theo dõi quỹ đạo bóng và xác định điểm chạm sân." },
      { title: "Quyết định", detail: "SightUI báo trong/ngoài kèm góc quay chậm điểm chạm." },
      { title: "Hành động", detail: "Tự cắt các pha ghi điểm đẹp ghép tỷ số gửi từng người chơi." },
    ],
    outcomes: [
      "Bắt vạch minh bạch bằng góc phát lại ai cũng xem được",
      "Tự xuất video highlight kèm bảng tỷ số sau trận",
      "Tạo gói dịch vụ gia tăng giúp chủ sân tăng doanh thu mỗi giờ",
    ],
    value: "Chủ sân tăng doanh thu thuê sân, người chơi có trải nghiệm như vận động viên chuyên nghiệp.",
    backend: "Rust · Bám quỹ đạo bóng trên GPU biên",
    scene: {
      type: "overlay",
      insights: [
        { title: "Bóng NGOÀI vạch cuối sân 2 cm", detail: "Đã hiện lại góc quay chậm trên sân" },
        { title: "Chuỗi 18 lượt đánh bền", detail: "Đã đưa vào clip highlight" },
        { title: "Tỷ số 9–7", detail: "Đã đồng bộ về ứng dụng người chơi" },
      ],
    },
  },
  "street-privacy-monitoring": {
    title: "Giám sát đô thị ưu tiên quyền riêng tư",
    tagline: "Mặc định che mặt và biển số trên giao diện xem lại, giữ lớp che khi detector chớp khung.",
    device: "Camera đường phố + làm mờ lưu trữ từ phía máy chủ",
    problem: "Đội vận hành đô thị cần xem hiện trạng an toàn nhưng không được làm lộ danh tính người dân cho mọi màn hình trực.",
    withoutAi: "Mọi nhân viên trực đều nhìn thấy rõ mặt người đi đường và biển số xe.",
    withAi: "Tự động che đặc mặc định; mọi thao tác mở xem rõ phải ghi nhật ký lý do.",
    workflow: [
      { title: "Thu nhận", detail: "Camera đường phố kèm xử lý ẩn danh ở server khi lưu trữ." },
      { title: "Nhận diện", detail: "Bộ nhận diện mặt và biển số chạy trên từng khung hình." },
      { title: "Quyết định", detail: "SightUI phủ mảng che và giữ độ trễ 1 giây chống nhấp nháy." },
      { title: "Hành động", detail: "Chỉ cho mở lớp che khi có quyền và ghi vết kiểm toán." },
    ],
    outcomes: [
      "Mặt và biển số mặc định luôn được che",
      "Giữ lớp che 1 giây nếu bộ nhận diện hụt một nhịp",
      "Cảnh báo rõ che ở UI không thay thế bảo mật lưu trữ",
    ],
    value: "Khai thác dữ liệu an toàn đô thị hiệu quả mà vẫn bảo vệ danh tính cư dân.",
    backend: "Ẩn danh ở server + PrivacyMask lớp hiển thị",
    scene: { type: "privacy" },
  },
  "appliance-repair-coach": {
    title: "Điện thoại thành kỹ sư sửa đồ gia dụng",
    tagline: "Giơ điện thoại vào máy hỏng; AI nhận ra đúng linh kiện và chỉ từng bước sửa.",
    device: "Camera điện thoại thông thường + Trợ lý thị giác thời gian thực",
    problem:
      "Cử kỹ thuật viên tận nhà cho lỗi nhỏ rất tốn kém, còn khách hàng không phân biệt nổi van nào với giắc cắm nào.",
    withoutAi: "Khách chụp ảnh mờ gửi tổng đài rồi chờ thợ hẹn lịch sang sửa.",
    withAi: "“Xoay đai ốc đồng bên trái 1/4 vòng… đúng rồi, giờ kiểm tra gioăng cao su.”",
    workflow: [
      { title: "Thu nhận", detail: "Người dùng hướng điện thoại vào khoang máy đã mở nắp." },
      { title: "Nhận diện", detail: "Model đọc mã máy và gọi đúng tên từng linh kiện." },
      { title: "Quyết định", detail: "SightUI nhắc đưa máy lại gần hoặc giữ yên đến khi nét." },
      { title: "Hành động", detail: "Hiện từng bước thao tác an toàn, luôn bắt buộc ngắt điện trước." },
    ],
    outcomes: [
      "Chống ảnh mờ nhờ gợi ý căn góc trực tiếp",
      "Gọi đúng tên linh kiện kèm độ tin cậy",
      "Bắt buộc qua bước ngắt nguồn điện trước khi đụng vào máy",
    ],
    value: "Hãng giảm mạnh chi phí bảo hành tận nơi; khách tự sửa xong ngay trong ngày.",
    backend: "App di động · Model tại máy kết hợp VLM đám mây",
    scene: {
      type: "capture",
      checklist: [
        "Rút phích cắm điện và chờ 10 phút",
        "Nới van đồng bên trái 1/4 vòng",
        "Kiểm tra xem gioăng cao su có bị rách không",
      ],
    },
  },
  "physio-rehab-coach": {
    title: "Huấn luyện viên vật lý trị liệu tại nhà",
    tagline: "Đo góc gập khớp theo thời gian thực qua camera điện thoại và gửi biểu đồ về bác sĩ.",
    device: "Đặt điện thoại trên bàn + model ước lượng khung xương tư thế",
    problem: "Bệnh nhân tập sai tư thế ở nhà làm giảm hiệu quả phục hồi, còn bác sĩ chỉ nắm tình hình khi tái khám.",
    withoutAi: "Bệnh nhân tập theo tờ giấy hướng dẫn mà không biết góc gập đã chuẩn chưa.",
    withAi: "“Đầu gối gập được 72° — cố gắng tới 90°. Giữ thẳng lưng.”",
    workflow: [
      { title: "Thu nhận", detail: "Đặt điện thoại trên bàn quay ngang người tập." },
      { title: "Nhận diện", detail: "Model tư thế đo chính xác góc khớp gối/vai theo từng giây." },
      { title: "Quyết định", detail: "SightUI so sánh góc đo được với ngưỡng bác sĩ kê đơn." },
      { title: "Hành động", detail: "Nhắc chỉnh tư thế tức thì và tự gửi biểu đồ hàng tuần cho bác sĩ." },
    ],
    outcomes: [
      "Hiện trực tiếp góc khớp kèm mục tiêu cần đạt",
      "Chỉnh ngay khi lưng cong hoặc biên độ thiếu",
      "Gửi tiến độ hàng tuần cho bác sĩ điều trị",
    ],
    value: "Giảm tải lượt tái khám không cần thiết và tăng tỷ lệ tập đúng ở nhà.",
    backend: "App di động · MediaPipe / Core ML tại máy",
    scene: {
      type: "capture",
      checklist: [
        "Lần 1 · góc gối 68°",
        "Lần 2 · góc gối 72° (mục tiêu 90°)",
        "Lần 3 · giữ lưng thẳng khi duỗi chân",
      ],
    },
  },
  "orchard-crop-doctor": {
    title: "Nhà vườn thông minh: bác sĩ cây trồng & dự báo sản lượng",
    tagline: "Cảnh báo sâu bệnh sớm hơn mắt thường, phun đúng vùng và đếm trái trước vụ thu hoạch.",
    device: "Camera năng lượng mặt trời tại vườn + điện thoại của chủ vườn",
    problem:
      "Nấm bệnh lây lan trước khi nhìn rõ, nông dân thường phun thuốc tràn lan cả vườn và ước lượng sản lượng bằng cảm tính.",
    withoutAi: "Chủ vườn chụp ảnh lá cây gửi nhóm chat hỏi kinh nghiệm rồi chờ trả lời.",
    withAi: "Chẩn đoán nhanh kèm mức chắc chắn; nếu chưa rõ yêu cầu chụp thêm mặt dưới lá rồi chỉ định phun đúng khu C.",
    workflow: [
      { title: "Thu nhận", detail: "Chủ vườn lia điện thoại qua tán lá; cam năng lượng mặt trời canh 24/7." },
      { title: "Nhận diện", detail: "Phân tích biến màu siêu nhỏ trên lá và mật độ sâu rầy." },
      { title: "Quyết định", detail: "SightUI hiện khả năng bệnh kèm cảnh báo nếu ánh sáng/góc chưa đủ." },
      { title: "Hành động", detail: "Kích hoạt phun thuốc cục bộ đúng vùng nhiễm và đếm trái dự báo vụ." },
    ],
    outcomes: [
      "Báo rõ khi mô hình chưa chắc chắn để tránh phun nhầm thuốc",
      "Khoanh đúng vùng cần phun thay vì phun cả vườn",
      "Ước lượng số trái và kích cỡ trước thu hoạch 1 tháng",
    ],
    value: "Chặn dịch sớm 3–5 ngày, tiết kiệm phân thuốc và chủ động chốt giá với thương lái.",
    backend: "Python · FastAPI phân loại lá + giải thích VLM",
    scene: {
      type: "answer",
      question: "Đốm nâu này trên lá là bệnh gì?",
      answer: "Đốm nâu dạng vòng đồng tâm kèm viền vàng có dấu hiệu bệnh cháy lá sớm. Hãy chụp thêm một tấm mặt dưới lá để xác nhận chắc chắn.",
    },
  },
  "insurance-60s-claim": {
    title: "Bảo hiểm xe: giám định & duyệt bồi thường 60 giây",
    tagline: "Quay một vòng vết xước ngoài hiện trường, chống ảnh giả và hiện con số bồi thường ngay.",
    device: "Camera điện thoại chủ xe + dữ liệu camera hành trình",
    problem: "Va quẹt nhẹ phải đứng đợi giám định viên cả tiếng giữa đường, còn hãng bảo hiểm đau đầu với ảnh giả/AI tạo.",
    withoutAi: "Chủ xe đứng chờ giữa trời nắng để nhân viên giám định tới chụp ảnh.",
    withAi: "Xác thực quay trực tiếp hiện trường, đo vết móp và hiện số tiền bồi thường ngay trên màn hình.",
    workflow: [
      { title: "Thu nhận", detail: "Chủ xe mở app quay chậm một vòng quanh chỗ trầy móp." },
      { title: "Nhận diện", detail: "Kiểm tra quay thật tại hiện trường, đo diện tích móp và chi tiết xe." },
      { title: "Quyết định", detail: "SightUI dẫn từng góc chụp bắt buộc và tính chi phí dự kiến." },
      { title: "Hành động", detail: "Bấm nhận tiền bồi thường hoặc đặt lịch gara trong 1 chạm." },
    ],
    outcomes: [
      "Checklist chỉ hoàn thành khi đủ góc quay thật sắc nét",
      "Đo sẵn khung tổn thất phục vụ hồ sơ bảo hiểm",
      "Tự che biển số trên giao diện trước khi gửi ảnh",
    ],
    value: "Giảm chi phí đội giám định, chặn gian lận và rút ngắn thời gian xử lý từ vài ngày xuống 1 phút.",
    backend: "App di động · Kiểm tra quay trực tiếp tại máy + Go claims API",
    scene: {
      type: "capture",
      checklist: [
        "Đã xác thực quay trực tiếp tại hiện trường (không phải ảnh thư viện)",
        "Cận cảnh vết móp cản sau",
        "Toàn cảnh kèm bối cảnh xung quanh",
      ],
    },
  },
  "clinic-treatment-tracking": {
    title: "Chuỗi Spa, Nha khoa & Thẩm mỹ theo dõi liệu trình",
    tagline: "Hướng dẫn chụp đúng một góc và ánh sáng qua mỗi lần tái khám để đo tiến triển thật.",
    device: "Camera máy tính bảng của phòng khám + đèn ánh sáng chuẩn",
    problem: "Tư vấn dễ mang tính cảm tính, còn ảnh trước–sau chụp lệch góc sáng khiến khách khó thấy phần trăm cải thiện.",
    withoutAi: "Ảnh trước và sau lệch ánh sáng, nhìn cải thiện chỉ dựa vào cảm giác.",
    withAi: "Khung ngắm khớp góc cũ; hiện rõ chỉ số “sắc tố vùng má giảm 18% sau lần khám 1”.",
    workflow: [
      { title: "Thu nhận", detail: "Tablet giữ đúng khoảng cách và góc chiếu sáng chuẩn như buổi đầu." },
      { title: "Nhận diện", detail: "Đo lỗ chân lông, sắc tố da hoặc độ lệch khớp cắn." },
      { title: "Quyết định", detail: "SightUI đối chiếu định lượng với ảnh lần khám trước." },
      { title: "Hành động", detail: "Xuất biểu đồ tiến triển trực quan gửi thẳng cho khách hàng." },
    ],
    outcomes: [
      "Đảm bảo mọi lần tái khám chụp đồng nhất một khung",
      "Thuyết phục khách bằng phần trăm cải thiện đo được",
      "Gửi thẻ tiến độ trực quan qua app/tin nhắn",
    ],
    value: "Tăng niềm tin vào phác đồ điều trị và nâng tỷ lệ khách quay lại theo liệu trình.",
    backend: "App tablet · Đo chỉ số tại chỗ, không lưu nhận dạng khuôn mặt",
    scene: {
      type: "capture",
      checklist: [
        "Khớp đúng góc chụp lần khám 1",
        "Đã nhận diện ánh sáng chuẩn phòng khám",
        "Giữ máy ổn định trong 2 giây",
      ],
    },
  },
  "hotel-room-inspection": {
    title: "Khách sạn & Airbnb kiểm phòng và hoàn cọc tự động",
    tagline: "Quay lướt 30 giây tự kiểm minibar, phát hiện đồ bỏ quên và vết xước mới.",
    device: "Điện thoại nhân viên buồng phòng hoặc khách trả phòng",
    problem: "Chủ nhiều căn hộ không thể đi kiểm từng phòng lúc giao ca để kiểm minibar, đồ quên hay hư hỏng.",
    withoutAi: "Chủ nhà chạy xe tới tận nơi kiểm tra hoặc tin hoàn toàn vào lời nhân viên.",
    withAi: "“Minibar dùng 2 chai nước · có sạc điện thoại dưới gầm giường · vết xước mới trên bàn.”",
    workflow: [
      { title: "Thu nhận", detail: "Lia camera điện thoại một vòng quanh phòng trong 30 giây." },
      { title: "Nhận diện", detail: "So sánh với bộ ảnh chuẩn ban đầu của từng căn phòng." },
      { title: "Quyết định", detail: "SightUI liệt kê mọi điểm khác biệt kèm ảnh chụp bằng chứng." },
      { title: "Hành động", detail: "Một chạm duyệt hoàn cọc hoặc tạo phiếu sửa chữa." },
    ],
    outcomes: [
      "Tự kiểm đếm minibar và đồ khách bỏ quên dưới gầm giường",
      "Đánh giá độ đạt chuẩn dọn phòng so với mẫu gốc",
      "Khoanh vết trầy mới kèm ảnh minh chứng",
    ],
    value: "Quản lý từ xa hàng chục căn hộ, chống thất thoát và rút ngắn thời gian xoay phòng.",
    backend: "App di động · VLM so khớp đối chiếu ảnh phòng chuẩn",
    scene: {
      type: "answer",
      question: "Phòng có thay đổi gì so với ảnh chuẩn ban đầu?",
      answer: "Minibar thiếu 2 chai nước suối, phát hiện dây sạc điện thoại dưới gầm giường và có một vết xước mới ở góc bàn làm việc.",
    },
  },
  "fleet-driver-safety": {
    title: "Đội xe vận tải: trợ lý an toàn cabin & đường dài",
    tagline: "Cảnh báo một nhịp cực ngắn cho tài xế và chấm điểm an toàn cho quản lý đội xe.",
    device: "Camera hành trình 2 chiều (ngoài đường + trong cabin) + điện thoại tài xế",
    problem:
      "Tài xế đang vào cua không thể đọc biểu đồ chi tiết, còn chủ đội xe chỉ biết thói quen lái ẩu khi đã xảy ra va chạm.",
    withoutAi: "Tài xế tự nhìn đường đông và quan sát gương chiếu hậu.",
    withAi: "Hiện duy nhất một lệnh ngắn — “Xe đạp bên phải” — đúng lúc chuyển hướng rồi tự ẩn.",
    workflow: [
      { title: "Thu nhận", detail: "Camera hành trình ngoài đường kết hợp camera giám sát cabin." },
      { title: "Nhận diện", detail: "Bám xe đạp điểm mù, khoảng cách xe trước và mức độ tập trung." },
      { title: "Quyết định", detail: "SightUI chỉ chọn 1 cảnh báo quan trọng nhất hiển thị cỡ lớn." },
      { title: "Hành động", detail: "Tổng hợp điểm lái an toàn hàng tháng để đàm phán giảm phí bảo hiểm." },
    ],
    outcomes: [
      "Mỗi lần chỉ hiện 1 chỉ dẫn tối đa 5 từ",
      "Chỉ hướng bằng cả mũi tên và chữ, không dựa vào màu đơn thuần",
      "Chấm điểm lái xe dựa trên giữ khoảng cách, điểm mù và sự tập trung",
    ],
    value: "Giảm tai nạn đội xe và có dữ liệu minh bạch để thương lượng bảo hiểm thân vỏ.",
    backend: "ECU xe · C++ / Rust perception, hiển thị qua WebView HUD",
    scene: {
      type: "glance",
      cueText: "Xe đạp bên phải",
      reason: "Xe đạp cách 3 m bên phải · đang tiến gần khi rẽ",
    },
  },
  "glasses-sign-translation": {
    title: "Kính thông minh dịch biển báo rảnh tay",
    tagline: "Dịch đúng biển báo hoặc thực đơn ngay tầm mắt bạn — không phủ chữ rác lên cả khung cảnh.",
    device: "Kính thông minh + app đồng bộ trên điện thoại",
    problem: "Người đi du lịch không cần phụ đề ngập tràn khắp màn hình; họ chỉ cần biết biển nào đang ảnh hưởng hướng đi.",
    withoutAi: "Khách du lịch nhìn thấy biển báo chữ lạ và phải rút điện thoại ra dịch.",
    withAi: "Dòng chữ “Cấm đi ngược chiều” hiện thoáng qua ngay hướng nhìn rồi tự biến mất.",
    workflow: [
      { title: "Thu nhận", detail: "Camera trên gọng kính theo hướng nhìn người đeo." },
      { title: "Nhận diện", detail: "OCR và phân loại biển báo đọc ý nghĩa biển trước mặt." },
      { title: "Quyết định", detail: "SightUI cô đọng thành câu chỉ dẫn hành động dưới 5 từ." },
      { title: "Hành động", detail: "Hiện ngắn trên kính rồi tự tắt khi đã đi qua." },
    ],
    outcomes: [
      "Dịch thành hành động cụ thể thay vì đổ nguyên văn OCR thô",
      "Tự biến mất để không che tầm nhìn",
      "Tuyệt đối không nhận dạng khuôn mặt người đi đường",
    ],
    value: "Di chuyển tự tin ở nước ngoài mà không cần cúi nhìn điện thoại liên tục.",
    backend: "App đi kèm · OCR chạy cục bộ trên máy",
    scene: {
      type: "glance",
      cueText: "Cấm đi ngược chiều",
      reason: "Nhận diện biển độ tin cậy cao · lối đường một chiều",
    },
  },
  "warehouse-robot-supervision": {
    title: "Điều phối robot kho bãi từ xa",
    tagline: "Cho robot tự xin phép người điều phối khi lối đi bị chắn thay vì đứng im chờ.",
    device: "Camera mũi robot + bảng điều phối từ xa",
    problem: "Robot gặp vật cản bất thường sẽ dừng giữa lối đi; người trực cần biết ngay lý do và chọn hướng giải quyết trong 1 giây.",
    withoutAi: "Màn hình chỉ báo robot dừng kèm video thô không giải thích nguyên nhân.",
    withAi: "Robot báo vật cản cụ thể, đề xuất đường vòng qua lối 15 và xin bấm Duyệt.",
    workflow: [
      { title: "Thu nhận", detail: "Camera mũi robot kết hợp cảm biến lidar." },
      { title: "Nhận diện", detail: "Bộ dẫn đường phát hiện pallet chắn ngang và người ở phía trước." },
      { title: "Quyết định", detail: "SightUI hiện lộ trình tránh dự kiến và thẻ xin xác nhận có hạn giờ." },
      { title: "Hành động", detail: "Người trực bấm Duyệt, Từ chối hoặc Dừng khẩn." },
    ],
    outcomes: [
      "Hiển thị ý định của robot bằng ngôn ngữ tự nhiên",
      "Yêu cầu duyệt tự hết hạn nếu quá lâu, tránh chạy lệnh trễ",
      "Nút Dừng luôn ở ngay tầm tay (không thay thế E-stop vật lý)",
    ],
    value: "Một người điều phối có thể trông coi an toàn cả đội robot trong kho.",
    backend: "Rust · Cầu nối ROS 2 qua WebSocket",
    scene: {
      type: "machine",
      doing: "Đang dừng cách pallet chắn 6 m tại lối 14",
      next: "Đi vòng sang lối 15 rồi quay lại tuyến lấy hàng",
      request: { title: "Duyệt đi vòng qua lối 15", detail: "Pallet chiếm 60% lối · có nhân viên cách 18 m" },
    },
  },
  "drone-solar-inspection": {
    title: "Drone kiểm tra trang trại pin mặt trời",
    tagline: "Tự khoanh đúng tấm pin nứt trên cao và gửi phiếu sửa chữa cho đội kỹ thuật.",
    device: "Drone kiểm tra tự động + trạm mặt đất",
    problem: "Đi bộ soi hàng nghìn tấm pin mất cả tuần; đội bảo trì chỉ cần lọc đúng vài tấm hỏng để đi sửa ngay.",
    withoutAi: "Hàng nghìn bức ảnh tấm pin phải mở từng tấm kiểm tra thủ công.",
    withAi: "Chỉ các tấm bị nứt/bám bẩn được khoanh đỏ kèm đúng số hàng và số vị trí.",
    workflow: [
      { title: "Thu nhận", detail: "Drone bay theo lưới toạ độ ở độ cao cố định." },
      { title: "Nhận diện", detail: "Model lỗi soi vết nứt vi mô và mảng bám bẩn." },
      { title: "Quyết định", detail: "SightUI gắn cờ từng lỗi đúng số hàng, cột trên mặt đất." },
      { title: "Hành động", detail: "Tự tạo phiếu bảo trì kèm ảnh bằng chứng cho tổ kỹ thuật." },
    ],
    outcomes: [
      "Chỉ tô sáng những tấm pin thực sự lỗi",
      "Mỗi lỗi gắn chặt toạ độ hàng và vị trí chính xác",
      "Luôn thấy pin drone và độ ổn định sóng điều khiển khi bay",
    ],
    value: "Rút ngắn thời gian kiểm tra trang trại từ vài ngày xuống chỉ còn vài giờ.",
    backend: "Python · Model bắt lỗi trên GPU, trả qua REST",
    scene: {
      type: "overlay",
      insights: [
        { title: "Tấm pin bị nứt · hàng 7, vị trí 12", detail: "Tạo phiếu xử lý kỹ thuật" },
        { title: "Drone D-2 ở độ cao 35 m", detail: "Pin 64% · tín hiệu ổn định" },
        { title: "Đã kiểm xong hàng 1–6", detail: "Không phát hiện lỗi" },
      ],
    },
  },
}

export function localizeUseCase(uc: UseCase, lang: Lang): UseCase {
  if (lang === "en") return uc
  const tr = USE_CASES_VI[uc.slug]
  if (!tr) return uc

  let scene: UseCaseScene = uc.scene
  if (uc.scene.type === "overlay" && tr.scene.type === "overlay") {
    scene = {
      ...uc.scene,
      insights: uc.scene.insights.map((ins, i) => ({
        ...ins,
        title: tr.scene.type === "overlay" ? (tr.scene.insights[i]?.title ?? ins.title) : ins.title,
        detail: tr.scene.type === "overlay" ? (tr.scene.insights[i]?.detail ?? ins.detail) : ins.detail,
      })),
    }
  } else if (uc.scene.type === "capture" && tr.scene.type === "capture") {
    scene = {
      ...uc.scene,
      checklist: uc.scene.checklist.map((item, i) => ({
        ...item,
        label: tr.scene.type === "capture" ? (tr.scene.checklist[i] ?? item.label) : item.label,
      })),
    }
  } else if (uc.scene.type === "answer" && tr.scene.type === "answer") {
    scene = {
      ...uc.scene,
      question: tr.scene.question,
      answer: tr.scene.answer,
    }
  } else if (uc.scene.type === "machine" && tr.scene.type === "machine") {
    scene = {
      ...uc.scene,
      doing: tr.scene.doing,
      next: tr.scene.next,
      request:
        uc.scene.request && tr.scene.request
          ? { ...uc.scene.request, ...tr.scene.request }
          : uc.scene.request,
    }
  } else if (uc.scene.type === "glance" && tr.scene.type === "glance") {
    scene = {
      ...uc.scene,
      cue: { ...uc.scene.cue, text: tr.scene.cueText },
      reason: tr.scene.reason,
    }
  } else if (uc.scene.type === "events" && tr.scene.type === "events") {
    scene = {
      ...uc.scene,
      typeLabels: tr.scene.typeLabels,
      cameraNames: tr.scene.cameraNames,
    }
  }

  return {
    ...uc,
    title: tr.title,
    tagline: tr.tagline,
    industry: DOMAIN_VI[uc.industry] ?? uc.industry,
    device: tr.device,
    problem: tr.problem,
    withoutAi: tr.withoutAi,
    withAi: tr.withAi,
    workflow: tr.workflow,
    outcomes: tr.outcomes,
    value: tr.value,
    backend: tr.backend,
    scene,
  }
}
