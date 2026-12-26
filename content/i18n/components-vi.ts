import type { ComponentDoc } from "@/content/components"
import { SCENE_COMPONENTS_VI } from "@/content/i18n/components-3d-vi"
import { OVERLAY_COMPONENTS_VI } from "@/content/i18n/components-overlay-vi"
import { PANEL_COMPONENTS_VI } from "@/content/i18n/components-panel-vi"
import { DOMAIN_VI } from "@/content/i18n/site-vi"
import type { Lang } from "@/lib/i18n"

export type ComponentTranslation = {
  title: string
  summary: string
  whenToUse: string[]
  whenNotToUse: string[]
  props: Record<string, string>
  accessibility: string[]
  notes?: string[]
}

export const COMPONENTS_VI: Record<string, ComponentTranslation> = {
  "detection-overlay": {
    title: "Khung nhận diện (Detection Overlay)",
    summary:
      "Vẽ khung nhận diện SVG khớp từng pixel trên video hoặc ảnh tĩnh ở cả chế độ contain, cover và fill.",
    whenToUse: [
      "Hiển thị kết quả nhận diện YOLO, RT-DETR hoặc Supervision thời gian thực lên luồng video hoặc ảnh.",
      "Giữ khung bám chính xác khi container co giãn hoặc đổi object-fit contain/cover mà không bị lệch toạ độ.",
      "Cho phép người vận hành chọn đối tượng đang bám bằng chuột hoặc bàn phím.",
      "Cảnh đông vật thể: nhãn tự né nhau và né các phần tử có data-keep-out đặt cạnh lớp vẽ; nhãn cảnh báo được giữ chỗ trước.",
    ],
    whenNotToUse: [
      "Khi chỉ cần ảnh thu nhỏ tĩnh không cần tương tác hay đồng bộ luồng live.",
      "Khi vẽ biểu đồ thống kê hoặc heatmap nằm ngoài khung video.",
    ],
    props: {
      media: "Ref trỏ tới thẻ video hoặc img để neo toạ độ theo kích thước ảnh gốc.",
      detections: "Danh sách đối tượng chuẩn hoá [0–1] cần vẽ trên khung hình hiện tại.",
      fit: "Khớp với chế độ CSS object-fit đang dùng trên phần tử media.",
      frameStyle: "Vẽ khung chữ nhật đầy đủ hoặc 4 góc ngắm (corners).",
      strokeWidth: "Độ dày nét viền khung tính bằng pixel CSS.",
      showLabel: "Hiển thị tên lớp đối tượng trong nhãn.",
      showIcon: "Hiển thị icon vector nhận diện loại vật thể ngay trong nhãn.",
      showConfidence: "Hiển thị điểm tin cậy cạnh tên nhãn.",
      lowConfidence: "Các nhận diện thấp hơn ngưỡng này tự chuyển sang nét đứt cảnh báo.",
      selectedId: "ID của đối tượng đang được chọn.",
      onSelect: "Gọi khi đối tượng có id được chọn qua click, Enter hoặc Space.",
      labels: "Bảng ghi đè tên nhãn hiển thị theo key nhãn thô từ model.",
      className: "Class CSS bổ sung gắn vào thẻ SVG gốc.",
    },
    accessibility: [
      "Chỉ các đối tượng có id ổn định mới nhận focus bàn phím để focus không nhảy loạn khi khung hình biến động.",
      "Khung được chọn chuyển sang 4 góc ngắm và nền nhãn tương phản cao thay vì chỉ đổi màu.",
      "Không gắn CSS transition vào toạ độ để khung luôn bám sát chuyển động thực.",
    ],
  },
  "privacy-mask": {
    title: "Che danh tính (Privacy Mask)",
    summary:
      "Che mờ hoặc che đặc ở lớp UI lên khuôn mặt và biển số, tự giữ lớp che khi bộ nhận diện bị nhấp nháy khung.",
    whenToUse: [
      "Mặc định che mặt và biển số trong giao diện xem lại hoặc demo công khai.",
      "Tránh bị lộ mặt thoáng qua trong vài khung hình khi detector mất dấu tạm thời.",
    ],
    whenNotToUse: [
      "Không dùng làm lớp bảo mật dữ liệu gốc vì UI mask chạy ở trình duyệt sau khi video đã tải về.",
      "Không dùng cho nhận diện danh tính cá nhân hay watchlist theo dõi.",
    ],
    notes: [
      "Che ở UI KHÔNG phải bảo mật lưu trữ: video gốc chưa che vẫn đi tới trình duyệt. Hệ thống thực tế bắt buộc phải làm mờ/che ở server trước khi truyền.",
      "Privacy Mask chỉ che được những vùng model nhận diện thấy (cộng thời gian giữ holdMs). Nếu model bỏ sót hoàn toàn, vùng đó vẫn hiện.",
    ],
    props: {
      media: "Ref trỏ tới phần tử video hoặc ảnh gốc.",
      detections: "Danh sách nhận diện khung hiện tại; các nhãn khớp với `labels` sẽ bị che.",
      fit: "Khớp với chế độ CSS object-fit của media.",
      labels: "Danh sách nhãn cần che (mặc định khuôn mặt và biển số).",
      mode: "Khối đặc (khuyên dùng mặc định) hoặc làm mờ backdrop blur kèm fallback sang đặc.",
      padding: "Tỷ lệ nới rộng thêm mỗi cạnh quanh hộp nhận diện.",
      holdMs: "Số mili-giây giữ lớp che sau khi đối tượng tạm biến mất.",
      className: "Class CSS bổ sung cho vùng chứa lớp che.",
    },
    accessibility: [
      "Vùng chứa được gắn aria-hidden vì chỉ che nội dung thị giác chứ không tạo nút tương tác.",
      "Tự động chuyển sang khối đặc nếu trình duyệt không hỗ trợ CSS backdrop-filter.",
    ],
  },
  "class-filter": {
    title: "Bộ lọc nhãn (Class Filter)",
    summary:
      "Bật tắt từng loại đối tượng và kéo ngưỡng tin cậy theo danh sách loại trừ (deny-list) để nhãn mới xuất hiện vẫn tự hiển thị.",
    whenToUse: [
      "Cho phép người trực ẩn bớt nhãn nhiễu và tăng ngưỡng lọc tin cậy ngay trên luồng đang chạy.",
      "Phù hợp với model mở nhiều nhãn khi nhãn mới có thể xuất hiện giữa chừng.",
    ],
    whenNotToUse: [
      "Khi chỉ cho chọn duy nhất 1 nhóm cố định (nên dùng radio group).",
      "Khi lọc báo cáo thống kê hậu kỳ trong dashboard.",
    ],
    props: {
      classes: "Danh sách nhãn phát hiện được cùng số lượng, thường tính bằng `labelCounts()`.",
      value: "Trạng thái lọc hiện tại `{ hidden, minConfidence }`.",
      onChange: "Gọi mỗi khi người dùng bật/tắt nhãn hoặc kéo thanh ngưỡng tin cậy.",
      labels: "Tuỳ biến tiêu đề, nút Chọn tất cả, thông báo rỗng, tên thanh trượt và tên nhãn.",
      className: "Class CSS bổ sung gắn vào thẻ bọc ngoài.",
    },
    accessibility: [
      "Dùng native checkbox và input range chuẩn kèm nhãn liên kết và bước nhảy 0.05 bằng phím mũi tên.",
      "Hiện thông báo rõ khi ẩn hết nhãn cùng nút Chọn tất cả khôi phục nhanh.",
    ],
  },
  adapters: {
    title: "Bộ chuyển đổi (Adapters)",
    summary:
      "Hàm TypeScript thuần chuyển trực tiếp JSON của Ultralytics YOLO và Roboflow Supervision thành chuẩn toạ độ SightUI 0–1.",
    whenToUse: [
      "Đọc JSON `result.summary()` từ Ultralytics YOLO (hộp thẳng hoặc OBB xoay).",
      "Đọc dữ liệu từng frame `sv.JSONSink` từ Roboflow Supervision.",
    ],
    whenNotToUse: [
      "Chạy suy luận model trên trình duyệt (SightUI chỉ đọc JSON kết quả từ model).",
    ],
    props: {
      rows: "Mảng JSON thô xuất từ YOLO `result.summary()` hoặc Supervision `JSONSink`.",
      opts: "Kích thước ảnh gốc `{ width, height }` (hoặc `{ normalized: true }` với YOLO) cùng tuỳ chọn Supervision.",
    },
    accessibility: [
      "Báo lỗi `DetectionFormatError` kèm đúng đường dẫn trường và cách sửa nếu nhầm pixel với toạ độ chuẩn hoá 0–1.",
    ],
  },
  "vision-answer": {
    title: "Hỏi đáp thị giác (Vision Answer)",
    summary:
      "Đặt câu hỏi ngôn ngữ tự nhiên về video/ảnh camera, báo rõ mức độ chắc chắn và bấm nhảy thẳng tới khung hình bằng chứng.",
    whenToUse: [
      "Cho phép tìm kiếm sự kiện hoặc hỏi đáp trực tiếp trên đoạn video đã lưu hay cảnh hiện tại.",
      "Hiển thị các chip mốc thời gian để người dùng bấm là tua tới đúng khoảnh khắc bằng chứng.",
    ],
    whenNotToUse: [
      "Chatbot hỏi đáp tổng quát không gắn với hình ảnh camera hay bằng chứng.",
    ],
    props: {
      state: "Trạng thái xử lý câu hỏi hiện tại.",
      data: "Nội dung câu hỏi, câu trả lời, độ chắc chắn (`sure` | `unsure`) và danh sách bằng chứng.",
      onAsk: "Gọi với câu hỏi đã cắt khoảng trắng khi người dùng gửi.",
      onEvidence: "Gọi khi người dùng bấm vào một chip bằng chứng mốc thời gian.",
      onRetry: "Hàm thử lại tuỳ chọn hiển thị trên thanh báo lỗi.",
      suggestions: "Các gợi ý câu hỏi nhanh theo đúng ngành.",
      errorMessage: "Thông báo lỗi tuỳ chỉnh khi `state` là `error`.",
      labels: "Tuỳ biến placeholder, nhãn nút, huy hiệu độ chắc chắn và thông báo không có bằng chứng.",
      className: "Class CSS bổ sung cho thẻ bọc ngoài.",
    },
    accessibility: [
      "Thông báo trạng thái đang tìm bằng live region lịch sự và giữ nguyên nội dung ô nhập nếu xảy ra lỗi.",
      "Hiển thị câu trả lời thuần text node để phản hồi từ model không thể chèn HTML.",
    ],
  },
  "camera-tile": {
    title: "Ô camera (Camera Tile)",
    summary:
      "Khung hiển thị một luồng camera kèm tên, huy hiệu trạng thái ngữ nghĩa, đồng hồ chuẩn múi giờ IANA và nút kết nối lại.",
    whenToUse: [
      "Hiển thị camera đang phát trực tiếp, đang ghi hình, đang kết nối, trễ hoặc mất kết nối.",
      "Hiển thị giờ chính xác theo múi giờ từng điểm đặt camera.",
    ],
    whenNotToUse: [
      "Thẻ ảnh tĩnh không mang thông tin trạng thái luồng hay độ trễ.",
    ],
    props: {
      name: "Tên camera hiển thị ở góc trên bên trái.",
      status: "Trạng thái luồng hiện tại kèm chấm màu và chữ rõ nghĩa.",
      children: "Thẻ video, canvas hoặc lớp overlay đặt bên trong khung 16:9.",
      timestamp: "Dấu thời gian ISO 8601 định dạng theo `timeZone`.",
      timeZone: "Chuỗi múi giờ IANA ví dụ `Asia/Ho_Chi_Minh`.",
      latencyMs: "Độ trễ tính bằng mili-giây hiển thị khi trạng thái là `delayed`.",
      onRetry: "Hiển thị nút Thử lại đè lên nền mờ khi luồng mất kết nối.",
      labels: "Tuỳ biến chữ cho 5 trạng thái luồng và nút Thử lại.",
      className: "Class CSS bổ sung cho khung tile gốc.",
    },
    accessibility: [
      "Mỗi trạng thái luôn kết hợp chấm màu với nhãn chữ rõ ràng và số dạng tabular.",
      "Nút Thử lại đạt chuẩn vùng chạm tối thiểu 44px trên màn hình di động.",
    ],
  },
  "camera-grid": {
    title: "Lưới camera (Camera Grid)",
    summary:
      "Tường giám sát phân trang 1, 4 hoặc 9 camera với cơ chế cô lập lỗi từng ô và phóng to/thu nhỏ bằng bàn phím.",
    whenToUse: [
      "Theo dõi từ 4 đến hàng chục camera cùng lúc mà không làm quá tải trình duyệt.",
      "Cô lập lỗi giải mã video trong một ô để các luồng camera xung quanh vẫn chạy bình thường.",
    ],
    whenNotToUse: [
      "Hiển thị một camera đơn lẻ (nên dùng trực tiếp Camera Tile).",
    ],
    props: {
      cameras: "Danh sách các ô camera cần phân trang hiển thị trên lưới.",
      layout: "Số ô trên mỗi trang (1, 4 hoặc 9).",
      labels: "Tuỳ biến chữ cho ô trống, nút phân trang, phóng to/thu nhỏ và thông báo lỗi ô.",
      className: "Class CSS bổ sung cho container lưới.",
    },
    accessibility: [
      "Bấm Enter ở nút Mở rộng để phóng to 1 luồng; bấm Escape quay lại lưới và trả focus đúng nút đó.",
      "Mỗi ô được bọc trong ErrorBoundary riêng nên lỗi 1 luồng không làm trắng cả màn hình.",
    ],
  },
  "event-list": {
    title: "Dòng sự kiện (Event List)",
    summary:
      "Danh sách cảnh báo theo thời gian thực biết giữ nguyên vị trí cuộn khi người vận hành đang xem các sự kiện cũ.",
    whenToUse: [
      "Hiển thị luồng cảnh báo an toàn, té ngã, xâm nhập hoặc giao thông cạnh video trực tiếp.",
      "Tránh tình trạng danh sách tự nhảy lên đầu làm mất dấu dòng đang đọc khi có sự kiện mới.",
    ],
    whenNotToUse: [
      "Bảng thống kê nhiều cột hoặc bảng xuất dữ liệu Excel/CSV.",
    ],
    props: {
      events: "Mảng sự kiện tự động sắp xếp mới nhất lên đầu.",
      loading: "Hiển thị khung xương giữ chiều cao cố định khi đang tải.",
      cameraNames: "Bảng đổi `cameraId` sang tên camera dễ đọc.",
      typeLabels: "Bảng đổi mã `type` sang tên sự kiện dễ hiểu.",
      timeZone: "Múi giờ IANA dùng hiển thị thời gian sự kiện.",
      selectedId: "ID sự kiện đang chọn hiện tại.",
      onSelect: "Gọi khi bấm chuột hoặc nhấn Enter/Space vào một sự kiện.",
      emptyMessage: "Thông báo hiển thị khi chưa có sự kiện nào.",
      labels: "Tuỳ biến mức độ nghiêm trọng, pill báo có sự kiện mới và ảnh lỗi.",
      className: "Class CSS bổ sung cho container danh sách.",
    },
    accessibility: [
      "Hỗ trợ điều hướng listbox với phím mũi tên Lên/Xuống và Enter.",
      "Pill báo 'Có sự kiện mới' nổi gọn phía trên để không xô lệch vị trí cuộn đang xem.",
    ],
  },
  "capture-guide": {
    title: "Khung hướng dẫn chụp (Capture Guide)",
    summary:
      "Khung ngắm cho camera điện thoại kèm xử lý xin quyền camera, thanh tiến độ khớp góc và gợi ý căn chỉnh đã chống rung chữ.",
    whenToUse: [
      "Hướng dẫn người dùng cầm điện thoại căn đúng linh kiện, món ăn, lá cây hay vết xước xe.",
      "Xử lý gọn các trạng thái đang xin quyền, bị từ chối quyền hoặc thiết bị không có camera.",
    ],
    whenNotToUse: [
      "Camera CCTV gắn cố định nơi người dùng không tự cầm máy điều chỉnh góc.",
    ],
    props: {
      state: "Giai đoạn quyền camera hoặc trạng thái căn khung hiện tại.",
      hint: "Gợi ý điều chỉnh trực tiếp khi đang ở trạng thái `aligning`.",
      shape: "Hình dáng khung ngắm (chữ nhật, vuông hoặc tròn).",
      progress: "Mức độ sẵn sàng để chụp từ 0 đến 1.",
      onRetry: "Hàm thử lại hiển thị khi quyền camera bị từ chối.",
      labels: "Tuỳ biến toàn bộ câu nhắc quyền, sẵn sàng, thử lại và gợi ý căn góc.",
      children: "Luồng `<video>` xem trước camera đặt dưới lớp khung ngắm.",
      className: "Class CSS bổ sung cho container.",
    },
    accessibility: [
      "Chống đọc dồn (debounce) các gợi ý căn góc liên tục để trình đọc màn hình không bị đọc ngắt quãng.",
      "Trạng thái sẵn sàng luôn đi kèm cả màu sắc và chữ xác nhận rõ ràng.",
    ],
  },
  "machine-status": {
    title: "Trạng thái máy tự hành (Machine Status)",
    summary:
      "Thẻ điều phối hiển thị robot, drone hoặc xe tự hành đang làm gì, bước tiếp theo, yêu cầu xin duyệt và nút dừng khẩn.",
    whenToUse: [
      "Cho người điều phối biết robot giao hàng hay drone kiểm tra sắp làm gì tiếp theo.",
      "Chặn các tình huống mơ hồ sau nút Duyệt / Từ chối có thời hạn hết hiệu lực.",
    ],
    whenNotToUse: [
      "Giao diện nhắm bắn hoặc điều khiển vũ khí cho robot chiến đấu.",
      "Thay thế nút dừng khẩn vật lý E-stop đạt chuẩn an toàn công nghiệp.",
    ],
    notes: [
      "Không phải thiết bị an toàn phần cứng: nút Dừng trên UI gửi lệnh phần mềm và KHÔNG thay thế nút ngắt khẩn E-stop vật lý hay hệ thống an toàn công nghiệp.",
    ],
    props: {
      name: "Tên định danh của máy hoặc robot.",
      mode: "Trạng thái tự chủ hiện tại của thiết bị.",
      doing: "Mô tả ngắn gọn robot đang làm gì ngay lúc này.",
      next: "Hành động dự kiến tiếp theo.",
      reason: "Lý do hiển thị khi máy ở trạng thái dừng.",
      request: "Yêu cầu xin duyệt đang chờ `{ id, title, detail, expiresAt }`.",
      onApprove: "Gọi kèm `request.id` khi người điều phối bấm Duyệt.",
      onDeny: "Gọi kèm `request.id` khi người điều phối bấm Từ chối.",
      onStop: "Kích hoạt lệnh dừng ngay lập tức không qua hộp thoại phụ.",
      lastSeen: "Thời điểm nhận tín hiệu cuối khi mất kết nối.",
      battery: "Phần trăm pin hiển thị dạng số tabular.",
      latencyMs: "Độ trễ đường truyền điều khiển tính bằng ms.",
      labels: "Tuỳ biến tên chế độ, nút thao tác và cảnh báo khi mất kết nối.",
      className: "Class CSS bổ sung cho thẻ bọc ngoài.",
    },
    accessibility: [
      "Yêu cầu quá hạn sẽ khoá nút Duyệt/Từ chối và gắn nhãn Hết hạn rõ ràng.",
      "Khi mất kết nối, nút Duyệt bị vô hiệu trong khi nút Dừng vẫn bấm được kèm cảnh báo có thể không tới máy.",
    ],
  },
  "glance-cue": {
    title: "Tín hiệu nhìn nhanh (Glance Cue)",
    summary:
      "Thẻ HUD tối giản cỡ chữ lớn (>=32px, tối đa 5 từ), xếp theo độ ưu tiên và tự biến mất cho màn hình xe hoặc kính thông minh.",
    whenToUse: [
      "Đưa một cảnh báo hướng quan trọng (điểm mù, dịch biển báo, nhắc bước tay không) khi mắt đang bận.",
      "Làm nguyên mẫu giao diện WebView/HUD cho ô tô hoặc kính thông minh.",
    ],
    whenNotToUse: [
      "Danh sách dài, biểu mẫu hay nhật ký nhiều dòng (hãy dùng Event List).",
      "Thay thế hệ thống cảnh báo va chạm ADAS đạt chuẩn an toàn xe hơi.",
    ],
    notes: [
      "Không phải thiết bị an toàn: Glance Cue là thành phần giao diện web/WebView và KHÔNG thay thế hệ thống ADAS phần cứng trên xe.",
      "Thiết kế cho trình duyệt web và WebView; SDK gốc cho CarPlay, Android Auto hay kính chuyên dụng nằm ngoài phạm vi bản v1.",
    ],
    props: {
      cues: "Danh sách tín hiệu ứng viên; chỉ tín hiệu có độ ưu tiên cao nhất chưa đóng mới hiển thị.",
      infoMs: "Thời gian tự ẩn với mức `info` (mặc định 4000 ms).",
      cautionMs: "Thời gian tự ẩn với mức `caution` (mặc định 6000 ms).",
      labels: "Tuỳ biến nhãn chỉ hướng và mức độ cho trình đọc màn hình.",
      className: "Class CSS bổ sung cho thẻ HUD.",
    },
    accessibility: [
      "Dùng `role='alert'` cho nguy hiểm khẩn cấp và `role='status'` cho thông tin/cảnh báo nhẹ.",
      "Luôn kết hợp mũi tên chỉ hướng với chữ đọc màn hình và cảnh báo khi chuỗi vượt quá 5 từ.",
    ],
  },
  ...SCENE_COMPONENTS_VI,
  ...OVERLAY_COMPONENTS_VI,
  ...PANEL_COMPONENTS_VI,
}

export function localizeComponent(doc: ComponentDoc, lang: Lang): ComponentDoc {
  if (lang === "en") return doc
  const tr = COMPONENTS_VI[doc.slug]
  if (!tr) return doc
  return {
    ...doc,
    title: tr.title,
    usage: doc.slug === "person-card" ? doc.usage.replace("Anthony Huynh", "Huỳnh Hoàng Ẩn") : doc.usage,
    summary: tr.summary,
    domains: doc.domains.map((d) => DOMAIN_VI[d] ?? d),
    whenToUse: tr.whenToUse,
    whenNotToUse: tr.whenNotToUse,
    props: doc.props.map((p) => ({
      ...p,
      description: tr.props[p.name] ?? p.description,
    })),
    accessibility: tr.accessibility,
    notes: tr.notes ?? doc.notes,
  }
}
