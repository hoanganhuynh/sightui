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
    title: "Giám sát an toàn & hiệu suất nhân sự công trường",
    tagline: "Đo hiệu suất công nhân, chấm điểm an toàn, nhận diện chân dung điểm danh giờ làm và đối chiếu tiến độ 3D BIM.",
    device: "Camera góc cao công trường + nhận diện chân dung Face-ID + mô hình 3D BIM",
    problem:
      "Ban chỉ huy không thể chấm công thủ công, đo năng suất từng tổ đội hay canh chừng mọi rủi ro ngữ cảnh (hàn cắt gần hóa chất, đứng dưới móc cẩu). Công trường cần bảng trực quan gộp cả chân dung nhân sự, giờ vào ca, hiệu suất, điểm an toàn và tiến độ BIM.",
    withoutAi: "Camera thường chỉ thấy mặt sàn bê tông, công nhân và cần cẩu — không biết ai đang làm ở khu nào, vào ca bao lâu, hiệu suất bao nhiêu hay sắp xảy ra mất an toàn.",
    withAi: "“Thợ hàn Lê Văn Hùng (#CW-108 · đã làm 7g20p · Hiệu suất 94%) bắn tia lửa cách phuy 1.8m · Điểm an toàn Khu B 84/100 · Sàn T5 đạt 78% BIM.”",
    workflow: [
      { title: "Thu nhận", detail: "Camera góc cao bao quát mặt sàn, vùng cẩu tháp và cổng phân khu." },
      { title: "Nhận diện", detail: "Nhận diện chân dung công nhân, giờ làm, sản lượng thi công, PPE, tia lửa hàn và móc cẩu." },
      { title: "Quyết định", detail: "SightUI chấm điểm an toàn & hiệu suất theo từng người, lập danh sách ca trực và đối chiếu BIM." },
      { title: "Hành động", detail: "Phát loa cảnh báo đúng vị trí nguy hiểm; tự chốt bảng công, hiệu suất và tiến độ BIM cuối ngày." },
    ],
    outcomes: [
      "Danh sách công nhân kèm nhận diện chân dung, mã nhân sự, giờ vào ca và % hiệu suất",
      "Chấm điểm an toàn thời gian thực (PPE + khoảng cách hóa chất + vùng tải cẩu tháp)",
      "Báo cáo BIM tự động: “Sàn Khu B tầng 5 đạt 78% cốt thép — chậm 2 ngày”",
    ],
    value: "Vừa ngăn tai nạn lao động nghiêm trọng, vừa tự động hóa chấm công, đánh giá hiệu suất tổ đội và tiến độ chủ đầu tư.",
    backend: "Golang · Worker ONNX phát luồng DetectionFrame qua SSE",
    scene: {
      type: "overlay",
      insights: [
        { title: "Hàn cắt bắn tia lửa cách thùng hóa chất 1.8 m", detail: "Bật còi & loa Khu B — yêu cầu dừng cắt gần kho phuy vàng" },
        { title: "Công nhân thao tác ngay dưới vùng móc cẩu tháp", detail: "Nhắc cabin cẩu tháp khóa chuyển động ngang" },
        { title: "Đối chiếu lưới 3D BIM cuối ngày", detail: "Sàn Khu B tầng 5 — cốt thép đạt 78%, chậm đổ sàn 2 ngày" },
      ],
    },
  },
  "retail-store-operations": {
    title: "Vận hành siêu thị & cửa hàng bán lẻ",
    tagline: "Đếm số món theo từng khách, bắt hàng bỏ sót chưa quét, theo dõi ca trực thu ngân và mật độ đông đúc theo thời gian thực.",
    device: "Camera trần góc thẳng đứng trên quầy thu ngân & dãy kệ + đồng bộ máy POS",
    problem:
      "Camera thường chỉ thấy cảnh đông người. Quản lý siêu thị cần biết chính xác món hàng trên băng chuyền thuộc khách nào, số lượng bao nhiêu, có sót hàng dưới giỏ chưa quét không, ai đang trực quầy bao lâu và lúc nào phải mở thêm quầy.",
    withoutAi: "Quản lý nhìn màn hình thấy quầy đông nhưng không biết khách nào mua bao nhiêu món, có bỏ quên hàng dưới xe đẩy hay thu ngân đã ngồi trực quá lâu chưa.",
    withAi: "“Thu ngân #04 Minh (đã trực 3g42p) · Khách A: đủ 5/5 món · Xe đẩy Khách B: sót 1 món chưa quét · Quầy 2 đông (4 khách) → mở Quầy 3.”",
    workflow: [
      { title: "Thu nhận", detail: "Camera trần bao quát băng chuyền Quầy 2, máy POS, xe đẩy, dãy kệ trái và Quầy 3." },
      { title: "Nhận diện", detail: "Gắn từng món hàng theo đúng khách, theo dõi ca trực thu ngân, đếm mật độ chờ và ô kệ trống." },
      { title: "Quyết định", detail: "SightUI đối chiếu số món thực tế với hóa đơn POS, cảnh báo món bỏ sót và quá tải quầy." },
      { title: "Hành động", detail: "Nhắc ngay trên màn hình POS khi sót món dưới giỏ; báo bộ đàm mở Quầy 3 và đổi ca thu ngân." },
    ],
    outcomes: [
      "Đếm riêng số lượng sản phẩm của từng khách & báo ngay món bỏ sót chưa quét dưới xe đẩy",
      "Hiển thị rõ nhân viên nào đang trực quầy, thời gian đã trực (3g 42p) và tốc độ quét",
      "Đo mật độ đông đúc tại quầy để mở Quầy 3 kịp lúc & báo châm kệ snack vơi 40%",
    ],
    value: "Chặn thất thoát do quên quét hàng dưới giỏ, điều phối ca trực thu ngân hợp lý và giải phóng hàng chờ dưới 90 giây.",
    backend: "Rust · Dịch vụ axum đối chiếu luồng tracking ONNX với sự kiện máy POS",
    scene: {
      type: "overlay",
      insights: [
        {
          title: "Xe đẩy Khách B còn 1 món chưa quét dưới giỏ",
          detail: "Khách B mới quét 4/5 món — nhắc màn hình POS Quầy 2 trước khi in bill",
        },
        {
          title: "Mật độ Quầy 2 cao (4 khách chờ · 3 phút 20 giây)",
          detail: "Quầy 3 kế bên đang đóng — điều nhân viên mở thêm Quầy 3 ngay",
        },
        {
          title: "Thu ngân #04 (Minh) đang trực · Ca 3 giờ 42 phút",
          detail: "Khách A: khớp 5/5 món · tốc độ 24 món/phút · còn 18 phút tới giờ giải lao",
        },
        {
          title: "Kệ snack lối số 1 vơi 40% tồn kệ",
          detail: "Có 1 khách đang đứng chọn ngay ô kệ trống — lên lịch châm hàng",
        },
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
    tagline: "Phát hiện tức thì các chai thiếu nắp khi đi qua đèn soi băng chuyền trước khi đóng thùng.",
    device: "Camera công nghiệp gắn thẳng đứng trên thanh đèn soi băng tải + IPC xử lý tại chỗ",
    problem: "Công nhân không thể căng mắt soi kịp nhiều hàng chai chạy liên tục dưới ánh đèn chói; cần tự động bắt chính xác từng chai quên đóng nắp đủ sớm để cần gạt khí nén loại ra.",
    withoutAi: "Công nhân nhìn hàng chục chai nhựa trắng trôi liên tục qua vệt đèn băng tải, rất dễ sót chai thiếu nắp.",
    withAi: "Ba chai thiếu nắp xanh ở hàng 1 & 2 lập tức được khoanh viền vàng cảnh báo và đếm tự động vào lệnh gạt loại trạm 3.",
    workflow: [
      { title: "Thu nhận", detail: "Camera công nghiệp góc nhìn vuông góc từ trên xuống thanh đèn soi băng chuyền." },
      { title: "Nhận diện", detail: "Model kiểm tra nắp xanh và miệng chai trên toàn bộ các hàng chai chạy qua." },
      { title: "Quyết định", detail: "SightUI khoanh cảnh báo vàng các chai thiếu nắp và cộng dồn bộ đếm loại bỏ." },
      { title: "Hành động", detail: "Cần gạt khí nén tự tách chai lỗi khỏi chuyền hoặc kỹ thuật viên gắn cờ tinh chỉnh model." },
    ],
    outcomes: [
      "Bắt chính xác cụm 3 chai thiếu nắp giữa luồng hàng nhiều dãy tốc độ cao",
      "Gắn cờ nhanh trường hợp báo nhầm để huấn luyện lại model tại xưởng",
      "Nắm ngay năng suất chuyền và tỷ lệ lỗi chỉ bằng một ánh nhìn",
    ],
    value: "Triệt tiêu hàng thiếu nắp lọt sang khâu đóng thùng, giải phóng công nhân khỏi việc soi thủ công dưới đèn chói.",
    backend: "Golang · Máy tính công nghiệp chạy ONNX theo tốc độ băng chuyền",
    scene: {
      type: "overlay",
      insights: [
        { title: "Phát hiện 3 chai thiếu nắp", detail: "Hàng 1 & hàng 2 đã xếp lệnh gạt loại tại trạm 3" },
        { title: "Nắp xanh đạt chuẩn", detail: "Các chai còn lại qua vùng đèn soi đạt chuẩn 120 chai/phút" },
        { title: "Ngưỡng quét Laser Contour 0.85", detail: "Đang bật chế độ soi ngược sáng trên băng tải inox" },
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
    withAi: "“Minibar còn 6/10 (uống 2 Heineken, 1 Coca, 1 Red Bull = +185.000₫) · Tự hoàn cọc 815.000₫ · Highlight sạc & tờ giấy quên trên bàn.”",
    workflow: [
      { title: "Thu nhận", detail: "Lia camera điện thoại một vòng quanh phòng trong 30 giây." },
      { title: "Nhận diện", detail: "So sánh với bộ ảnh chuẩn ban đầu của từng căn phòng." },
      { title: "Quyết định", detail: "SightUI tính tiền minibar và highlight mọi vật thể để quên." },
      { title: "Hành động", detail: "Một chạm hoàn cọc sau khấu trừ và nhắn khách lấy đồ quên." },
    ],
    outcomes: [
      "Đếm số lượng minibar, suy ra đồ khách đã uống và trừ tiền tự động",
      "Highlight nổi bật dây sạc đầu giường & tờ giấy trên mặt bàn",
      "Khoanh vết trầy mới kèm ảnh minh chứng",
    ],
    value: "Quản lý từ xa hàng chục căn hộ, chống thất thoát và rút ngắn thời gian xoay phòng.",
    backend: "App di động · VLM so khớp đối chiếu ảnh phòng chuẩn",
    scene: {
      type: "answer",
      question: "Khách đã dùng gì trong minibar & hoàn lại bao nhiêu tiền cọc?",
      answer: "Minibar còn 6/10 món (khách đã uống 2 lon Heineken, 1 Coca-Cola, 1 Red Bull = 185.000₫; 4 chai nước suối miễn phí). Hoàn cọc tự động: 815.000₫. Phát hiện dây sạc trắng ở tủ đầu giường và tờ giấy tài liệu trên mặt bàn làm việc.",
    },
  },
  "fridge-recipe-waste": {
    title: "Soi tủ lạnh → Gợi ý món ăn & Chống lãng phí",
    tagline: "Lia camera điện thoại qua các ngăn tủ để kiểm kê nguyên liệu, chấm độ tươi và ưu tiên công thức dùng đồ sắp hỏng.",
    device: "Camera điện thoại · Phủ lớp AR",
    problem: "Gia đình hay phải bỏ rau thịt héo vì bị đồ mới mua che khuất phía trong và không biết ghép các món còn sót thành bữa tối gì.",
    withoutAi: "Đứng nhìn tủ lạnh lưng chừng, đoán mò xem bó rau còn ăn được không rồi lại đặt đồ ăn ngoài.",
    withAi: "Khung AR khoanh rau sắp héo nhất, đọc hạn sử dụng trên hộp và gợi ý ngay món xào nấu xong trong 15 phút từ chính đồ có sẵn.",
    workflow: [
      { title: "Lia đều các ngăn", detail: "Capture Guide canh tốc độ lia 3 giây để đủ nét ngăn mát, hộc rau và cánh tủ." },
      { title: "Chấm độ tươi nguyên liệu", detail: "AI ước lượng độ héo của lá, phần còn trong hộp và hạn sử dụng in trên nhãn." },
      { title: "Ưu tiên món dùng đồ gấp", detail: "Xếp đầu danh sách các công thức giải cứu nguyên liệu còn dưới 24 giờ." },
      { title: "Xác nhận hoặc đổi món", detail: "Chạm để kiểm gia vị phụ trong bếp hoặc đánh dấu đã nấu xong." },
    ],
    outcomes: [
      "Giảm rõ rệt rau củ thịt cá bị quên đến hỏng trong ngăn mát",
      "Biến nguyên liệu lẻ tẻ thành thực đơn rõ từng bước ngay tại bếp",
    ],
    value: "Biến việc dọn tủ lạnh mỗi tối thành trợ lý lên thực đơn chống lãng phí.",
    backend: "App di động · Nhận diện kệ tủ trên máy + VLM gợi ý món",
    scene: {
      type: "overlay",
      insights: [
        { title: "Cải bó xôi cần dùng trong hôm nay", detail: "Ước tính còn khoảng 24h tươi — được đưa lên đầu danh sách gợi ý." },
        { title: "Gợi ý 15 phút: Trứng xào cải hành", detail: "Đủ cải, 6 quả trứng và hành lá; chỉ cần thêm nước tương có sẵn." },
      ],
    },
  },
  "grocery-health-ar": {
    title: "Quét kệ siêu thị & Cảnh báo sức khỏe AR",
    tagline: "Lia camera lướt qua kệ hàng để tự gắn nhãn xanh an toàn hoặc cảnh báo đỏ đường cao/dị ứng ngay trên vỏ hộp.",
    device: "Camera điện thoại · Nhãn AR trực tiếp",
    problem: "Soi bảng thành phần chữ li ti cho người tiểu đường, gút hay dị ứng đậu phộng giữa hàng chục thương hiệu khiến việc đi chợ rất mệt.",
    withoutAi: "Cầm từng chai lên zoom camera đọc bảng dinh dưỡng nhỏ xíu và dễ bỏ sót đường ẩn hoặc vết hạt dị ứng.",
    withAi: "Nhãn AR hiện ngay trên từng hộp ngoài kệ: món hợp hồ sơ bật xanh, món vượt ngưỡng đường hoặc chứa chất dị ứng bật đỏ tức thì.",
    workflow: [
      { title: "Quét ngang dãy kệ", detail: "AI bắt thẳng mặt trước bao bì mà không cần xoay tìm từng mã vạch." },
      { title: "Đối chiếu hồ sơ cá nhân", detail: "So khớp thành phần dinh dưỡng theo ngưỡng đường, purin hoặc dị ứng đã lưu." },
      { title: "Gắn thẻ AR kèm lý do", detail: "Hiển thị nhãn gọn và dòng chú thích ngắn ngay cạnh sản phẩm đang soi." },
      { title: "Gợi ý món thay thế lành", detail: "Chỉ ngay lọ ít đường hơn nằm cách hai ngăn trên cùng kệ." },
    ],
    outcomes: [
      "Thay 5 phút soi nhãn nhỏ bằng một cú lia ngang 4 giây",
      "Tránh mua nhầm đồ chứa phụ gia hoặc dị ứng nguyên ẩn",
    ],
    value: "Giúp người có bệnh nền, ăn kiêng hoặc mua cho trẻ nhỏ chọn đồ tự tin hơn.",
    backend: "App di động · OCR bao bì kết hợp bộ lọc dinh dưỡng cá nhân",
    scene: {
      type: "overlay",
      insights: [
        { title: "Cảnh báo vết đậu phộng & 18g đường thêm", detail: "Hai lọ ở giữa vượt ngưỡng đường ngày và chứa cảnh báo dị ứng đã lưu." },
        { title: "Lọ bên trái phù hợp hồ sơ", detail: "Chỉ 1,2g đường mỗi khẩu phần, không chứa nhóm dị ứng đã chọn." },
      ],
    },
  },
  "resale-pricing-listing": {
    title: "Định giá đồ cũ & Đăng bán trong 5 giây",
    tagline: "Quay một vòng món đồ thanh lý để AI nhận diện đúng đời máy, soi vết trầy chấm độ mới, tra giá thị trường và soạn bài đăng.",
    device: "Camera điện thoại · Vòng quay dẫn hướng",
    problem: "Thanh lý đồ cũ thường ngại nhất khâu chụp đủ góc khuyết điểm, tra đúng đời sản phẩm và cân nhắc mức giá hợp lý.",
    withoutAi: "Ảnh chụp mờ, mô tả chung chung khiến khách mặc cả mệt mỏi hoặc đăng cả tháng không trôi.",
    withAi: "Capture Guide nhắc chụp mặt chính, tem seri và vết xước đáy máy, rồi xuất điểm độ mới, khoảng giá khớp lệnh gần đây và bài rao sẵn sàng.",
    workflow: [
      { title: "Quay đủ góc chuẩn", detail: "Vòng tiến độ kiểm ảnh tổng thể 3/4, tem mã sản phẩm và góc hao mòn." },
      { title: "Khoanh vết trầy thực tế", detail: "Ghi nhận xước chân máy, mòn đế giày hoặc phụ kiện thiếu kèm theo." },
      { title: "Tra giá bán đã chốt", detail: "So sánh đúng model và hạng độ mới với các giao dịch hoàn tất gần đây." },
      { title: "Xuất bài đăng hoàn chỉnh", detail: "Gom bộ ảnh sạch, mô tả trung thực và khoảng giá đề xuất." },
    ],
    outcomes: [
      "Rút ngắn thời gian lên bài từ 15 phút xuống còn một vòng lia 5 giây",
      "Giảm tranh chấp đổi trả nhờ minh bạch tình trạng trầy xước ngay từ đầu",
    ],
    value: "Tăng tỷ lệ chốt đơn đồ cũ và thanh khoản nhanh cho sàn C2C.",
    backend: "App di động · Khớp model đa góc + API giá thị trường",
    scene: {
      type: "capture",
      checklist: [
        "Đã chụp góc 3/4 mặt trước đủ sáng",
        "Đọc rõ số seri và mặt đế dưới máy",
        "Đã khoanh vết xước nhỏ ở góc đế máy",
      ],
    },
  },
  "luxury-auth-check": {
    title: "Kiểm định hàng thật – giả (Auth Check)",
    tagline: "Chụp cận cảnh đường chỉ may, phông chữ tem nhiệt và vân kim loại để phát hiện dấu hiệu siêu giả (superfake).",
    device: "Camera macro điện thoại · Khung soi chi tiết",
    problem: "Túi hiệu, sneaker hay đồng hồ giả tinh vi dễ qua mắt người mua thường, khiến sàn ký gửi đối mặt rủi ro hoàn tiền lớn.",
    withoutAi: "Đoán mò qua ảnh rao bán vỡ nét và chờ nhiều ngày mới có phản hồi thẩm định thủ công.",
    withAi: "Khung macro khóa độ nét đúng góc nghiêng mũi chỉ, khoảng cách chữ tem dập nhiệt và trả về điểm lệch chuẩn từng vị trí.",
    workflow: [
      { title: "Khóa khoảng cách macro", detail: "Capture Guide chống rung mờ và lóa đèn trên khóa kim loại trước khi chụp." },
      { title: "Soi hình học vi mô", detail: "Đo góc nghiêng đường chỉ, chân chữ dập nhiệt và độ đồng đều vân da." },
      { title: "Đối chiếu kho mẫu chuẩn", detail: "So khớp với thư viện bản chính hãng cùng năm sản xuất." },
      { title: "Xuất phiếu kiểm định", detail: "Hiển thị điểm khớp và đánh dấu chi tiết lệch chuẩn để chuyên gia rà soát." },
    ],
    outcomes: [
      "Bắt lỗi font chữ và mũi chỉ mà ảnh chụp toàn thân không thấy nổi",
      "Rút ngắn khâu sàng lọc nhận ký gửi từ hàng giờ xuống dưới 1 phút",
    ],
    value: "Bảo vệ sàn đồ hiệu và người mua trước hàng giả tinh vi.",
    backend: "App di động · Kiểm chất lượng ảnh macro + mô hình đối chiếu vi mô",
    scene: {
      type: "overlay",
      insights: [
        { title: "Nhận diện thương hiệu SOHN · Chữ dập chìm khớp mẫu gốc", detail: "Khoảng giãn 4 chữ S-O-H-N, độ sâu rãnh dập và thanh hallmark phụ khớp 98.8% kho mẫu chính hãng." },
        { title: "Vân da Pebble & mũi chỉ yên ngựa đạt chuẩn", detail: "9.2 mũi/inch đều góc nghiêng 18°; cạnh vát khóa kim loại sắc nét không bọt rỗ." },
      ],
    },
  },
  "declutter-space-planner": {
    title: "Trợ lý dọn dẹp & Tối ưu kích thước hộp tủ",
    tagline: "Lia camera qua tủ quần áo hoặc phòng bừa bộn để phân nhóm đồ, gợi ý sơ đồ xếp lại và đo lọt lòng từng hộp lưu trữ.",
    device: "Điện thoại có đo sâu (LiDAR) · Lia không gian",
    problem: "Mua thùng nhựa về xếp tủ rất hay bị hụt hoặc dư 2cm khiến cánh tủ đóng không khít, dẫn tới dọn dở dang bỏ cuộc.",
    withoutAi: "Moi từng chồng đồ ra đo bằng thước dây rồi lại mang trả hộp vì vướng bản lề cửa.",
    withAi: "AR chia vùng Giữ lại / Tặng đi / Cất kho và đo chính xác lọt lòng từng ngăn để gợi ý đúng cỡ hộp đóng khít.",
    workflow: [
      { title: "Lia khoang tủ mở cửa", detail: "Cảm biến chiều sâu ghi nhận chiều rộng, chiều cao và khoảng vướng bản lề." },
      { title: "Nhóm các cụm đồ lộn xộn", detail: "Phân loại áo khoác trái mùa, đồ len gấp và dây cáp rời." },
      { title: "Đề xuất sơ đồ xếp mới", detail: "Đặt hộp có nắp lên ngăn cao và chia ngăn nông ngang tầm mắt." },
      { title: "Xuất danh sách cỡ hộp", detail: "Gửi đúng kích thước hộp theo từng ngăn để đặt mua một lần vừa ngay." },
    ],
    outcomes: [
      "Không còn mua nhầm hộp đựng bị cấn cửa tủ hoặc thừa khoảng trống",
      "Chia nhỏ việc dọn phòng ngổn ngang thành 3 bước xếp cụ thể",
    ],
    value: "Biến tủ đồ bừa bộn thành phương án sắp xếp đo đạc chính xác.",
    backend: "App di động · Đo lưới độ sâu + VLM tư vấn bố trí không gian",
    scene: {
      type: "answer",
      question: "Ngăn tủ trên cùng lắp vừa những loại hộp nào?",
      answer: "Đặt được 3 hộp vải có nắp cỡ 18×34×24 cm ở ngăn trên (còn dư 3 cm tránh bản lề phải), sau đó dồn áo len mùa đông lên trên để giải phóng 40% chiều ngang móc treo.",
    },
  },
  "home-gym-coach": {
    title: "Huấn luyện viên Gym / Yoga tại nhà",
    tagline: "Dựng điện thoại trên sàn khi tập để AI đo góc khớp, tốc độ tạ và cân bằng hai bên, nhắc chỉnh tư thế tức thì.",
    device: "Camera điện thoại · Bắt khung xương 3D",
    problem: "Tự tập ở nhà rất dễ lặp lại thói quen chụm gối hoặc võng lưng hàng tháng trời đến khi đau thắt lưng mới phát hiện.",
    withoutAi: "Tự quay video rồi hết buổi mới xem lại lúc bài tập sai đã hoàn tất.",
    withAi: "Glance Cue phát một nhắc nhở chữ to kết hợp giọng nói ngay giữa nhịp tập để kịp chỉnh độ sâu và trục đầu gối.",
    workflow: [
      { title: "Canh toàn thân vào khung", detail: "Capture Guide xác nhận thấy từ đỉnh đầu tới mũi giày trước khi đếm rep." },
      { title: "Đo góc khớp theo thời gian thực", detail: "Theo dõi độ gập gối, đường lưng thẳng và tốc độ hạ xuống từng nhịp." },
      { title: "Phát một câu nhắc thật ngắn", detail: "Nhắc bằng giọng nói và HUD chữ lớn không làm rối mắt giữa hiệp." },
      { title: "Tổng kết tỷ lệ rep chuẩn", detail: "Lưu số lần đạt chuẩn và độ lệch trái–phải ngay sau khi xong set." },
    ],
    outcomes: [
      "Sửa lỗi sụp gối và thiếu độ sâu ngay trong lúc tập thay vì xem lại sau",
      "Không cần gương tập đắt tiền hay cảm biến đeo người rườm rà",
    ],
    value: "Tập luyện tại nhà an toàn, đều form hơn mà không tốn chi phí thiết bị đeo.",
    backend: "Mô hình khung xương 3D trên thiết bị · <40ms mỗi nhịp tập",
    scene: {
      type: "glance",
      cueText: "Mở gối ra ngoài",
      reason: "Gối phải bị xoay vào trong 7° ở đáy nhịp squat; một câu nhắc ngắn 4 chữ giúp chỉnh ngay trục lực mà không làm phân tâm.",
    },
  },
  "racket-swing-analyzer": {
    title: "Phân tích cú đánh thể thao (Pickleball, Cầu lông, Golf)",
    tagline: "Quay cú vung vợt hoặc gậy từ cạnh sân để vẽ quỹ đạo bóng–vợt và chọn đúng 1 điểm kỹ thuật cần sửa nhất.",
    device: "Camera điện thoại · Quay tốc độ khung hình cao",
    problem: "Người chơi phong trào xem lại clip quay chậm thường thấy cả chục lỗi cùng lúc, chẳng biết sửa lỗi gốc nào trước để bóng hết rúc lưới.",
    withoutAi: "Tua đi tua lại clip mờ nhòe mà không biết thời điểm tiếp xúc bóng bị trễ bao nhiêu centimet.",
    withAi: "AI vẽ đường vợt, điểm đón bóng và độ mở vai hông, chỉ chọn ra đúng 1 bài chỉnh ưu tiên cho rổ bóng tiếp theo.",
    workflow: [
      { title: "Đặt góc máy ngang chuẩn", detail: "Đảm bảo thấy rõ vạch sân và thân người đánh ở tốc độ màn trập nhanh." },
      { title: "Vẽ quỹ đạo vợt và bóng", detail: "Bám chuyển động mặt vợt và tọa độ chạm bóng so với chân trụ trước." },
      { title: "So khớp chuỗi phát lực", detail: "Phát hiện lắc cổ tay sớm hoặc hạ khuỷu tay so với mẫu kỹ thuật chuẩn." },
      { title: "Chốt 1 lỗi ưu tiên sửa", detail: "Đưa ra đúng một điểm cần sửa kèm ảnh đóng băng tại khoảnh khắc chạm bóng." },
    ],
    outcomes: [
      "Thay danh sách 10 lỗi gây ngợp bằng đúng 1 gợi ý dễ nhớ ra sân sửa ngay",
      "Mang lại phản hồi như có huấn luyện viên đứng cạnh ở sân phong trào",
    ],
    value: "Giúp người chơi rút ngắn đường cong luyện tập Pickleball, cầu lông và golf.",
    backend: "App di động · Bắt khớp xương + bám quỹ đạo vợt tốc độ cao",
    scene: {
      type: "overlay",
      insights: [
        { title: "Ưu tiên sửa: đón bóng sớm hơn 14cm phía trước", detail: "Tiếp xúc bóng trễ sau hông khiến phải vẩy cổ tay bù lực, làm 4/6 pha đánh bị dài." },
        { title: "Quỹ đạo kết thúc tay ổn định", detail: "Tốc độ xoay vai tăng 9% so với buổi tập trước." },
      ],
    },
  },
  "meal-3d-calorie-scan": {
    title: "Đo calo bữa ăn bằng quét 3D",
    tagline: "Nghiêng điện thoại vòng nhẹ 3 giây quanh tô phở hay đĩa cơm để ước lượng thể tích 3D thay vì đoán mò qua ảnh phẳng.",
    device: "Camera điện thoại · Quét cung nghiêng đa góc",
    problem: "Ảnh chụp thẳng từ trên xuống không thấy được lòng tô nông hay sâu, độ dày lớp váng mỡ hay lượng bún phía dưới — dễ sai lệch calo tới ±45%.",
    withoutAi: "Gõ tay thủ công '1 tô phở vừa' và đoán mò số gam thịt trong mỗi bữa ăn ngoài hàng.",
    withAi: "Vòng lướt 3 giây giúp dựng chiều sâu lòng tô, tách định lượng bánh phở, thịt nạc và độ béo nước dùng sát thực tế hơn.",
    workflow: [
      { title: "Nghiêng máy vòng 30°", detail: "Capture Guide hướng dẫn lia góc nghiêng vừa đủ để đo vành và đáy tô." },
      { title: "Phân tách từng thành phần", detail: "Tách riêng phần sợi bún phở, lát thịt nạc, hành ngò và bề mặt nước béo." },
      { title: "Tính thể tích lấp đầy 3D", detail: "Ước lượng gam thực tế theo chiều sâu lòng tô thay vì diện tích 2D phẳng." },
      { title: "Chỉnh nhẹ một chạm rồi lưu", detail: "Cho phép kéo nhanh thanh độ béo hoặc lượng cơm trước khi ghi nhật ký." },
    ],
    outcomes: [
      "Khắc phục điểm mù lớn nhất của app đếm calo qua ảnh chụp 2D",
      "Ghi nhật ký các món Việt phức tạp trong vài giây không cần cân tiểu ly",
    ],
    value: "Độ chính xác đủ tin cậy để người tập luyện và bệnh nhân duy trì thói quen dài lâu.",
    backend: "App di động · Tái dựng chiều sâu đa góc + phân tách nguyên liệu",
    scene: {
      type: "capture",
      checklist: [
        "Đã khóa kích thước vành tô tham chiếu",
        "Hoàn tất vòng quét độ sâu 30° (~680ml)",
        "Ước lượng macro: 540 kcal · 34g đạm · 68g tinh bột",
      ],
    },
  },
  "skin-nail-health-tracker": {
    title: "Theo dõi dấu hiệu da, nốt ruồi & móng định kỳ",
    tagline: "Dùng khung bóng mờ để chụp đúng góc và ánh sáng tháng trước, lập nhật ký độ lệch kích thước–màu sắc cho bác sĩ đối chiếu.",
    device: "Camera điện thoại · Khung căn trùng lặp chuẩn hóa",
    problem: "Khó phát hiện sớm nốt ruồi đổi viền hay móng tay biến màu qua nhiều tháng nếu mỗi lần tự chụp một kiểu zoom và ánh đèn khác nhau.",
    withoutAi: "Ảnh chụp nằm rải rác trong thư viện với khoảng cách khác biệt nên bác sĩ không thể so sánh nối tiếp.",
    withAi: "Capture Guide căn trùng lặp góc chụp và cân bằng trắng, ghi nhận phần trăm đổi kích thước qua các tháng (hỗ trợ theo dõi, không thay thế chẩn đoán).",
    workflow: [
      { title: "Khớp khung bóng mờ cũ", detail: "Giữ đúng khoảng cách và góc xoay giống hệt lần chụp tháng trước." },
      { title: "Chuẩn hóa ánh sáng nền", detail: "Kiểm tra ánh sáng đều để màu sắc da không bị sai do bóng đèn vàng." },
      { title: "Đo độ biến thiên tương đối", detail: "Tính thay đổi đường kính viền và độ đồng đều sắc tố giữa các kỳ." },
      { title: "Xuất dòng thời gian cho bác sĩ", detail: "Đóng gói chuỗi ảnh chuẩn hóa gửi bác sĩ da liễu xem xét thay vì tự chẩn đoán." },
    ],
    outcomes: [
      "Biến ảnh tự chụp rời rạc thành hồ sơ theo dõi dọc chuẩn xác",
      "Hỗ trợ thăm khám sớm kịp thời dựa trên bằng chứng trực quan rõ ràng",
    ],
    value: "Công cụ ghi nhận định kỳ chuẩn hóa cho dịch vụ y tế từ xa (telehealth).",
    backend: "App di động · Khớp ảnh chuẩn hóa tại máy (nhật ký theo dõi, không chẩn đoán y khoa)",
    scene: {
      type: "capture",
      checklist: [
        "Khoảng cách chụp đã khớp mốc tháng 3",
        "Ánh sáng gián tiếp đạt độ đều chuẩn",
        "Giữ yên 1 giây để khóa rõ đường viền",
      ],
    },
  },
  "presentation-speech-coach": {
    title: "Huấn luyện thuyết trình & Phát âm trước camera",
    tagline: "Tập nói ngoại ngữ hoặc gọi vốn trước camera điện thoại để AI bắt thói quen múa tay, né ống kính và nhịp nói dồn dập.",
    device: "Camera trước điện thoại · Đồng bộ hình ảnh & giọng nói",
    problem: "Người tập thuyết trình hay nói IELTS ít khi tự nhận ra mình tránh nhìn thẳng, nói vội đoạn giá bán hay đan tay liên tục vì đang mải nhớ bài.",
    withoutAi: "Đứng tập trước gương im lặng hoặc xem lại video dài 10 phút mà không rõ đoạn nào xuống phong độ.",
    withAi: "Nhắc cực khẽ bằng Glance Cue khi tốc độ quá nhanh hay lệch mắt, sau đó gõ câu hỏi để nhảy thẳng tới giây xảy ra lỗi hình thể.",
    workflow: [
      { title: "Canh khung bán thân & khẩu hình", detail: "Kiểm góc máy ngang tầm mắt và ánh sáng rõ vùng miệng trước khi bắt đầu." },
      { title: "Theo dõi mắt, tay & nhịp nói", detail: "Ghi nhận tỷ lệ nhìn vào ống kính, cử chỉ thừa và độ mở khẩu hình từng âm tiết." },
      { title: "Nhắc nhịp nhẹ không gây khựng", detail: "Chỉ hiện chữ nhỏ gọn như 'Giảm tốc' hoặc 'Nhìn ống kính' khi bị cuốn quá nhanh." },
      { title: "Hỏi đáp nhảy tới đoạn lỗi", detail: "Mở đúng đoạn 0:42 cần luyện lại phát âm hoặc dáng đứng thay vì xem từ đầu." },
    ],
    outcomes: [
      "Tăng sự tự tin khi pitch dự án và thi vấn đáp ngoại ngữ",
      "Tìm đúng giây bị hụt nhịp hoặc vướng cử chỉ thừa chỉ bằng 1 câu hỏi",
    ],
    value: "Trợ lý luyện giao tiếp riêng tư, luyện lặp mọi lúc không ngại ngùng.",
    backend: "App di động · Bắt lưới mặt/tay tại máy + đối chiếu âm sắc",
    scene: {
      type: "answer",
      question: "Đoạn nào tốc độ nói bị vội hoặc mất giao tiếp mắt?",
      answer: "Từ 0:42 đến 0:58 ở phần bảng giá: tốc độ vọt lên 184 từ/phút kèm động tác siết chặt hai tay; phần mở bài và kết thúc giữ giao tiếp mắt ổn định đạt 86%.",
    },
  },
  "apartment-defect-inspection": {
    title: "Kiểm tra căn hộ trước khi thuê / nhận nhà",
    tagline: "Đi một vòng phòng trống cùng camera để khoanh vết nứt tường, vệt thấm trần và tự xuất biên bản bàn giao có dấu thời gian.",
    device: "Camera điện thoại · Đi rà từng phòng",
    problem: "Người thuê hoặc mua nhà dễ bị trừ tiền cọc oan cho vết xước có sẵn, hoặc bỏ sót dấu hiệu rò ống nước và mốc trần âm ỉ.",
    withoutAi: "Chụp vội 60 tấm ảnh lộn xộn không ghi tên phòng, đến lúc trả nhà rất khó đối chiếu.",
    withAi: "Vừa lia camera qua các góc vừa tự đánh dấu vết nứt, gạch rộp và vết ố ẩm, tự động gom thành biên bản bàn giao sạch sẽ theo từng phòng.",
    workflow: [
      { title: "Đi rà các điểm yếu", detail: "Hướng dẫn quét góc cửa sổ, cổ ống dưới bồn rửa, tủ điện và đường ron gạch." },
      { title: "Bắt vết nứt & vệt thấm ẩm", detail: "Khoanh vùng nứt tường, sơn phồng rộp hoặc đốm mốc đen ngay trên hình." },
      { title: "Chụp bổ sung cận cảnh", detail: "Đề nghị chụp gần 1 tấm rõ nét khi phát hiện vết nứt vượt ngưỡng sợi tóc." },
      { title: "Xuất biên bản PDF ký nhận", detail: "Đóng dấu thời gian và phân nhóm sẵn ảnh theo phòng khách, ngủ, vệ sinh." },
    ],
    outcomes: [
      "Bảo vệ tiền cọc của người thuê bằng bằng chứng hiện trạng minh bạch",
      "Giúp quản lý tòa nhà rút ngắn 30 phút lập biên bản bàn giao mỗi căn",
    ],
    value: "Hồ sơ hiện trạng khách quan ngay từ ngày nhận chìa khóa.",
    backend: "App di động · Nhận diện khuyết tật bề mặt + tạo biên bản PDF",
    scene: {
      type: "overlay",
      insights: [
        { title: "Phát hiện vệt thấm phồng sơn góc cửa sổ", detail: "Lớp sơn rộp cho thấy keo chống thấm bên ngoài hở — kiểm tra kỹ đường ron ngoài." },
        { title: "Phòng ngủ đã ghi nhận 75% hạng mục", detail: "Đã đóng dấu thời gian 3 lỗi; bước tiếp theo soi cổ ống dưới chậu rửa." },
      ],
    },
  },
  "field-voice-site-report": {
    title: "Quay hiện trường & nói miệng → Xuất báo cáo kỹ thuật",
    tagline: "Thợ bảo trì vừa lia máy qua tủ điện hoặc van rò vừa đọc mã lỗi; AI cắt đúng khung nét, khoanh vùng và điền sẵn biểu mẫu.",
    device: "Điện thoại · Đồng bộ video và ghi chú thoại",
    problem: "Kỹ sư đi hiện trường cả ngày xong lại mất thêm 2 tiếng buổi tối cắt ảnh và gõ từng dòng phiếu bảo trì từ clip quay vội.",
    withoutAi: "Tự tua video chụp màn hình rồi đoán xem tấm ảnh đó ở tầng nào hay mã tủ nào.",
    withAi: "AI ghép câu đọc mã thiết bị với khung hình sắc nét nhất, tự cắt ảnh sát vị trí lỗi và điền trọn phiếu công việc.",
    workflow: [
      { title: "Vừa quay lỗi vừa thuyết minh", detail: "Thợ chỉ việc quay vào điểm hỏng và đọc mã tủ, tầng hay hiện tượng quan sát được." },
      { title: "Chọn khung hình không rung", detail: "Tự lọc khung ảnh rõ nét nhất ngay thời điểm nhắc tới mã lỗi." },
      { title: "Ghép ảnh khoanh vùng vào mục", detail: "Gắn đúng ảnh đầu cos sém vào dòng 'CB B4 · Quá nhiệt tiếp điểm'." },
      { title: "Duyệt một chạm gửi đội sửa", detail: "Kiểm tra nhanh trên máy và phát lệnh sửa chữa ngay trước khi rời phòng kỹ thuật." },
    ],
    outcomes: [
      "Xóa bỏ cảnh ngồi gõ báo cáo muộn sau mỗi ca kiểm tra tòa nhà",
      "Không còn nhầm lẫn ảnh giữa các tầng hoặc tủ điện giống nhau",
    ],
    value: "Biến clip hiện trường 10 giây thành phiếu bảo trì có đầy đủ ảnh bằng chứng.",
    backend: "App di động · Liên kết khung hình theo giọng nói + điền form tự động",
    scene: {
      type: "answer",
      question: "Tạo phiếu sự cố từ đoạn quay tủ điện 18 giây vừa rồi.",
      answer: "Tủ phân phối LV-2 · CB nhánh B4: có dấu hiệu đổi màu quá nhiệt tại đầu cos đồng dưới. Đề xuất: kiểm tra lực siết và thay đầu cos trong 48h. Đã tự đính kèm ảnh cắt tại 0:11.",
    },
  },
  "interior-ar-floorplan": {
    title: "Đo đạc & Vẽ mặt bằng AR cho thợ nội thất",
    tagline: "Lia điện thoại quanh phòng trống để tự bắt kích thước tường, cao độ cửa sổ và tọa độ ổ cắm điện thành bản vẽ báo giá.",
    device: "Điện thoại đo chiều sâu · Quét góc tường",
    problem: "Đơn vị làm rèm cửa, tủ bếp hay sàn gỗ thường tốn cả buổi đi khảo sát chỉ để lấy mấy số đo cơ bản trước khi gửi báo giá.",
    withoutAi: "Vẽ tay ra giấy nháp, hay đo thiếu vị trí công tắc điện để rồi tủ kịch trần đóng lên che mất ổ cắm.",
    withAi: "Đi dọc chân tường để chấm góc, AR tự bắt khung cửa sổ và vị trí ổ điện với sai số khoảng ±1,5 cm phục vụ lên phương án nhanh.",
    workflow: [
      { title: "Chấm lần lượt các góc tường", detail: "Capture Guide bắt giao tuyến sàn–tường chính xác theo vòng phòng." },
      { title: "Tự bắt cửa sổ & ổ cắm điện", detail: "Khung nhận diện đánh dấu sẵn độ cao công tắc, ổ điện và trần rèm." },
      { title: "Kiểm sai số khép vòng", detail: "Báo ngay độ lệch khép kín trước khi xuất thông số chiều dài tường." },
      { title: "Xuất phác thảo 2D báo giá", detail: "Đính kèm bảng kích thước ước tính và mức dung sai (+/- 15 mm)." },
    ],
    outcomes: [
      "Rút ngắn thời gian báo giá sơ bộ cho thợ rèm, tủ bếp và sàn gỗ",
      "Tránh thiết kế vách tủ che mất ổ điện hoặc vướng cánh cửa sổ",
    ],
    value: "Cho phép khách tự quét phòng gửi thợ báo giá từ xa trước khi khảo sát chốt.",
    backend: "ARKit/ARCore trên di động · Dựng mặt phẳng + nhận diện ổ điện/cửa",
    scene: {
      type: "overlay",
      insights: [
        { title: "Chiều ngang tường Tây: 418 cm (±1,5 cm)", detail: "Khoảng trần trên khung cửa cao 18 cm — lắp vừa thanh ray đôi rèm voan và rèm cản sáng." },
        { title: "Lưu ý ổ cắm thấp sát mép phải", detail: "Giữ chiều dài kệ tivi dưới 310 cm để không che mất cụm ổ điện." },
      ],
    },
  },
  "music-instrument-tutor": {
    title: "Gia sư học nhạc cụ (Guitar, Piano, Violin)",
    tagline: "Đặt điện thoại trước giá nhạc để camera soi thế bấm ngón tay kết hợp thu âm thanh, chỉ ngay ngón chạm nhầm hoặc tịt dây.",
    device: "Camera điện thoại + Mic · Bắt thế tay & cao độ",
    problem: "Ứng dụng nghe âm thanh thông thường chỉ biết dây 2 bị tịt tiếng, khiến người tự học bấm sai tư thế cổ tay nhiều tuần mà không hiểu vì sao.",
    withoutAi: "Tập mãi một hợp âm bị rè dây hoặc mỏi cổ tay mà không có giáo viên đứng nhìn trực diện chỉ lỗi.",
    withAi: "AI ghép khớp từng đốt ngón tay với âm rung từng dây để báo đích danh ngón áp út đang tì vào dây dưới, bật xanh ngay khi buông thoáng dây.",
    workflow: [
      { title: "Canh chuẩn cần đàn / phím", detail: "Capture Guide xác nhận toàn bộ ngăn 1–7 nằm gọn giữa khung hình trước khi gảy." },
      { title: "Khớp vị trí ngón với nốt rè", detail: "Đối chiếu đầu ngón bấm tay trái trực tiếp với dây đàn bị tắt âm." },
      { title: "Chỉ đúng ngón cần dựng cao", detail: "Khoanh vùng ngón tay đang chạm nhầm dây kế bên trên màn hình." },
      { title: "Xác nhận vang tròn tiếng", detail: "Chuyển sang màu xanh khi cả sáu dây vang sạch qua ba nhịp liên tiếp." },
    ],
    outcomes: [
      "Sửa sớm lỗi gập ngón và bẻ cổ tay ở người mới tự học đàn",
      "Giải thích rõ VÌ SAO nốt bị tịt thay vì chỉ báo 'sai nốt'",
    ],
    value: "Biến 15 phút tự tập đàn mỗi tối thành buổi kèm 1-1 trực quan.",
    backend: "App di động · Bắt 21 khớp bàn tay + phân tích cao độ đa âm",
    scene: {
      type: "overlay",
      insights: [
        { title: "Dây số 2 (Si) bị đốt ngón áp út chạm tịt", detail: "Dựng đầu ngón áp út đứng hơn khoảng 15° để chừa khe thoáng cho dây dưới." },
        { title: "Cổ tay giữ thẳng tốt", detail: "Không ghi nhận góc gập cổ tay quá mức qua 12 ô nhịp." },
      ],
    },
  },
  "paper-ledger-ocr": {
    title: "Sàng lọc hóa đơn giấy & Sổ viết tay tự động",
    tagline: "Lia camera qua xấp hóa đơn nhiệt hoặc sổ ghi chép viết vội để bóc tách từng dòng, đối chiếu cộng tổng và hỏi lại chữ số nhòe mực.",
    device: "Camera điện thoại · Chụp phẳng từ trên xuống",
    problem: "Tiệm tạp hóa và quán nhỏ tốn hàng giờ mỗi tối để gõ lại từng tờ phiếu giao hàng mờ nhòe hay sổ tay nguệch ngoạc vào file Excel.",
    withoutAi: "OCR phổ thông hay đọc nhầm số '8' thành '3' trên giấy cong và tự đẩy số sai âm thầm vào bảng kế toán.",
    withAi: "Capture Guide tự làm phẳng tờ giấy trước khi chụp, kiểm tra phép cộng dọc từng dòng và chỉ hỏi bạn xác nhận đúng 1 ô chữ số bị nhòe.",
    workflow: [
      { title: "Canh phẳng & chống lóa", detail: "Chỉ tự bấm chụp khi hóa đơn hết bóng tay và độ nét chữ đạt chuẩn." },
      { title: "Tách cột dòng tự động", detail: "Nhận diện nhà cung cấp, ngày nhập, đơn giá từng món và chữ ký nhận." },
      { title: "Kiểm lại phép cộng thành tiền", detail: "So tổng cộng từng dòng với con số tổng viết tay ở cuối phiếu." },
      { title: "Hỏi xác nhận ô nghi ngờ", detail: "Chỉ dừng hỏi đúng 1 con số mờ mực trước khi đẩy thẳng vào file CSV." },
    ],
    outcomes: [
      "Giảm ~80% thời gian nhập liệu sổ sách cuối ngày cho chủ tiệm",
      "Chặn sai sót kế toán nhờ kiểm chéo tổng dọc trước khi xuất file",
    ],
    value: "Nhập liệu giấy tờ thực tế đáng tin cậy nhờ luôn giữ bước kiểm chéo con người.",
    backend: "VLM tài liệu kết hợp bộ kiểm toán học từng dòng",
    scene: {
      type: "answer",
      question: "Các dòng hàng trên phiếu cộng lại có khớp số tổng viết tay không?",
      answer: "Cộng 6 dòng hàng ra tổng 1.430k. Con số tổng viết tay cuối phiếu giống 1.480k — chữ số hàng chục bị lem giữa '3' và '8', cần bạn nhìn lại 1 giây trước khi xuất bảng.",
    },
  },
  "ar-tour-guide": {
    title: "Hướng dẫn viên du lịch & Dịch thực đơn AR",
    tagline: "Giơ điện thoại trước di tích cổ, bức phù điêu bảo tàng hay bảng menu viết phấn để đọc chú giải tại chỗ mà không cần gõ tìm kiếm.",
    device: "Camera điện thoại · Góc nhìn AR trực tiếp",
    problem: "Du khách nước ngoài đứng trước bia đá hoặc bảng thực đơn viết tay thường phải chụp ảnh, thoát ra mở app dịch rồi gõ lại tên tìm lịch sử.",
    withoutAi: "Chuyển đổi qua lại giữa 3 ứng dụng hoặc dịch từng chữ rời rạc khiến tên món địa phương trở nên khó hiểu.",
    withAi: "Thẻ AR bám gọn ngay bên cạnh bức chạm khắc hoặc tên món ăn, giải thích nguyên liệu, vị cay và câu chuyện lịch sử ngay trên khung hình.",
    workflow: [
      { title: "Soi mặt tiền hoặc bảng món", detail: "Giữ khung hình ổn định trước chữ viết tay nghiêng hoặc chi tiết kiến trúc." },
      { title: "Giải thích theo ngữ cảnh địa phương", detail: "Tóm tắt nguyên liệu món ăn và lưu ý dị ứng thay vì dịch thô từng chữ." },
      { title: "Bật điểm chạm lịch sử", detail: "Đánh dấu niên đại bức phù điêu hay họa tiết điêu khắc ngay trong kính ngắm." },
      { title: "Hỏi tiếp bằng giọng nói", detail: "Nghe câu chuyện ngắn hoặc quy tắc ứng xử tại điểm tham quan." },
    ],
    outcomes: [
      "Thay việc lật mở nhiều app bằng một khung ngắm AR duy nhất",
      "Giúp du khách hiểu sâu ẩm thực vỉa hè và di sản địa phương dễ dàng",
    ],
    value: "Nâng trải nghiệm cho bảo tàng, thành phố du lịch và siêu ứng dụng lữ hành.",
    backend: "App di động · Nhận diện di tích chi tiết + VLM tri thức địa phương",
    scene: {
      type: "answer",
      question: "Bức phù điêu này mô tả gì và bảng phấn bên phải bán món gì?",
      answer: "Mặt đá trên cổng chạm cặp lưỡng long chầu vào khoảng năm 1694; bảng phấn bên phải viết thực đơn bún cá rô đồng nướng than kèm mắm tôm để riêng.",
    },
  },
  "ai-photo-director": {
    title: "Đạo diễn chụp ảnh / quay clip cho người không chuyên",
    tagline: "Chỉ đạo ngắn gọn trên khung ngắm ('Bước sang phải tránh ngược sáng', 'Hạ máy 10cm') để ai cầm máy hộ cũng chụp đẹp ngay lần đầu.",
    device: "Camera điện thoại · Đạo diễn khung ngắm",
    problem: "Nhờ người thân hay bạn bè chụp ảnh kỷ niệm rất hay bị cắt mất bàn chân, nghiêng đường chân trời hoặc mặt tối om do đứng ngược sáng.",
    withoutAi: "Chụp đi chụp lại 5 lần sượng gạo mà vẫn phải chọn đại tấm ảnh lệch khung.",
    withAi: "Glance Cue chỉ hiện một chỉ dẫn thật ngắn mỗi lúc (từ 5 chữ trở xuống) để xoay góc nhẹ và báo Ready ngay khi ánh sáng–bố cục chuẩn.",
    workflow: [
      { title: "Đo ánh sáng & đường chân trời", detail: "Quét độ chênh sáng trên khuôn mặt, góc nghiêng máy và khoảng hở đầu–chân." },
      { title: "Chọn đúng 1 lệnh chỉnh ưu tiên", detail: "Không nhồi thông số rối mắt — chỉ nhắc một động tác dứt khoát nhất." },
      { title: "Chốt đủ khoảng thở toàn thân", detail: "Chờ người chụp lùi nhẹ để không bị cắt gót chân hoặc dính cột sau đầu." },
      { title: "Báo nét sẵn sàng bấm máy", detail: "Phát tín hiệu nhỏ khi cả độ nghiêng lẫn hướng sáng vừa đạt điểm cân bằng." },
    ],
    outcomes: [
      "Hạn chế triệt để ảnh bị cụt chân, nghiêng nền hay tối mặt ngược sáng",
      "Ai cầm điện thoại hộ cũng cho ra bức hình chỉn chu chỉ trong 1 lượt chụp",
    ],
    value: "Nâng tầm ứng dụng camera phổ thông thành trợ lý nhiếp ảnh biết nói.",
    backend: "Bộ chấm bố cục & cân bằng sáng tại thiết bị",
    scene: {
      type: "glance",
      cueText: "Bước sang phải lấy sáng",
      reason: "Di chuyển sang phải 2 bước biến nguồn sáng cửa sổ từ ngược sáng gắt thành ánh sáng xiên 45° tôn rõ đường nét khuôn mặt.",
    },
  },
  "kids-living-encyclopedia": {
    title: "Bách khoa toàn thư sống qua camera cho trẻ em",
    tagline: "Bé giơ máy vào bọ rùa, chiếc lá hay viên đá; AI gắn nhãn an toàn từng bộ phận, kể chuyện vui và lưu thẻ từ vựng song ngữ.",
    device: "Camera điện thoại · Lăng kính khám phá an toàn cho trẻ",
    problem: "Trẻ nhỏ hay hỏi hàng trăm câu 'tại sao' khi đi dạo ngoài sân nhưng mở trang bách khoa toàn chữ vừa khó đọc vừa dễ cuốn bé vào mạng mở.",
    withoutAi: "Đọc lướt trang wiki chi chít chữ cho bé nghe hoặc làm lỡ khoảnh khắc tò mò tự nhiên ngoài trời.",
    withAi: "Lớp phủ an toàn đánh dấu cánh cứng, râu bọ hay gân lá trực tiếp trên hình, trả lời bằng giọng kể thân thiện và lưu thẻ từ vựng Anh–Việt.",
    workflow: [
      { title: "Giữ khoảng cách dịu nhẹ", detail: "Capture Guide nhắc bé không dí sát quá làm côn trùng bay mất." },
      { title: "Gắn thẻ bộ phận tự nhiên", detail: "Chỉ rõ râu cảm nhận, đốm cánh và gân lá trực tiếp trên vật thể thật." },
      { title: "Kể kiến thức vừa lứa tuổi", detail: "Giải thích cơ chế ngụy trang hoặc thụ phấn trong 2 câu ngắn gọn sinh động." },
      { title: "Sưu tầm bộ thẻ song ngữ", detail: "Lưu sinh vật vừa gặp vào sổ tay khám phá sân vườn kèm phát âm chuẩn." },
    ],
    outcomes: [
      "Biến thời gian dùng màn hình thành hoạt động khám phá thiên nhiên",
      "Giúp bé nhớ từ vựng song ngữ gắn liền với sự vật thật trước mắt",
    ],
    value: "Trải nghiệm học STEM trực quan, an toàn cho ứng dụng giáo dục và bảo tàng.",
    backend: "VLM lọc an toàn trẻ em + nhận diện loài sinh vật thường gặp",
    scene: {
      type: "answer",
      question: "Vì sao bạn bọ màu đỏ này lại có bảy chấm đen trên lưng?",
      answer: "Đây là bạn Bọ Rùa 7 chấm đó bé! Áo đỏ chấm đen giúp bạn báo cho chim biết mình không ngon đâu, và hôm nay bạn đang bảo vệ lá hoa dâm bụt bằng cách ăn sạch bọn rệp nhỏ!",
    },
  },
  "ai-mirror-stylist": {
    title: "AI Stylist phối đồ trước gương",
    tagline: "Xoay nhẹ trước gương lúc sáng sớm để AI kiểm độ hợp màu, dáng trang phục, lịch gặp đối tác và nhắc đổi giày theo dự báo mưa chiều.",
    device: "Điện thoại dựng trước gương toàn thân",
    problem: "Tủ đầy quần áo nhưng 7h45 sáng vẫn phân vân không biết áo khoác–giày đang mặc có hợp buổi họp khách hàng và cơn mưa chiều nay không.",
    withoutAi: "Thay ra mặc vào ba bốn bộ ngay sát giờ làm hoặc mua thêm đồ trùng lặp vì thiếu gợi ý phối sẵn.",
    withAi: "Tách từng lớp áo–quần–giày đang mặc, đối chiếu lịch họp và dự báo thời tiết để gợi ý đổi đúng 1 món phụ kiện có sẵn trong tủ của bạn.",
    workflow: [
      { title: "Canh trọn dáng trước gương", detail: "Capture Guide xác nhận lấy đủ từ đầu tới mũi giày dưới ánh sáng đều." },
      { title: "Tách lớp trang phục & sắc độ", detail: "Nhận diện chất liệu áo khoác ngoài, phom quần và màu giày đang mang." },
      { title: "Đối chiếu lịch trình & thời tiết", detail: "Cân bằng độ lịch sự buổi gặp trưa với xác suất mưa 70% lúc tan tầm." },
      { title: "Gợi ý đổi 1 món trong tủ", detail: "Đề xuất thay đôi loafer da lộn bằng giày da trơn có sẵn ở ngăn kệ B." },
    ],
    outcomes: [
      "Tận dụng tối đa món đồ đã có sẵn trong tủ thay vì quảng cáo mua mới",
      "Tránh hỏng giày đắt tiền do quên xem thời tiết trước khi ra khỏi nhà",
    ],
    value: "Tính năng tiện ích giữ chân người dùng mỗi sáng cho ứng dụng thời trang và bán lẻ.",
    backend: "Tách lớp trang phục + thư viện tủ đồ cá nhân + API thời tiết",
    scene: {
      type: "overlay",
      insights: [
        { title: "Giày da lộn dễ ố nếu gặp mưa 18h", detail: "Nên đổi sang đôi chelsea boot da trơn đen đang để ở ngăn B." },
        { title: "Bảng màu xanh rêu + kem hài hòa", detail: "Tỷ lệ phom áo khoác và độ tương phản rất hợp lịch gặp khách hàng." },
      ],
    },
  },
  "lego-boardgame-ar": {
    title: "Trợ lý tìm mảnh Lego & Phân tích bàn cờ thật",
    tagline: "Soi điện thoại xuống đống gạch Lego ngổn ngang để sáng đèn đúng mảnh cần tìm, hoặc quét bàn cờ gỗ ngoài đời để phân tích nước đi.",
    device: "Camera điện thoại · Soi mặt bàn từ trên cao",
    problem: "Bới tìm một mảnh khớp nối 1×2 nhỏ xíu giữa 900 mảnh Lego — hoặc chép từng nước cờ thật ngoài quán cà phê vào máy tính — rất tốn công.",
    withoutAi: "Đảo tay mỏi nhừ qua từng khay nhựa hoặc nhập lại 30 nước đi bằng tay lên ứng dụng phân tích cờ.",
    withAi: "AR bật sáng đúng vị trí mảnh 1×2 nằm khuất góc trái, hoặc nhận diện thế quân gỗ trên bàn để hiện ngay nước phản đòn vừa bỏ lỡ.",
    workflow: [
      { title: "Giữ máy song song mặt bàn", detail: "Bộ nhận diện quét toàn bộ mảnh ghép nhỏ hoặc 64 ô bàn cờ trong khung hình." },
      { title: "Lọc sáng duy nhất mảnh cần tìm", detail: "Ẩn 42 mảnh gây nhiễu qua Class Filter để làm nổi đúng mảnh khớp 1×2." },
      { title: "Số hóa thế cờ trên bàn gỗ", detail: "Chuyển góc chụp bàn cờ ngoài đời thành thế cờ chuẩn chỉ sau 1 lần bấm." },
      { title: "Gợi ý nước cờ hay hơn", detail: "Vẽ ngay mũi tên nước mã chiếu đôi trực tiếp lên mặt bàn thật." },
    ],
    outcomes: [
      "Tìm thấy mảnh hiếm chỉ trong vài giây không cần đổ tung các hộp",
      "Mang sức mạnh phân tích engine thẳng tới bàn cờ gỗ ở câu lạc bộ",
    ],
    value: "Ứng dụng thị giác máy tính cực thú vị cho cộng đồng đồ chơi lắp ráp và cờ bàn.",
    backend: "Bộ bắt vật thể nhỏ dày đặc + đồng bộ phối cảnh bàn cờ 64 ô",
    scene: {
      type: "overlay",
      insights: [
        { title: "Đã khoanh mảnh khớp 1×2 xám (trái giữa)", detail: "Đang nằm hé cạnh viên gạch đỏ dốc 2×4 — bộ lọc đã ẩn 42 mảnh khác." },
        { title: "Thế cờ đã khớp: Đen đi (-2.1)", detail: "Nước ...Mã c7 bắt đôi hậu và xe tốt hơn nước ...Tượng e7 trong ván vừa chơi." },
      ],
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
    title: "Robot tự hành kiểm kê kho, vẽ bản đồ & điều phối từ xa",
    tagline: "Đếm số thùng & mặt hàng trên từng kệ, vẽ bản đồ kho 2D SLAM, xác thực nhân viên phía trước và xin duyệt lách vật cản.",
    device: "Camera mũi RGB-D + camera cột quét kệ + LiDAR SLAM 2D trên robot AMR",
    problem: "Xem camera mũi robot đơn thuần không biết kệ còn bao nhiêu hàng, robot đang ở đâu trên sơ đồ kho, hay người đi phía trước là khách lạ hay nhân viên ca nào.",
    withoutAi: "Màn hình chỉ báo robot dừng giữa lối kho kèm video thô — không có số liệu tồn kệ, không có bản đồ kho hay danh tính người phía trước.",
    withAi: "“Kệ L12: 48 thùng Nguồn 24V · Kệ R12: 64 thùng Vỏ IoT · Phía trước 4.2m: NV Trần Quốc Huy (#WH-204, Ca Sáng, Kiểm kho Lối 12) · Xin duyệt lách phải qua pallet.”",
    workflow: [
      { title: "Thu nhận", detail: "Camera mũi robot, camera quét kệ trên cao và cảm biến LiDAR 2D SLAM." },
      { title: "Nhận diện", detail: "Đếm số thùng & mã SKU hai bên kệ, xác thực thẻ/chân dung nhân viên phía trước và định vị pallet chắn." },
      { title: "Quyết định", detail: "SightUI dựng bản đồ kho SLAM trực tiếp, hiện hồ sơ ca trực nhân viên, bảng tồn kệ và lộ trình lách tránh." },
      { title: "Hành động", detail: "Tự đồng bộ tồn kho lên WMS; người trực bấm Duyệt cho robot lách qua pallet trong 1 chạm." },
    ],
    outcomes: [
      "Đếm chính xác bao nhiêu thùng hàng, thuộc mã hàng gì trên từng dãy kệ robot đi qua",
      "Vẽ bản đồ kho 2D SLAM thời gian thực kèm nón quét LiDAR và đường vòng dự kiến",
      "Xác thực người phía trước có phải nhân viên không, họ tên, mã số, ca trực và vị trí ô kệ",
    ],
    value: "Biến mỗi chuyến chạy của robot thành một lần kiểm kê kho tự động và giám sát an toàn nhân sự chuẩn xác.",
    backend: "Rust · Cầu nối ROS 2 SLAM + đồng bộ kho WMS qua WebSocket",
    scene: {
      type: "machine",
      doing: "Đang dừng cách pallet gỗ 1.8 m tại Lối 12 (vừa quét 112 thùng kệ L12/R12)",
      next: "Lách sang phải qua pallet · Đã xác thực NV Huy (#WH-204) an toàn cách 4.2 m",
      request: {
        title: "Duyệt lộ trình lách phải tại Lối 12",
        detail: "Pallet gỗ chắn 60% lối trái · NV Trần Quốc Huy (#WH-204 · Ca Sáng) cách 4.2 m",
      },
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
  "predictive-cutin-blindspot": {
    title: "Dự đoán tạt đầu, mở cửa xe & lao ra đường",
    tagline: "Phân tích sớm góc bánh xe đang đánh lái hoặc dáng mở cửa bên lề trước khi va chạm kịp hình thành.",
    device: "Camera góc rộng phía trước + camera điểm mù hai bên",
    problem: "Hệ thống cảnh báo va chạm kiểu cũ chỉ kêu khi vật cản đã chui vào trước mũi xe, làm tài xế trong phố đông còn chưa tới nửa giây xử lý.",
    withoutAi: "Còi chỉ hú ầm lên khi xe máy đã tạt sát cản trước hoặc cánh cửa xe đậu bên lề bật tung ngay sát sườn.",
    withAi: "Thị giác đọc hướng lốp trước xoay ra ngoài và người cầm tay nắm cửa để báo một câu gọn 1,5 giây trước khi xe hoặc người lao ra.",
    workflow: [
      { title: "Bao quát hai lề đường", detail: "Camera đầu xe và hai gương soi đồng thời làn cạnh bên và xe đang đỗ." },
      { title: "Bắt tín hiệu chuẩn bị chuyển động", detail: "Đọc góc bánh lái xe đang đỗ, đèn phanh tắt và dáng xe máy nhấp nhổm." },
      { title: "Lọc nhiễu xe đỗ yên", detail: "Bỏ qua hàng xe đứng im để chỉ bật cảnh báo với quỹ đạo có xu hướng cắt làn." },
      { title: "Nhắc một nhịp theo hướng", detail: "Glance Cue hiện mũi tên đúng bên nguy cơ để nhả ga chuyển chân phanh sớm." },
    ],
    outcomes: [
      "Cảnh báo sớm trước khi xe máy tạt đầu hoặc xe bên đường bất ngờ mở cửa",
      "Giảm hẳn báo động giả khi đi nối đuôi chậm trong phố đông",
    ],
    value: "Phòng tránh tai nạn quẹt hông, tạt đầu và trẻ nhỏ chạy băng qua đường.",
    backend: "Bộ xử lý xe NPU · Dự báo quỹ đạo trên CAN + HUD",
    scene: {
      type: "glance",
      cueText: "Cửa xe trái sắp mở",
      reason: "Xe sedan đỗ bên trái vừa nhả đèn phanh và có cử động tay mở cửa 1,4 giây trước khi cánh cửa bung.",
    },
  },
  "time-gated-traffic-signs": {
    title: "Đọc biển báo phức tạp & Luật theo khung giờ",
    tagline: "Đọc biển cấm rẽ theo giờ, ngày chẵn/lẻ, biển công trình tạm và vạch kẻ mờ ngay trước khi xe đánh lái.",
    device: "Camera ADAS phía trước + đồng bộ đồng hồ xe",
    problem: "Bản đồ GPS thường cập nhật chậm biển cấm rẽ giờ cao điểm, biển ngày chẵn/lẻ hay rào chắn công trình tạm mới cắm qua đêm.",
    withoutAi: "Tài xế vừa lái vừa căng mắt đọc bảng phụ chữ nhỏ nhiều dòng giữa ngã tư, dẫn tới nhận giấy phạt nguội oan sau vài tuần.",
    withAi: "OCR phân tích biển phụ đối chiếu ngay ngày/giờ hiện tại, chỉ nhắc ngắn quy định đang có hiệu lực với hướng xi-nhan bạn chuẩn bị rẽ.",
    workflow: [
      { title: "Quét cổng biển & vạch đường", detail: "Đọc giá long môn trên cao, cột biển lề đường, biển cam công trình và mũi tên mờ." },
      { title: "Đối chiếu ngày giờ thực tế", detail: "Tự phân tích khung giờ 06:00–09:00 và quy tắc đỗ xe ngày chẵn hay lẻ." },
      { title: "Kiểm tra theo hướng xi-nhan", detail: "Chỉ hiện cảnh báo cấm nếu bạn bật xi-nhan vào nhánh đang khóa giờ." },
      { title: "Tự ẩn khi qua giao lộ", detail: "Dọn sạch màn hình trung tâm ngay sau khi qua nút giao." },
    ],
    outcomes: [
      "Tránh bị phạt nguội oan với biển phụ khung giờ và ngày chẵn/lẻ phức tạp",
      "Bắt kịp biển phân luồng tạm ở công trường mà bản đồ ngoại tuyến chưa có",
    ],
    value: "Trợ lý đọc luật đường phố thực tế tối ưu cho giao thông đô thị phức tạp.",
    backend: "OCR trên xe + bộ giải quy tắc hiệu lực theo thời gian",
    scene: {
      type: "overlay",
      insights: [
        { title: "Cấm rẽ trái đang hiệu lực tới 09:00", detail: "Khung giờ hiện tại nằm trong giờ cấm buổi sáng — giữ thẳng làn đi tiếp." },
        { title: "Công trường rào làn cách 60 m", detail: "Cọc tiêu cam ép hẹp làn ngoài bên phải ngay sau vạch đi bộ." },
      ],
    },
  },
  "pothole-flood-depth": {
    title: "Cảnh báo ổ gà, vật cản rơi & Độ sâu điểm ngập",
    tagline: "Ước lượng độ ngập so với gầm xe phía trước và đẩy ghim cảnh báo tức thì lên bản đồ cho các xe đi sau.",
    device: "Camera kép cản trước + mạng chia sẻ V2X",
    problem: "Đường ngập mưa lớn che kín ổ gà sâu và khiến không ít xe bị thủy kích chết máy giữa vùng nước trũng bất ngờ.",
    withoutAi: "Đoán mò độ sâu vũng nước qua đèn pha trong mưa xối xả rồi lao xuống điểm trũng sâu quá gầm xe.",
    withAi: "So sánh mực nước với bó vỉa hè và bánh xe đi trước để báo cụ thể 'Ngập ~28 cm', đồng thời gửi ghim vị trí cho các xe đang tới gần.",
    workflow: [
      { title: "Quét mặt đường phía trước", detail: "Tách vùng mặt nước phản chiếu, ổ gà sắc cạnh và vật rơi trên đường cao tốc." },
      { title: "Ước lượng độ ngập so với họng hút", detail: "Đo mực nước dựa theo chiều cao bó vỉa hè hoặc tâm bánh xe lân cận." },
      { title: "Báo giới hạn an toàn xe", detail: "Nhắc mạnh trên màn trung tâm khi mực nước tiến sát ngưỡng hút gió gầm xe." },
      { title: "Chia sẻ bản đồ cộng đồng", detail: "Chỉ đẩy ghim tọa độ cảnh báo (không gửi video thô) cho xe chạy sau." },
    ],
    outcomes: [
      "Giảm rủi ro thủy kích động cơ và gãy thước lái trong mùa mưa ngập",
      "Tạo bản đồ ổ gà và điểm ngập sống động từ chính cộng đồng xe chạy phố",
    ],
    value: "Bảo vệ gầm máy và an toàn cao tốc nhờ cảnh báo đường hỏng theo thời gian thực.",
    backend: "Thị giác đo sâu trên xe + đồng bộ bản đồ V2X gọn nhẹ",
    scene: {
      type: "overlay",
      insights: [
        { title: "Mực ngập ước tính ~28 cm vượt ngưỡng sedan", detail: "Làn trái tiệm cận họng hút gió gầm thấp — cân nhắc quay đầu hoặc bám sống đường cao." },
        { title: "Đã xếp hàng đẩy ghim cảnh báo", detail: "Gửi thẻ tọa độ điểm ngập cho các xe đang hướng tới nút giao này." },
      ],
    },
  },
  "parking-360-narrow-alley": {
    title: "Trợ lý đỗ xe & Lách ngõ hẹp bằng giọng nói",
    tagline: "Kết hợp camera 360 để đo từng centimet khe tường–gương chiếu hậu và đọc lệnh đánh lái từng nhịp bằng giọng nói.",
    device: "Camera 360 quanh xe + cảm biến góc lái + loa cabin",
    problem: "Cảm biến siêu âm thông thường cứ dưới 30 cm là kêu tít kéo dài liên tục — ngay lúc bạn cần biết chính xác gương còn lọt khe ngõ hẹp hay không.",
    withoutAi: "Tiếng bíp réo liên hồi làm tài xế phải thò đầu qua cửa sổ hoặc xuống xe ngó từng chút một giữa ngõ chật.",
    withAi: "Camera 360 dựng quỹ đạo bánh xe thực tế, kiểm tra độ lọt toàn thân trước khi tiến và đọc rành mạch từng nhịp ('Đánh hết lái trái · tiến 30cm').",
    workflow: [
      { title: "Đo rộng lọt lòng ngõ hẹp", detail: "Ghép ảnh camera hai bên sườn để tính khoảng hở thực từ mép gương tới tường." },
      { title: "Mô phỏng vệt bánh quay đầu", detail: "Kiểm góc quét cản trước và bánh sau trước khi đánh lái hết cỡ." },
      { title: "Đọc lệnh lái từng bước", detail: "Kết hợp giọng nói và Glance Cue đưa đúng 1 bước đánh lái + khoảng cách tiến." },
      { title: "Giữ an toàn khe hở 10 cm", detail: "Theo dõi sát mép gương phải khi đầu xe từ từ lách qua cột điện." },
    ],
    outcomes: [
      "Hết cảnh xước gương, cọ la-zăng hay móp hông xe khi vào ngõ nhỏ",
      "Thay tiếng kêu báo gần bằng chỉ dẫn góc lái thực tế dễ làm theo",
    ],
    value: "Giúp lái mới lẫn xe lớn lách ngõ phố Việt và ghép xe chật nhẹ nhàng.",
    backend: "Camera 360 BEV + mô phỏng quỹ đạo đánh lái Ackermann",
    scene: {
      type: "glance",
      cueText: "Đánh trái · cách tường 10cm",
      reason: "Gương phải còn dư 10 cm tới cột bê tông; giữ hết lái trái khi nhích lên 30 cm sẽ thoát góc cua sạch.",
    },
  },
  "night-fog-vision-boost": {
    title: "Tăng cường thị giác ban đêm & Sương mù quốc lộ",
    tagline: "Làm nổi bật người mặc áo tối màu, xe đạp không đèn hay gia súc băng qua đường giữa đêm sương trên màn trung tâm.",
    device: "Camera nhạy sáng HDR / cận hồng ngoại + màn hình trung tâm",
    problem: "Bật đèn pha gây chói xe ngược chiều, nhưng đi đèn cốt qua đoạn quốc lộ không đèn hoặc sương mù rất khó thấy xe đạp tối màu ở khoảng cách gần.",
    withoutAi: "Mắt căng thẳng nhìn qua màn mưa lóa đèn pha ngược chiều và chỉ thấy bóng đen ở cự ly 20 m quá trễ.",
    withAi: "Lọc chói đèn ngược chiều và tăng tương phản bóng người/gia súc ven đường, vẽ viền sáng rõ nét lên màn hình trung tâm để kịp giảm tốc.",
    workflow: [
      { title: "Thu nhận khung HDR / thiếu sáng", detail: "Cân bằng giữa nguồn sáng đèn LED ngược chiều và vùng lề đường tối đen." },
      { title: "Tách mục tiêu không phản quang", detail: "Nhận diện người đi bộ áo tối màu, xe đạp không đèn và trâu bò thả rông." },
      { title: "Tô viền nổi bật trên đồng hồ", detail: "Phủ khung viền rõ nét mục tiêu ẩn trong màn sương ngay trước khi đèn cốt chiếu tới." },
      { title: "Báo hướng né tức thì", detail: "Phát âm báo ngắn kèm hướng lệch làn an toàn." },
    ],
    outcomes: [
      "Mở rộng gấp đôi khoảng thời gian phản ứng khi chạy quốc lộ đêm có sương",
      "Giảm nguy cơ va chạm với xe đạp không đèn và người đi bộ bên lề",
    ],
    value: "Mang tính năng nhìn xuyên đêm tầm giá phổ thông lên mọi mẫu xe.",
    backend: "ISP tăng cường thiếu sáng + tách bóng mục tiêu thời gian thực",
    scene: {
      type: "overlay",
      insights: [
        { title: "Xe đạp không đèn ở lề phải (54 m)", detail: "Tầm nhìn cốt trong sương hạn chế — chủ động nhả ga và giữ lệch trái nhẹ." },
        { title: "Người đi bộ mặc áo tối bên lề trái", detail: "Đã làm nổi khung đối tượng ẩn ngoài quầng sáng đèn pha." },
      ],
    },
  },
  "cabin-drowsy-medical-alert": {
    title: "Cảnh báo ngủ gật & Sự cố sức khỏe khẩn cấp",
    tagline: "Theo dõi nhịp chớp mắt và gục đầu tại máy để đánh thức kịp lúc hoặc bật đèn khẩn cấp, gọi cứu hộ khi mất phản hồi.",
    device: "Camera hồng ngoại cột lái (DMS) + rơ-le khẩn cấp",
    problem: "Cảm biến vô-lăng cũ chỉ biết báo khi xe đã lạng qua vạch kẻ đường, và hoàn toàn bó tay nếu tài xế đột ngột gặp đột quỵ trên cao tốc.",
    withoutAi: "Xe chệch làn mới kêu báo động trễ hoặc tiếp tục trôi nếu người lái bất tỉnh đột ngột.",
    withAi: "Xử lý hoàn toàn cục bộ trên cột lái: phân biệt nhắm mắt kéo dài với đổ gục thân người, nâng cấp dần từ rung đánh thức tới bật hazard gọi cứu trợ.",
    workflow: [
      { title: "Theo dõi mí mắt & cột sống cổ", detail: "Camera hồng ngoại nhìn xuyên kính râm theo dõi độ sụp mí và góc gục cổ." },
      { title: "Xử lý kín trên chip xe", detail: "Mọi đánh giá tỉnh táo diễn ra tại chỗ, không gửi video mặt ra ngoài xe." },
      { title: "Nâng cấp cảnh báo theo nấc", detail: "Từ còi + siết nhẹ dây đai sang bật đèn cảnh báo và giọng hỏi kiểm tra tỉnh táo." },
      { title: "Tự gọi cứu hộ khi không phản hồi", detail: "Nếu tài xế im lặng quá thời hạn an toàn, tự động gửi vị trí GPS khẩn cấp." },
    ],
    outcomes: [
      "Bắt dấu hiệu chợp mắt 3–5 giây trước khi xe kịp lao lệch làn",
      "Tạo lớp bảo vệ sinh mạng cho tình huống đột quỵ đơn độc trên đường dài",
    ],
    value: "Đạt chuẩn an toàn Euro-NCAP và bảo vệ an toàn cao cho tài xế đường trường.",
    backend: "DMS trên xe · Tính PERCLOS cục bộ & kích hoạt SOS khẩn",
    scene: {
      type: "glance",
      cueText: "Ngủ gật · Tấp lề ngay",
      reason: "Mí mắt nhắm liên tục 1,8 giây kèm đầu gục 14° — hệ thống sẵn sàng bật đèn khẩn cấp nếu không phản hồi trong 4 giây.",
    },
  },
  "child-pet-cabin-check": {
    title: "Chống bỏ quên trẻ em & Thú cưng trên xe",
    tagline: "Sau khi tắt máy khóa cửa, camera tự quét hàng ghế sau để hú còi, hé kính thoáng gió và gọi điện liên tục cho chủ xe.",
    device: "Camera góc rộng trần cabin + kết nối gọi từ xa",
    problem: "Nhiệt độ trong xe đỗ ngoài nắng tăng vọt cực nhanh chỉ sau vài phút; phụ huynh kiệt sức rất dễ quên bé ngủ yên trên ghế trẻ em phía sau.",
    withoutAi: "Xe khóa kín lặng thinh giữa bãi đỗ nắng gắt khi bên trong vẫn còn trẻ nhỏ hoặc thú cưng.",
    withAi: "Sau khi khóa cửa 30 giây, camera trần quét toàn bộ hàng ghế sau và hộc chân; nếu còn trẻ hay thú cưng, lập tức hú còi, hạ hé kính/bật quạt và gọi điện liên tục.",
    workflow: [
      { title: "Kích hoạt quét sau khóa cửa", detail: "Quét hàng ghế 2–3, ghế quay ngược và sàn sau 30 giây sau khi tắt máy khóa xe." },
      { title: "Nhận diện cử động thở & hình dáng", detail: "Kết hợp hình khối ghế trẻ em, thú cưng với chuyển động vi mô." },
      { title: "Hé kính lấy gió & hú còi", detail: "Tự hạ kính 5 cm, bật quạt gió khoang cabin và nháy đèn thu hút người quanh bãi." },
      { title: "Gọi điện liên tục chủ xe", detail: "Đổ chuông khẩn kèm thông báo cho số dự phòng người thân đến khi xác nhận." },
    ],
    outcomes: [
      "Chặn đứng thảm kịch quên trẻ nhỏ và thú cưng trong xe đóng kín nắng nóng",
      "Chủ động thông gió + gọi báo động thay vì chỉ gửi notification im lặng",
    ],
    value: "Tính năng an toàn gia đình thiết yếu theo chuẩn bảo vệ trẻ em toàn cầu.",
    backend: "Vi điều khiển tiết kiệm điện + gọi khẩn cấp qua LTE xe",
    scene: {
      type: "events",
      cameraNames: { "cabin-overhead": "Trần Cabin · Sau Khóa Cửa" },
      typeLabels: { occupancy_locked: "Phát hiện còn người/thú cưng" },
    },
  },
  "cabin-comfort-auto-tune": {
    title: "Cá nhân hóa tiện nghi & Vùng ngủ yên trên xe",
    tagline: "Tự chỉnh ghế/gương theo hồ sơ người lái tại chỗ và tự giảm loa, dịu gió điều hòa phía sau khi hành khách đang ngủ.",
    device: "Camera trần cabin + điều phối loa & điều hòa vùng",
    problem: "Hai vợ chồng đổi lái phải bấm chỉnh lại ghế–gương mất công, hoặc đang nghe podcast giữa đường thì gió lạnh và loa sau thổi thẳng vào người thân vừa thiếp ngủ.",
    withoutAi: "Chọc tay qua nhiều lớp menu màn hình cảm ứng khi đang lái để kéo âm thanh dồn lên trước và hạ quạt gió sau.",
    withAi: "Hồ sơ cục bộ trên xe tự trả ghế–gương êm ái (không tải dữ liệu khuôn mặt lên mây), còn camera nhận biết tư thế ngủ hàng sau để dịu loa & gió vùng đó.",
    workflow: [
      { title: "Khớp hồ sơ lái cục bộ", detail: "Kết hợp chìa khóa số và hồ sơ trên xe để tự chỉnh sẵn vị trí ghế, gương, nhạc." },
      { title: "Quan sát tư thế nghỉ ngơi", detail: "Nhận biết người ngồi ghế phụ hoặc hàng sau đang chợp mắt mà không lưu ảnh." },
      { title: "Dịu vùng âm thanh & gió lạnh", detail: "Tự đẩy cân bằng loa về đầu xe và hạ nấc quạt điều hòa tại ghế đang ngủ." },
      { title: "Chạm giữ nếu muốn đổi", detail: "Hiện thẻ nhỏ gọn trên màn để tài xế mở lại gió lạnh bất cứ lúc nào." },
    ],
    outcomes: [
      "Không còn cúi tìm menu chỉnh âm lượng vùng hay điều hòa khi đang chạy cao tốc",
      "Xử lý riêng tư hoàn toàn tại chip cabin, không lưu trữ dữ liệu sinh trắc bên ngoài",
    ],
    value: "Nâng trải nghiệm xe điện gia đình lên đẳng cấp khoang hạng sang biết quan tâm.",
    backend: "Bus nội bộ cabin · CAN / LIN điều chỉnh ghế, âm & HVAC vùng",
    scene: {
      type: "overlay",
      insights: [
        { title: "Đã nạp hồ sơ tiện nghi B cho người lái", detail: "Khôi phục sẵn độ cao ghế, gương hậu theo hồ sơ mã hóa cục bộ trên xe." },
        { title: "Bật chế độ ngủ yên hàng ghế 2-phải", detail: "Đã hạ loa sau -6 dB về phía trước và giảm quạt gió vùng phải xuống mức 1." },
      ],
    },
  },
  "gesture-gaze-cabin-control": {
    title: "Điều khiển không chạm bằng cử chỉ tay & Ánh mắt",
    tagline: "Vẫy nhẹ nhận/từ chối cuộc gọi hay xoay âm lượng kết hợp kiểm ánh mắt xác nhận — không rời mắt dò nút cảm ứng.",
    device: "Cảm biến hồng ngoại bảng điều khiển + HUD",
    problem: "Xe đời mới dồn hết nút quạt gió, nghe gọi vào màn hình kính phẳng làm tài xế phải rời mắt xuống đường để chạm trúng icon nhỏ xíu lúc xe rung xóc.",
    withoutAi: "Chạm hụt nút trên màn hình khi xe qua gờ giảm tốc gây mất tập trung kéo dài 2–3 giây cực nguy hiểm.",
    withAi: "Ghép cử chỉ tay nhẹ vùng vô-lăng với liếc mắt xác nhận chớp nhoáng, phản hồi tiếng bíp gọn để tay đặt thẳng vô-lăng và mắt giữ cao trên kính lái.",
    workflow: [
      { title: "Khóa vùng tay & ánh mắt", detail: "Phân biệt thao tác vẫy tay có chủ đích với động tác vặn vô-lăng thông thường." },
      { title: "Lọc nhiễu tay người ngồi cạnh", detail: "Chỉ kích hoạt khi hướng nhìn người lái khớp thẻ điều khiển, bỏ qua vung tay hành khách." },
      { title: "Xác nhận gọn trong 1 giây", detail: "Phát âm báo êm kèm thẻ trạng thái 3 từ không che bản đồ dẫn đường." },
      { title: "Trả sạch màn hình lái", detail: "Tự thu thẻ trạng thái sau 1,5 giây thực thi xong." },
    ],
    outcomes: [
      "Giảm mạnh thời gian cúi nhìn chạm màn hình cảm ứng khi chạy nhanh",
      "Không nhầm lẫn khi hành khách bên cạnh trò chuyện vung tay",
    ],
    value: "Mang lại cảm giác điều khiển tự nhiên như nút vật lý cho buồng lái toàn màn hình.",
    backend: "Khung xương bàn tay hồng ngoại + HMI khóa theo hướng nhìn",
    scene: {
      type: "glance",
      cueText: "Đã từ chối gọi",
      reason: "Nhận diện cử chỉ gạt tay có chủ đích kết hợp ánh mắt liếc xác nhận, bỏ qua cử động tay ghế phụ.",
    },
  },
  "novice-driver-trip-coach": {
    title: "Huấn luyện viên tổng kết lái xe cho tài mới",
    tagline: "Sau mỗi chặng, AI tổng hợp thói quen giữ khoảng cách, nhịp liếc gương trước khi chuyển làn và độ êm khi vào cua.",
    device: "Camera hành trình 2 chiều + app điện thoại tài xế",
    problem: "Tài mới vừa lấy bằng hay giữ thói quen quên liếc gương điểm mù hoặc bám sát xe trước mà không có thầy ngồi cạnh nhắc sửa.",
    withoutAi: "Người nhà ngồi bên nhắc hồi hộp gây áp lực tâm lý hoặc chỉ có video hành trình thô dài cả tiếng khó rút kinh nghiệm.",
    withAi: "Sau khi đỗ xe, AI lọc đúng 2 giây cần chú ý (ví dụ quên liếc gương phải trước khi bật xi-nhan nhập làn) kèm mốc tua xem trực tiếp.",
    workflow: [
      { title: "Đồng bộ đường và ánh nhìn", detail: "Ghép thời điểm đánh xi-nhan chuyển làn với hướng đầu liếc gương chiếu hậu." },
      { title: "Đo khoảng cách & phanh vào cua", detail: "Chấm khoảng đệm an toàn tính bằng giây và độ mượt giảm tốc trước cua." },
      { title: "Chọn lọc điểm cần sửa", detail: "Không cằn nhằn vặt — chỉ trích đúng 1–2 tình huống nên rút kinh nghiệm." },
      { title: "Hỏi đáp nhảy thẳng đoạn clip", detail: "Tài mới hỏi đoạn chuyển làn thiếu an toàn và xem lại đúng 10 giây đó." },
    ],
    outcomes: [
      "Thay lời nhắc căng thẳng trên xe bằng phản hồi khách quan nhẹ nhàng sau chuyến",
      "Rèn chuẩn phản xạ liếc gương và giữ khoảng đệm 2 giây trong 1.000 km đầu",
    ],
    value: "Công cụ luyện tay lái an toàn cho tài mới, trung tâm đào tạo và xe gia đình.",
    backend: "Trình đánh chỉ mục 2 camera · Khoảng cách + xi-nhan + ánh nhìn",
    scene: {
      type: "answer",
      question: "Chặng lái 35 phút hôm nay mình cần lưu ý điều gì nhất?",
      answer: "Khoảng cách an toàn trên cao tốc giữ tốt (trung bình 2,4 giây) và vào cua khá mượt. Chỉ cần sửa phản xạ nhìn gương phải sớm hơn trước khi xi-nhan nhập làn — hai lần lúc 14:22 và 27:08 đã bật xi-nhan trước khi quay mắt nhìn gương phải.",
    },
  },
  "sentry-smart-guard": {
    title: "Chế độ “Vệ sĩ” đỗ xe thông minh",
    tagline: "Phân biệt rõ người đi ngang với kẻ thử kéo tay nắm cửa, bẻ gương hay xe cạnh mở cửa va quẹt để xuất clip 10 giây.",
    device: "Camera 360 quanh xe · Chế độ chờ siêu tiết kiệm điện",
    problem: "Chế độ ghi chuyển động thường ở hầm chung cư rất tốn bình điện 12V và đầy ắp hàng trăm clip người đi bộ ngang qua vô hại.",
    withoutAi: "Sáng ra thấy thẻ nhớ kín đặc video hàng xóm đi đổ rác mà không lọc được đúng giây va quẹt.",
    withAi: "Tự bỏ qua người đi lướt ngang, chỉ hú loa/nháy đèn và cắt gửi clip 10 giây về điện thoại khi có kẻ đứng rà sờ tay nắm, bẻ gương hoặc cửa xe kế bên đập vào thân vỏ.",
    workflow: [
      { title: "Canh vùng cận thân xe", detail: "Đánh thức ghi full-frame khi có người nán lại trong vòng 60 cm quá 4 giây." },
      { title: "Tách hành vi cố ý vs đi ngang", detail: "Phân biệt người đi chợ ngang qua với động tác giật tay nắm hoặc xe cạnh bung cửa." },
      { title: "Cảnh cáo trước khi cạy phá", detail: "Nháy đèn pha kèm câu cảnh báo lịch sự nếu tiếp tục bám gần thân xe." },
      { title: "Đẩy clip 10 giây về app", detail: "Cắt gọn khoảnh khắc trước–sau va chạm gửi thẳng về điện thoại chủ xe." },
    ],
    outcomes: [
      "Giảm hơn 90% clip báo động giả trong bãi xe trung tâm thương mại",
      "Chụp trúng bằng chứng cửa xe bên cạnh quẹt trầy sơn chỉ trong một clip ngắn",
    ],
    value: "Giữ xe an toàn mỗi ngày mà không làm cạn bình điện.",
    backend: "MCU tiết kiệm pin + bộ lọc tiếp xúc thân vỏ & tay nắm cửa",
    scene: {
      type: "events",
      cameraNames: { "side-left": "Camera Hông Trái", "side-right": "Camera Hông Phải" },
      typeLabels: { handle_pull: "Kéo tay nắm cửa", door_ding: "Xe cạnh mở cửa quẹt", passerby: "Người đi ngang (đã lọc)" },
    },
  },
  "auto-crash-reconstruction": {
    title: "Tự động lập hồ sơ va chạm & Giám định quỹ đạo 2D",
    tagline: "Khóa chặt dữ liệu khi va chạm, trích khung hình rõ nhất biển số liên quan, tính vận tốc trước đâm và vẽ sơ đồ quỹ đạo 2D.",
    device: "Camera hành trình 2 chiều + cảm biến gia tốc IMU 6 trục",
    problem: "Sau tai nạn giao thông, thẻ nhớ thường ghi đè mất đoạn quan trọng hoặc video rung nhòe không đủ số liệu tốc độ để phân định đúng sai với bảo hiểm.",
    withoutAi: "Tranh cãi giữa đường còn giám định viên mất nhiều tuần phóng to từng khung ảnh nhòe mờ.",
    withAi: "Xung va chạm tự động khóa két an toàn 30s trước–sau, lọc đúng khung hình sắc nét biển số xe gây tai nạn và vẽ sơ đồ quỹ đạo–tốc độ 2D minh bạch.",
    workflow: [
      { title: "Khóa vùng đệm theo cảm biến va đập", detail: "Bảo vệ bất biến 30 giây trước và 30 giây sau thời điểm va chạm khỏi vòng lặp xóa đè." },
      { title: "Tái dựng tốc độ & làn đường", detail: "Ghép CAN tốc độ với phép chiếu vạch kẻ đường để tính vận tốc tương đối." },
      { title: "Trích khung biển số xe liên quan", detail: "Chọn khung hình rõ nét nhất chỉ dành riêng cho phương tiện tham gia va chạm." },
      { title: "Xuất bộ hồ sơ gửi công an / bảo hiểm", detail: "Đóng gói ảnh thời gian, đồ thị phanh và sơ đồ đường đi 2D." },
    ],
    outcomes: [
      "Không lo mất clip bằng chứng do thẻ nhớ ghi vòng lặp",
      "Rút ngắn tranh chấp bồi thường bảo hiểm nhờ đồ thị quỹ đạo và tốc độ khách quan",
    ],
    value: "Bằng chứng pháp lý chuẩn chỉnh cho xe cá nhân, xe công nghệ và đội xe.",
    backend: "Két dữ liệu IMU + chọn khung nét đa frame + giải quỹ đạo 2D",
    scene: {
      type: "answer",
      question: "Tóm tắt tốc độ, diễn biến va chạm và khung hình bằng chứng rõ nhất.",
      answer: "Xe mình đạp phanh trước va chạm 1,6 giây từ 44 km/h xuống còn 18 km/h trong đúng làn đi thẳng. Xe cắt ngang đi qua ở tốc độ ~52 km/h ngược tín hiệu làn giao. Khung hình rõ nhất biển số xe liên quan đã được khóa tại mốc -0,4 giây.",
    },
  },
  "valet-garage-guard": {
    title: "Chế độ giao xe an toàn (Valet & Gara)",
    tagline: "Theo dõi khi giao chìa cho bãi giữ xe hoặc xưởng sửa: cảnh báo chạy quá tốc độ, ra khỏi khu vực hoặc lục đồ trong cabin.",
    device: "Camera hành trình trước + cabin · Chế độ hàng rào địa lý",
    problem: "Giao xe cho nhân viên giữ xe khách sạn hoặc gara dễ phát sinh lo ngại bị lấy xe chạy việc riêng, rồ ga quá tốc độ hoặc lục lọi hộc táp-lô.",
    withoutAi: "Nhận xe về mới thấy công-tơ-mét nhảy thêm hàng chục km hoặc thiếu đồ trong hộc tay.",
    withAi: "Chế độ Valet khóa vòng bán kính 300 m / 25 km/h và báo ngay khi có động tác lục cốp/hộc đồ cá nhân (nhưng vẫn tôn trọng thợ nâng gầm trong khoang máy).",
    workflow: [
      { title: "Kích hoạt hàng rào khu vực", detail: "Khoá phạm vi cho phép quanh bãi xe và ngưỡng tốc độ an toàn ngay khi xuống xe." },
      { title: "Bảo vệ hộc chứa đồ cá nhân", detail: "Bắt hành vi mở kéo hộc táp-lô, bệ tỳ tay hay lục ba lô để lại trên ghế." },
      { title: "Cảnh báo phóng nhanh hoặc đi xa", detail: "Gửi cảnh báo kèm đoạn clip nếu xe vượt ngưỡng tốc độ hoặc ra khỏi hàng rào." },
      { title: "Chỉ báo khi vượt ngưỡng", detail: "Không làm phiền nếu nhân viên đưa xe đỗ gọn đúng ô B2." },
    ],
    outcomes: [
      "Ngăn chặn lấy xe đi dạo hoặc lục soát tư trang trong cabin",
      "Minh bạch trách nhiệm giữa chủ xe, bãi valet và xưởng dịch vụ",
    ],
    value: "Tạo niềm tin tuyệt đối khi gửi xe sang ở khách sạn và gara bảo dưỡng.",
    backend: "Giám sát geofence + bộ phát hiện mở hộc đồ nội thất",
    scene: {
      type: "events",
      cameraNames: { "front-road": "Camera Trước", "cabin-cam": "Camera Khoang Lái" },
      typeLabels: { speed_exceeded: "Chạy quá ngưỡng Valet (>35 km/h)", zone_exit: "Ra khỏi vùng bãi 300 m", console_tamper: "Mở hộc đồ / bệ tỳ tay" },
    },
  },
  "basement-pillar-memory": {
    title: "Tự ghi nhớ vị trí đỗ trong hầm chung cư / sân bay",
    tagline: "Ngay khi tắt máy trong hầm lớn, camera tự đọc mã cột, màu phân khu và tầng hầm để gửi ghim ảnh thẳng về điện thoại.",
    device: "Camera quanh xe + tự đồng bộ app điện thoại khi về số P",
    problem: "GPS mất hoàn toàn dưới tầng hầm B2–B3 các đại siêu thị và sân bay, khiến khách quay lại đi vòng quanh bấm khóa tìm tiếng còi xe.",
    withoutAi: "Phải nhớ rút điện thoại tự chụp cột bê tông — nhưng lúc vội đi gặp khách hay quên sạch.",
    withAi: "Khi tắt máy, hệ thống tự quét camera quanh xe tìm cột rõ nhất ('Hầm B2 · Khu Vàng · Cột E14'), cắt ảnh và gửi thẳng ghim về điện thoại.",
    workflow: [
      { title: "Quét 4 hướng lúc về số P", detail: "Kiểm tra nhanh camera trước, sau và hai bên hông ngay khi tắt máy." },
      { title: "Đọc mã cột & màu khu vực", detail: "OCR tách số tầng, màu sơn cột và biển chỉ dẫn sảnh thang máy lân cận." },
      { title: "Gửi thẻ ảnh vị trí về app", detail: "Lưu gọn ảnh cột đỗ xe kèm tên khu và thời điểm khóa cửa." },
      { title: "Mở hỏi tìm xe nhanh", detail: "Lúc quay lại chỉ cần mở app hoặc hỏi đường đi tới đúng sảnh thang máy gần nhất." },
    ],
    outcomes: [
      "Hết hoàn toàn cảnh đi lạc tìm xe dưới hầm B2, B3 sân bay và trung tâm thương mại",
      "Chạy hoàn toàn tự động ngay cả khi tầng hầm không có sóng GPS hay 4G",
    ],
    value: "Tiện ích thông minh gắn kết liền mạch giữa xe hơi kết nối và điện thoại chủ xe.",
    backend: "Chụp tự động lúc tắt máy + OCR mã cột đẩy về điện thoại",
    scene: {
      type: "answer",
      question: "Xe đang đỗ chính xác ở cột nào và gần sảnh thang máy nào nhất?",
      answer: "Xe đang đỗ tại Tầng hầm B2 · Khu Vàng · Cột E14, cách sảnh thang máy C khoảng 18 m về phía tây (đã lưu ảnh cột lúc 14:05 khi tắt máy).",
    },
  },
  "rideshare-driver-sos": {
    title: "Bảo vệ tài xế xe công nghệ · SOS ngầm mã hóa",
    tagline: "Phát hiện hành vi xô xát hoặc đe dọa trong cabin để tự bật ghi hình mã hóa đẩy lên mây và báo tổng đài mà không lộ thao tác bấm.",
    device: "Camera trong cabin + kết nối tổng đài khẩn cấp mã hóa",
    problem: "Khi gặp khách say xỉn gây gổ ban đêm, tài xế cố vươn tay bấm nút SOS trên màn hình rất dễ kích động đối phương giật máy hoặc hành hung nặng hơn.",
    withoutAi: "Không kịp gọi hỗ trợ giữa lúc xô xát, hoặc bị đập mất điện thoại/thẻ nhớ khiến toàn bộ bằng chứng mất sạch.",
    withAi: "AI phát hiện động tác lao người giằng co về phía ghế lái để kích hoạt ngầm luồng ghi hình–ghi âm mã hóa đẩy lên mây kèm GPS về tổng đài.",
    workflow: [
      { title: "Theo dõi cử chỉ xô xát & đe dọa", detail: "Nhận diện động tác vươn người giật vô-lăng, túm áo hoặc lao qua lưng ghế tài xế." },
      { title: "Kích hoạt hoàn toàn kín đáo", detail: "Không nháy màn hình hay hú còi gây kích động; âm thầm khóa kênh truyền về tổng đài." },
      { title: "Đẩy từng gói mã hóa lên mây", detail: "Lưu tức thời các đoạn bằng chứng lên cloud đề phòng cam bị rút nguồn." },
      { title: "Tổng đài hỗ trợ khẩn theo tọa độ", detail: "Điều phối viên thấy ngay mức khẩn và vị trí thực để gọi kiểm tra hoặc báo công an." },
    ],
    outcomes: [
      "Bảo vệ tính mạng tài xế trong tình huống không thể đưa tay bấm nút SOS",
      "Chống hủy chứng cứ khi đối tượng đập phá cam hay rút thẻ nhớ",
    ],
    value: "Lớp lá chắn an toàn thiết thực cho hãng gọi xe công nghệ và taxi chạy đêm.",
    backend: "Bộ phát hiện xô xát trên máy · Truyền tải E2EE lên tổng đài",
    scene: {
      type: "events",
      cameraNames: { "rideshare-cabin": "Xe #412 · Két Cabin" },
      typeLabels: { cabin_altercation: "Xô xát / lao về phía tài xế" },
    },
  },
  "rideshare-lost-item-scan": {
    title: "Nhắc đồ bỏ quên trên xe dịch vụ (Taxi / Công nghệ)",
    tagline: "Khách vừa xuống xe đóng cửa, camera quét nhanh ghế sau và sàn để báo ngay điện thoại, ví tiền hay túi xách còn sót lại.",
    device: "Camera góc rộng soi hàng ghế sau + chuông màn hình lái",
    problem: "Khách xuống xe 20 phút mới phát hiện rơi điện thoại tối màu dưới thảm sàn đen, kéo theo cả tài xế lẫn khách mất hàng giờ chạy vòng trả đồ.",
    withoutAi: "Tài xế đạp ga hòa vào dòng xe ngay sau khi khách sập cửa, còn chiếc ví nằm khuất dưới kẽ ghế.",
    withAi: "Cảm biến đóng cửa kích hoạt so khớp nhanh ghế sau trong 2 giây, báo tiếng chuông nhẹ và khoanh món đồ ngay khi khách còn đang đứng trên vỉa hè.",
    workflow: [
      { title: "So khớp khi cửa sau vừa đóng", detail: "Đối chiếu ảnh băng ghế và sàn với trạng thái ghế trống chuẩn chỉ trong 2 giây." },
      { title: "Bắt điện thoại, ví & túi tối màu", detail: "Nhận diện tốt vật nhỏ nằm kẹt mép đệm dưới ánh đèn trần yếu." },
      { title: "Báo kịp lúc xe chưa lăn bánh", detail: "Hiện vị trí món đồ trên màn trung tâm trong 2,5 giây để tài xế gọi khách quay lại." },
      { title: "Tự xóa ảnh ngay nếu trống", detail: "Xóa sạch ảnh tạm tức thì khi băng ghế xác nhận sạch đồ." },
    ],
    outcomes: [
      "Trả đồ bỏ quên ngay tại lề đường trong 10 giây thay vì hẹn ship vòng vèo",
      "Giảm mạnh khiếu nại thất lạc đồ trên các ứng dụng gọi xe",
    ],
    value: "Nâng điểm hài lòng cho xe dịch vụ mà tài xế không cần ngoái đầu nhìn lại sau.",
    backend: "So khớp đóng cửa tại máy · Bắt vật nhỏ hàng ghế sau",
    scene: {
      type: "overlay",
      insights: [
        { title: "Phát hiện 2 món đồ vừa sót trên ghế trái", detail: "Điện thoại và ví da nằm cạnh mép nệm — hãy bấm còi nhẹ gọi hành khách quay lại ngay." },
        { title: "Sàn ghế bên phải sạch hoàn toàn", detail: "Không thấy ba lô hay ô dù rơi dưới hộc chân phải." },
      ],
    },
  },
  "rental-exterior-360-diff": {
    title: "Quét ngoại thất 360 kiểm xước & lốp xe tự lái trong 30 giây",
    tagline: "Đối chiếu ảnh giao–nhận bằng camera 360 hoặc cổng quét để khoanh vết xước mới phát sinh và kiểm lốp trong nửa phút.",
    device: "Camera 360 quanh xe + cổng trạm giao nhận tự lái",
    problem: "Biên bản giấy lúc nhận xe ở bãi hầm thiếu sáng rất dễ bỏ sót vết quẹt cản trước, gây cãi vã khó xử khi khách trả xe.",
    withoutAi: "Khách và nhân viên đứng tranh cãi quanh tờ giấy vẽ sơ sài xem vết xước cản sau có từ tuần trước hay mới bị.",
    withAi: "Thuật toán căn khớp hình ảnh thân vỏ lúc giao và lúc trả, bỏ qua xước cũ đã ghi nhận và chỉ khoanh đỏ vết mới phát sinh trong 30 giây.",
    workflow: [
      { title: "Lưu bộ ảnh chuẩn lúc giao xe", detail: "Đóng dấu thời gian bộ ảnh 360 toàn bộ cản, vè, mâm và lốp khi xuất bãi." },
      { title: "Căn khớp thân vỏ lúc nhận lại", detail: "Tự xoay khớp góc quay từng tấm vè xe bất chấp thay đổi nắng hay bụi đường." },
      { title: "Tách riêng lỗi mới phát sinh", detail: "Giữ xanh các vết đã ghi chú từ trước; chỉ khoanh vết xước mới sâu quá lớp sơn bóng." },
      { title: "Chốt biên bản bàn giao tự động", detail: "Hiện thanh trượt đối chiếu Trước–Sau để ký nhận giao trả chỉ trong 30 giây." },
    ],
    outcomes: [
      "Triệt tiêu tranh cãi đền bù trầy xước khi giao nhận xe thuê tự lái",
      "Rút gọn quy trình nhận trả xe không cần nhân viên túc trực ngoài giờ",
    ],
    value: "Minh bạch tuyệt đối và quay vòng đội xe nhanh cho dịch vụ thuê xe tự lái.",
    backend: "Đăng ký khớp mặt phẳng đa góc + VLM đối chiếu trước/sau",
    scene: {
      type: "answer",
      question: "Thân vỏ và lốp xe lúc trả có phát sinh lỗi nào mới so với lúc giao sáng thứ Hai không?",
      answer: "Vết xước nhẹ góc cản sau-phải khớp nguyên hồ sơ lúc giao sáng thứ Hai (không tính phí). Phát hiện duy nhất một vết quẹt mới dài 11 cm ở mép cản trước-trái; thành lốp cả 4 bánh đều nguyên vẹn.",
    },
  },
  "crowd-curb-parking-map": {
    title: "Bản đồ tìm chỗ đậu xe trống ven đường thời gian thực",
    tagline: "Hàng nghìn xe gắn cam AI chạy qua phố tự nhận diện ô đậu hợp lệ còn trống để cập nhật trực tiếp lên bản đồ cộng đồng.",
    device: "Đội xe gắn camera hành trình + bản đồ chỗ đỗ đám mây",
    problem: "Tài xế chạy vòng quanh khu trung tâm tìm chỗ đỗ hợp pháp làm tốn khoảng 20% xăng di chuyển nội đô và gây ùn tắc dây chuyền.",
    withoutAi: "Chạy vòng vèo nhìn theo khe trống từ xa rồi tới nơi mới té ngửa là cửa ra vào hay vạch vàng cấm dừng.",
    withAi: "Xe đi ngang tự đo độ dài khe trống (>5,2 m), kiểm tra biển P hợp lệ và không vướng vạch cấm để đẩy ghim vị trí trống lên bản đồ — che kín mọi biển số và mặt người.",
    workflow: [
      { title: "Quét lề phải khi xe lưu thông", detail: "Camera xe đi qua đo các khoảng hở giữa hai xe đang đỗ ven lề." },
      { title: "Loại trừ chỗ cấm & cửa hầm", detail: "Lọc bỏ vạch vàng, trụ cứu hỏa, lối xe ra vào và khe quá ngắn dưới 5,2 m." },
      { title: "Chỉ đẩy ghim tọa độ ẩn danh", detail: "Xử lý tại chỗ không gửi ảnh phố lên mây — chỉ gửi tọa độ và độ tin cậy." },
      { title: "Dẫn đường tới ô trống mới nhất", detail: "Xe đang cần tìm chỗ đỗ xem ghim cập nhật dưới 90 giây để rẽ thẳng vào." },
    ],
    outcomes: [
      "Giảm mạnh thời gian chạy lòng vòng tìm bãi đỗ giữa phố trung tâm",
      "Xây bản đồ dữ liệu giao thông đô thị mà không cần chôn cảm biến dưới lòng đường",
    ],
    value: "Nguồn dữ liệu đô thị có giá trị thương mại lớn từ chính đội xe lưu thông hằng ngày.",
    backend: "Ước lượng khe đỗ tại xe · Nguồn dữ liệu bản đồ ẩn danh",
    scene: {
      type: "overlay",
      insights: [
        { title: "Đã đẩy ghim chỗ trống hợp lệ dài 5,8 m", detail: "Khu vực biển xanh cho phép đỗ ngày chẵn, không vướng lối ra vào — hiệu lực bản đồ 120 giây." },
        { title: "Đã tự loại khe hở vạch đỏ phía trên", detail: "Không đưa nhầm vùng cấm dừng vào bản đồ cộng đồng." },
      ],
    },
  },
  "roadtrip-vlog-highlight": {
    title: "Tự động dựng Vlog hành trình du lịch 1 phút cuối ngày",
    tagline: "Tự nhận ra cung đường đèo đẹp, khoảnh khắc hoàng hôn và tiếng cười vui trong cabin để cắt thành video highlight cuối ngày.",
    device: "Camera hành trình cảnh đẹp + đồng bộ âm thanh cabin",
    problem: "Chuyến đi phượt 4 ngày tạo ra hàng trăm GB video đường cao tốc thẳng tắp giống hệt nhau, khiến kỷ niệm đẹp nằm chết trong thẻ nhớ mãi mãi.",
    withoutAi: "Ngồi tua 18 tiếng clip lái xe chỉ để tìm vài khúc cua ngắm mây hay đoạn cả xe hát vang.",
    withAi: "Chấm điểm cảnh quan đèo núi, ánh sáng bình minh và cao trào tiếng cười trong xe để tự dựng bản highlight 60 giây gọn đẹp ngay lúc vừa nhận phòng.",
    workflow: [
      { title: "Chấm điểm cảnh quan & ánh sáng", detail: "Tự đánh dấu cầu vượt biển, khúc cua đèo mây và ánh sáng giờ vàng." },
      { title: "Ghép khoảnh khắc vui trong xe", detail: "Bắt các nhịp vỗ tay, tiếng cười và đoạn hát theo bài hát yêu thích trong cabin." },
      { title: "Cắt bỏ đoạn kẹt xe nhàm chán", detail: "Loại tự động các đoạn đường hầm tối hay dòng kẹt xe đứng bánh." },
      { title: "Hỏi lọc và xuất clip nhanh", detail: "Chỉ cần gõ tìm đoạn hoàng hôn trên đèo để xem trước và xuất video." },
    ],
    outcomes: [
      "Biến dữ liệu cam hành trình thành kỷ niệm du lịch chia sẻ được ngay trong ngày",
      "Tiết kiệm hàng giờ tự cắt dựng video nặng hàng trăm gigabyte",
    ],
    value: "Tính năng cộng đồng cực hút khách cho các dòng SUV du lịch và xe điện lifestyle.",
    backend: "Bộ chấm điểm thẩm mỹ cảnh đẹp + cao trào âm thanh tại máy",
    scene: {
      type: "answer",
      question: "Dựng giúp clip tóm tắt 60 giây từ chặng đường biển 4 tiếng hôm nay.",
      answer: "Đã ghép xong 7 đoạn ấn tượng nhất (tổng 58 giây): 07:12 đèo thông mờ sương (10s), 11:44 cua gắt ngắm vịnh biển (14s), 16:50 cả xe cùng hát (12s) và 17:38 hoàng hôn vách đá ven biển (22s).",
    },
  },
  "ubi-driving-behavior-score": {
    title: "Bảo hiểm theo hành vi lái thực tế (UBI · Giảm 20–40% phí)",
    tagline: "Chấm điểm an toàn hàng tháng có xét bối cảnh cắt làn để tài xế cẩn thận được giảm trực tiếp 20–40% phí bảo hiểm thân vỏ.",
    device: "Camera hành trình 2 chiều + báo cáo bảo hiểm hàng tháng",
    problem: "Thiết bị gắn cổng OBD thông thường chỉ biết đo gia tốc phanh gấp — phạt oan cả những tài xế hiền lành buộc phải phanh né một chiếc xe khác tạt đầu sai luật.",
    withoutAi: "Đo gia tốc thô chấm điểm bất công, khiến tài xế cẩn thận vẫn phải đóng phí ngang người chạy ẩu.",
    withAi: "Thị giác xác nhận bối cảnh: miễn trừ cú phanh gắt khi rõ ràng là né xe tạt đầu, đồng thời tính chuẩn thời gian giữ khoảng cách để mở mức giảm phí 20–40%.",
    workflow: [
      { title: "Đo khoảng đệm làn theo ngữ cảnh", detail: "Theo dõi khoảng cách an toàn tính bằng giây thay vì chỉ đếm số cú phanh." },
      { title: "Miễn trừ phanh né nguy hiểm khách quan", detail: "Không trừ điểm nếu camera ghi nhận rõ có xe bên cạnh bất ngờ tạt cắt mặt." },
      { title: "Ghi nhận tuân thủ đèn & vạch dừng", detail: "Tổng hợp số km đi êm, nhường đường bộ hành và không dùng điện thoại." },
      { title: "Giải trình điểm minh bạch cuối tháng", detail: "Tài xế bấm xem lý do điểm số kèm bằng chứng clip trước khi áp giảm phí." },
    ],
    outcomes: [
      "Loại bỏ nỗi lo bị trừ điểm bảo hiểm oan vì phanh tránh người đi ẩu",
      "Giúp tài xế cẩn thận tiết kiệm rõ 20–40% chi phí bảo hiểm thân vỏ hàng năm",
    ],
    value: "Mô hình định phí bảo hiểm công bằng dựa trên thị giác bối cảnh thật cho hãng bảo hiểm & đội xe.",
    backend: "Telematics thị giác · IMU kết hợp bộ xác minh miễn trừ tạt đầu",
    scene: {
      type: "answer",
      question: "Vì sao tháng này đạt mức giảm 34% phí bảo hiểm UBI?",
      answer: "Điểm an toàn tháng: 93/100 qua 1.420 km. Giữ khoảng cách >= 2,3 giây tới 97% thời gian trên cao tốc, 0 cảnh báo dùng điện thoại, và cú phanh -0,6g lúc 08:14 sáng thứ Ba được tự động miễn trừ do né xe tải chuyển làn ẩu.",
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
