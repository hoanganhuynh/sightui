# SightUI: bản thiết kế

Ngày 24/12/2026. Trạng thái: **đã duyệt toàn bộ định hướng & mở rộng 5 loại camera (mục 2)**, cập nhật định vị kho UI Camera AI đa lĩnh vực theo hướng xử lý real-time (không làm dashboard/báo cáo). Bắt đầu dựng giai đoạn 1.

Cập nhật 25/12/2026: chỉnh các mục 2, 7 và 8 theo chỉ đạo mới của anh trong `SIGHTUI_PROJECT_MEMORY.md`. Hai tài liệu còn chỗ nào lệch nhau thì theo hồ sơ đó.

Ký hiệu: **[Anh]** là điều anh đã nói hoặc đã đồng ý. **[Đề xuất]** là phần em tự quyết, anh sửa được.

## 1. Mục đích

- **[Anh]** Làm để bán. Khi bất kỳ ai có idea AI dùng camera (đa phần phân tích **real-time**), họ tìm đến SightUI vì có sẵn kho UI chuyên cho Camera AI đủ các lĩnh vực để mua về xài ngay; phần báo cáo phân tích/dashboard đã có bên khác lo.
- **[Anh]** Ngách & ranh giới: **Chỉ làm lớp giao diện tương tác real-time quanh camera và đầu ra AI nhìn thấy.** Mọi phần báo cáo, biểu đồ phân tích, dashboard KPI hậu kỳ đã có bên khác lo — SightUI cố ý không làm.
- **[Anh]** Phong cách web học theo 10 trang tham khảo (`horizonx.so`, `affectui.com`, `libraries.dev`, `bencho.dev`, `boardui.com`, `beui.dev`, `transitions.dev`, `uiarc.dev`, `kobra.systems`, `evilcharts.com`), sạch sẽ, tĩnh lặng.
- **[Đề xuất]** Một câu định vị: *UI components for apps that see.* Kho block và component React cho mọi ứng dụng AI phân tích camera real-time — từ điện thoại, giám sát CCTV, robot/drone đến ô tô và mắt kính.

**Người mua:** founder/startup làm sản phẩm AI dùng camera, đội dev nhỏ và công ty tích hợp đã có model nhận diện (hoặc VLM), cần giao diện tương tác/vận hành camera real-time hoàn chỉnh trong thời gian ngắn để gắn vào sản phẩm.

**Phạm vi nghiệp vụ:** nhìn camera trực tiếp → căn góc/chất lượng hình → nhận diện/hỏi đáp AI tức thì → xác nhận đúng/sai hoặc can thiệp → xuất bằng chứng/dữ liệu. Dừng tại đây; phần dashboard/biểu đồ tổng hợp để người mua tự ghép bằng thư viện chuyên biểu đồ.

## 2. Phạm vi

### Bản đồ ứng dụng

**[Anh]** Đi từ ứng dụng tương lai của camera CCTV, điện thoại, robot, ô tô và mắt kính (đã duyệt mở rộng đủ các lĩnh vực), rồi mới ra bộ UI đáp ứng. Danh sách ứng dụng dưới đây dùng làm bản đồ sản phẩm ban đầu.

| Camera | Ứng dụng sẽ có | Người dùng cần thấy gì |
|---|---|---|
| CCTV, giao thông | Cảnh báo xâm nhập, phát hiện té ngã, vi phạm giao thông, đếm người, hỏi lại video bằng câu chữ | Cái gì đang xảy ra, ở đâu, có đúng không |
| Điện thoại | Quét đồ vật, đo kích thước, nhận biết cây và món ăn, hướng dẫn sửa đồ, mô tả cảnh cho người khiếm thị | Căn máy thế nào, đây là gì, AI chắc đến đâu |
| Robot, drone | Giao hàng, kho bãi, kiểm tra công trình, cứu hộ, robot thi đấu | Máy sắp làm gì, vì sao dừng, can thiệp thế nào |
| Ô tô | Cảnh báo điểm mù, đỗ xe, xe tự lái, nhắc tài xế mệt | Một điều quan trọng nhất, hiểu trong một cái liếc |
| Mắt kính | Dịch biển báo, chỉ đường, hướng dẫn rảnh tay | Một câu ngắn, đúng lúc, rồi tự biến mất |

### 20 ứng dụng cụ thể

**[Đề xuất]** Mỗi demo trên web phải lấy từ một ứng dụng cụ thể, không dùng ví dụ trừu tượng. Bảng này là danh sách khởi đầu; danh mục hiện hành gồm 64 tình huống nằm ở mục 5 của `SIGHTUI_PROJECT_MEMORY.md`. Dấu ★ là năm ứng dụng em chọn làm demo chính.

| # | Ứng dụng | AI làm gì | Component chính |
|---|---|---|---|
| | **CCTV, giao thông** | | |
| 1 ★ | Hỏi lại video: "Xe tải trắng rời bãi lúc nào?" | Tìm trong nhiều giờ quay, trả lời kèm khung hình | `vision-answer` |
| 2 | Phạt nguội vượt đèn đỏ, sai làn | Đọc biển số, ghép bằng chứng, người duyệt | `event-list`, `privacy-mask` |
| 3 | Phát hiện té ngã ở viện dưỡng lão | Nhận tư thế, báo người trực | `event-list`, `camera-tile` |
| 4 | An toàn công trường | Thấy người không mũ bảo hộ, vào vùng cấm | `detection-overlay` |
| 5 | Cửa hàng: hàng chờ dài, kệ trống | Đếm và nhắc nhân viên | `camera-grid`, `class-filter` |
| | **Điện thoại** | | |
| 6 ★ | Hướng dẫn sửa đồ | Nhìn bộ phận hỏng, chỉ từng bước | `capture-guide`, `vision-answer` |
| 7 | Món ăn: tên món, lượng calo | Nhận món, ước lượng phần | `capture-guide` |
| 8 | Bệnh cây trồng cho nông dân | Nhìn lá, đoán bệnh, nói mức chắc chắn | `capture-guide`, `vision-answer` |
| 9 | Mắt thay cho người khiếm thị | Đọc nhãn, mô tả cảnh bằng lời | `capture-guide` |
| 10 | Chụp hiện trường bảo hiểm | Nhắc đủ góc chụp, nhận hư hỏng | `capture-guide`, `privacy-mask` |
| | **Robot, drone** | | |
| 11 ★ | Robot giao hàng, kho bãi | Tránh người, xin phép khi gặp tình huống lạ | `machine-status` |
| 12 | Drone kiểm tra cầu, điện mặt trời | Tìm vết nứt, tấm hỏng | `machine-status`, `detection-overlay` |
| 13 | Robot cứu hộ | Tìm người trong khói, báo vị trí | `machine-status` |
| 14 | Robot thi đấu | Theo dõi đối thủ, báo tình trạng máy | `machine-status` |
| | **Ô tô** | | |
| 15 ★ | Cảnh báo người đi bộ, điểm mù | Chỉ báo một nguy cơ lớn nhất | `glance-cue` |
| 16 | Nhắc tài xế buồn ngủ, mất tập trung | Nhìn mắt, tư thế | `glance-cue` |
| 17 | Xe tự lái giải thích hành động | Nói vì sao xe chậm lại | `machine-status` |
| | **Mắt kính** | | |
| 18 ★ | Dịch biển báo, thực đơn | Hiện bản dịch đúng chỗ đang nhìn | `glance-cue` |
| 19 | Hướng dẫn thợ rảnh tay | Kiểm tra từng bước đã làm đúng chưa | `glance-cue`, `vision-answer` |
| 20 | Nhắc đồ để quên | Nhớ chỗ đã đặt chìa khoá | `vision-answer` |

Điểm chung rút ra: AI camera đang chuyển từ **"khoanh khung vật thể"** sang **"trả lời câu hỏi và xin phép hành động"**. Vì vậy `vision-answer` và `machine-status` là phần khác biệt nhất, còn khung nhận diện chỉ là nền.

### Bốn kiểu nhìn

Năm loại camera gom thành bốn kiểu, theo mức chú ý của người dùng. Bộ UI chia theo kiểu nhìn, không chia theo thiết bị.

| Kiểu | Thiết bị | Người dùng | Component riêng |
|---|---|---|---|
| **Trực** (Watch) | CCTV, giao thông | Nhìn nhiều hình, nhiều giờ | `camera-tile`, `camera-grid`, `event-list` |
| **Ngắm** (Aim) | Điện thoại | Cầm máy, vài giây | `capture-guide` |
| **Giám sát máy** (Supervise) | Robot, drone, xe tự lái | Máy tự làm, người can thiệp khi cần | `machine-status` |
| **Liếc** (Glance) | Ô tô, mắt kính | Mắt đang bận việc khác | `glance-cue` |

Dùng chung cho cả bốn: `detection-overlay`, `class-filter`, `privacy-mask`, `adapters`, `vision-answer`.

**Bản miễn phí làm đủ bốn kiểu, mỗi kiểu ít nhất một component. Pro vẫn làm kiểu Trực trước** vì người mua là doanh nghiệp. Kiểu nào được cài nhiều nhất sẽ quyết định gói Pro kế tiếp.

**Giới hạn cần nói rõ:** SightUI là React cho web. Ô tô và mắt kính thường chạy app riêng của hãng, nên ở bản đầu component Liếc dùng cho web, webview và bản mẫu.

**Không làm (ranh giới sản phẩm & phạm vi bản đầu):**
- Báo cáo phân tích, biểu đồ thống kê tổng hợp, dashboard KPI, bảng quản trị dữ liệu hậu kỳ (đã có các thư viện như Recharts, Tremor, EvilCharts, shadcn charts lo).
- Bản iOS, Android, Android Auto, CarPlay hay hệ điều hành kính.
- Model AI, máy chủ video, giải mã RTSP, lưu trữ.
- Thuê bao hằng tháng (bản đầu bán một lần).
- MCP riêng. Thử dùng MCP có sẵn của shadcn với registry của mình trước.

**Điều phải tránh (có là hỏng, dù chạy đúng):**
- Nhận dạng danh tính người lạ, khách hàng hay người đi đường; danh sách theo dõi người. Áp dụng cả cho mắt kính. **[Anh]** Ngoại lệ: được hiển thị kết quả xác minh **nhân viên trong ca làm việc** (chân dung, tên, mã nhân viên, ca trực, vị trí) ở công trường, kho và quầy bán lẻ. SightUI chỉ hiển thị kết quả do hệ thống bên mua trả về, không tự nhận dạng.
- Giao diện ngắm bắn, chọn mục tiêu hay điều khiển vũ khí cho robot chiến đấu. Robot thi đấu, cứu hộ, kiểm tra thì được.
- Quảng cáo component như thiết bị an toàn. Nút dừng của `machine-status` và cảnh báo của `glance-cue` không thay được nút dừng khẩn cấp hay hệ thống an toàn đã chứng nhận.
- Phong cách HUD quân sự hay phim viễn tưởng nặng nề: xanh neon, chữ nhấp nháy, viền phát sáng trang trí. **[Anh]** Hiệu ứng quét bề mặt và lưới 3D thì được, theo chuẩn ở mục 7. Viền đỏ nháy chỉ dùng cho cảnh báo khẩn cấp thật, ví dụ khói hoặc quá nhiệt ở hầm sạc.
- Logo khách hàng, lời khen hay số người dùng không có thật.
- Demo dùng cảnh quay người thật nhận ra được mặt hoặc biển số thật.

## 3. Các cách đã cân nhắc

| Cách | Được | Mất | |
|---|---|---|---|
| **A. Chỉ màn hình trực: an ninh + giao thông** | Hai mảng dùng chung gần hết component; người mua doanh nghiệp rõ | Hẹp; bỏ lỡ người có idea Camera AI ở điện thoại, robot, xe, kính | Loại làm bản chính; chỉ là **một phần** của kho Pro |
| B. Mỗi loại camera một bộ tách rời hoàn toàn (5 bộ) | Nghe đầy đủ | Trùng lặp nhiều, rất lâu ra mắt | Loại |
| **C. Một lõi chung + bốn kiểu nhìn + kho kit theo lĩnh vực** | Đón được mọi idea Camera AI đa lĩnh vực; Free cho lõi 4 kiểu nhìn, Pro bán các workflow sâu và bộ màn hình lắp sẵn theo ngành | Cần tổ chức catalog rõ theo cả kiểu nhìn lẫn lĩnh vực | **Chọn** |

## 4. Tên

**SightUI**, tên miền chính `sightui.dev`.

Kiểm tra ngày 24/12/2026: `sightui.dev`, `sightui.com`, tên npm `sightui` và tài khoản GitHub `sightui` đều còn trống. `sightui.dev` giá $9.99 năm đầu, gia hạn $13. Chưa tra cứu nhãn hiệu.

Không chọn `cameraui.dev` dù còn trống: đã có dự án camera.ui cùng ngành (phần mềm quản lý camera RTSP), tài khoản GitHub `cameraui` và `cameraui.com` đều có chủ.

## 5. Miễn phí và Pro

Nguyên tắc: **hiển thị thì miễn phí, vận hành thì trả tiền.**

### Miễn phí (MIT)

| Component | Việc nó làm | Trạng thái bắt buộc có |
|---|---|---|
| `detection-overlay` | Vẽ khung, nhãn, độ tin cậy lên ảnh hoặc video (bản đầu vẽ `box`; schema đã chuẩn bị cho vùng và khớp xương ở pha sau) | không có gì, nhiều khung chồng nhau, độ tin cậy thấp, đang chọn |
| `camera-tile` | Một ô camera có tên, giờ, trạng thái | đang tải, trực tiếp, đang ghi, trễ, mất kết nối |
| `camera-grid` | Lưới 1, 4, 9 camera; bấm để phóng to | ít camera hơn số ô, một ô lỗi |
| `event-list` | Danh sách và thẻ sự kiện | trống, đang tải, sự kiện mới đến |
| `class-filter` | Lọc theo loại đối tượng, ngưỡng tin cậy | không chọn gì, nhiều loại |
| `privacy-mask` | Che mặt, biển số trên giao diện | mờ, che đặc |
| `adapters` | Đổi JSON xuất từ Ultralytics YOLO và từ Supervision sang định dạng chung (tra đúng tên trường trong tài liệu khi làm) | dữ liệu sai định dạng phải báo lỗi rõ |
| `vision-answer` | Hỏi AI về cảnh quay; câu trả lời dẫn về đúng khung hình làm bằng chứng | chưa hỏi, đang xem, có câu trả lời, không chắc, lỗi |
| `capture-guide` | Hướng dẫn căn máy: lại gần, giữ yên, thiếu sáng | xin quyền, bị từ chối, không có camera, đang căn, đạt |
| `machine-status` | Máy đang làm gì, sắp làm gì; xin phép; nút dừng | tự động, chờ duyệt, điều khiển tay, đã dừng, mất kết nối |
| `glance-cue` | Một tín hiệu ngắn có hướng, tự tắt | thông tin, chú ý, khẩn cấp |

### Pro (Workflow chuyên sâu + Kho Kit theo lĩnh vực)

Mục tiêu của Pro là **mua về xài ngay** cho từng lĩnh vực dùng Camera AI (không gồm dashboard báo cáo).

**1. Workflow chuyên sâu (mở rộng từ lõi 4 kiểu nhìn):**

| Component | Kiểu nhìn | Việc nó làm |
|---|---|---|
| `zone-editor` | Trực | Vẽ vùng, vạch đếm, hướng đi; sửa được bằng bàn phím |
| `video-wall` | Trực | Tường video kéo thả, lưu bố cục |
| `event-timeline` | Trực | Dòng thời gian nhiều camera, kéo để tua đồng bộ |
| `alert-queue` | Trực | Hàng đợi cảnh báo: đúng, sai, chuyển cấp; có phím tắt và hoàn tác |
| `evidence-viewer` | Trực | Hồ sơ vi phạm/sự cố: ảnh toàn cảnh, ảnh cắt, thời điểm, xuất file |
| `audit-log` | Trực | Nhật ký ai xem, ai bỏ che, lúc nào |
| `multi-angle-capture` | Ngắm | Chụp đủ góc theo checklist (kiểm tra mờ, thiếu sáng, góc thừa/thiếu) |
| `vision-coach-flow` | Ngắm | Hướng dẫn từng bước trực tiếp qua camera kèm vùng chỉ dẫn và xác nhận bước |
| `scan-result-card` | Ngắm | Thẻ kết quả nhận diện/đo lường tức thì kèm độ chắc chắn và trích dẫn khung |
| `teleop-console` | Giám sát máy | Khung điều khiển từ xa + luồng video + xin phép + dừng |

**2. Bộ màn hình lắp sẵn theo lĩnh vực (Vertical Kits):**
- **An ninh & Giám sát khu vực:** Trực đa luồng, khoanh vùng xâm nhập, hàng đợi cảnh báo, xuất bằng chứng.
- **Giao thông & Bãi xe:** Duyệt vi phạm, che biển số/mặt tự động, ghép khung bằng chứng.
- **Bán lẻ & Kho vận:** Theo dõi quầy/hàng chờ/kệ trống, giám sát robot kho.
- **Công trường & Nhà máy QC:** Giám sát đồ bảo hộ (PPE), vùng cấm, đánh dấu lỗi sản phẩm.
- **Điện thoại Scan & AI Coach:** Hướng dẫn sửa đồ, quét món ăn/cây trồng, chụp hiện trường bảo hiểm, hỗ trợ thị lực.
- **Robot, Drone, Xe & Kính thông minh:** Kiểm tra công trình bằng drone, cứu hộ, HUD cảnh báo điểm mù, dịch/hướng dẫn rảnh tay trên kính.

Pro kèm file Figma và skill/rules cho agent. Đợt Pro đầu ưu tiên làm xong trước nhóm workflow khó tự dựng (`alert-queue`, `evidence-viewer`, `zone-editor`) và bộ kit cho những lĩnh vực có người dùng bản miễn phí cài nhiều nhất.

### Giá

- Pro: $199 trả một lần, giá mở bán $149, cập nhật trọn đời.
- Đội tối đa 10 người: $699 trả một lần.
- Giá riêng cho Việt Nam: giảm 40%.

Mốc so sánh ngày 24/12/2026: AffectUI $299 (đội 10 người $699), Kobra $199, UIArc $249 (đội 10 người $799).

## 6. Định dạng dữ liệu chung

Mọi component đọc cùng một định dạng, không phụ thuộc hãng camera hay model.

```ts
type Point = [x: number, y: number] // 0–1, theo khung hình gốc

type Keypoint = {
  name?: string
  x: number                        // 0–1, theo khung hình gốc
  y: number                        // 0–1, theo khung hình gốc
  confidence?: number              // 0–1
}

type Detection = {
  id?: string                      // mã theo dõi giữa các khung hình
  label: string                    // "car", "person", "plate"
  confidence: number               // 0–1
  box: [x: number, y: number, w: number, h: number] // 0–1, theo khung hình gốc
  polygon?: Point[]                // mở rộng pha sau: vùng/segmentation
  keypoints?: Keypoint[]           // mở rộng pha sau: tư thế/khớp xương
  attributes?: Record<string, string | number> // "plate", "speed", "color", "text"
}

type DetectionFrame = { time: number; detections: Detection[] } // giây

type CameraEvent = {
  id: string
  cameraId: string
  type: string                     // "intrusion", "red-light"
  severity: "info" | "warning" | "critical"
  status: "new" | "confirmed" | "rejected" | "escalated"
  startedAt: string                // ISO 8601, có múi giờ
  endedAt?: string
  snapshotUrl?: string
  detections: Detection[]
}

type Evidence = { time: number; cameraId?: string; box?: Detection["box"]; imageUrl?: string }

type VisionAnswerData = {
  question: string
  answer: string
  certainty: "sure" | "unsure"     // "unsure" phải hiện rõ, không giấu
  evidence: Evidence[]
}
```

- Toạ độ từ 0 đến 1 để đổi kích thước video không lệch khung.
- `detection-overlay` phải tính phần viền đen khi video dùng `object-fit: contain` và phần bị cắt khi dùng `cover`.
- Người dùng tự đưa thẻ `<video>` vào (HLS, WebRTC hay file). SightUI không mở kết nối camera.
- Video ghi sẵn: khớp khung theo `time`. Trực tiếp: hiện khung mới nhất, ẩn khi dữ liệu cũ quá ngưỡng. Ngưỡng là một prop, mặc định 500 ms, vì độ trễ mỗi hệ thống mỗi khác.
- Vẽ bằng SVG. Mục tiêu: 50 khung mỗi hình vẫn mượt trên laptop phổ thông. Nếu đo không đạt thì mới chuyển sang canvas.

## 7. Phong cách web

### Đo được từ 10 trang (khung nhìn rộng 1024px)

| | Số liệu |
|---|---|
| Nền | 8/10 trang nền tối; 3 trang gần như cùng một màu `#121212` |
| Font nội dung | 9/10 dùng Inter |
| Tiêu đề lớn | 42–72px (trừ EvilCharts dùng logo), đa số đậm 400–500, chữ khít lại |
| Nút | 8/10 bo tròn hết cỡ, phần lớn cao 30–44px, chữ 12–15px |
| Thẻ | bo góc đa số 14–30px |

### Áp dụng cho SightUI

| | Tối (mặc định) | Sáng |
|---|---|---|
| Nền | `#121212` | `#FFFFFF` |
| Thẻ | `#1A1A1A` | `#F7F7F7` |
| Chữ chính | `#EDEDED` | `#171717` |
| Chữ phụ | `#A1A1A1` | `#666666` |
| Nguy cấp | `#F87171` | `#DC2626` |
| Cảnh báo | `#FBBF24` | `#B45309` |
| Bình thường | `#4ADE80` | `#15803D` |
| Đang chọn | `#60A5FA` | `#2563EB` |

Mọi cặp chữ và nền ở trên đều đạt tương phản từ 4.5:1 (đã tính).

- **Chữ:** **[Anh]** `Google Sans` và `Google Sans Code`, đủ dấu tiếng Việt. Tiêu đề 52px, đậm 500, dòng 56px, khít -0.03em; trên điện thoại 36px. Nội dung và mô tả 13–15px, nhãn chức năng tối thiểu 11px. Số thay đổi liên tục dùng `tabular-nums`.
- **Hình khối:** nút bo tròn cao 36px (vùng chạm 44px trên điện thoại). Thẻ bo 20px. Ô video bo 12px.
- **Màu chỉ để báo nghĩa.** Giao diện là xám; màu đến từ video và trạng thái. Luôn kèm chữ hoặc biểu tượng, không chỉ dựa vào màu.
- **Kiểu Liếc:** chữ từ 32px, tối đa 5 từ, mỗi lúc một tín hiệu. Mốc tham khảo: hướng dẫn tự nguyện của Mỹ giới hạn mỗi lần rời mắt khỏi đường 2 giây (https://www.transportation.gov/briefing-room/us-dot-releases-guidelines-minimize-vehicle-distractions).
- **Bố cục:** **[Anh]** đường phân tầng trải hết màn hình, nội dung nằm trong khung 1312px (`.sight-container`) hoặc 1440px (`.sight-container-wide`). Không lồng nhiều hộp có viền, ưu tiên đường kẻ chia ngăn; không để thanh cuộn thừa.
- **Chuyển động:** vào 200ms, ra 140ms. Trong `registry/sightui/*`, khung nhận diện bám theo vật thì không thêm hiệu ứng, vì chậm hơn video sẽ trông như nhận diện sai; cũng không import `motion` hay `ola`. Trang showcase được dùng `ola` để nội suy mượt giữa các mẫu 12 FPS. Tôn trọng `prefers-reduced-motion`.
- **Nhãn trên video** luôn có nền đặc để đọc được trên mọi cảnh.

### Đồ họa hậu thuật toán

**[Anh]** Áp dụng cho các tình huống trên trang showcase:

- **Không chỉ khoanh khung vuông.** Mỗi bài toán có đồ họa đúng chuyên môn: khung xương và góc khớp cho vận động, quét bề mặt cho da và vết móp, đường nứt vẽ đúng hình dáng, bản đồ kho nhìn từ trên cho robot.
- **Quét 3D hiện đại và thân thiện:** góc bo tròn trắng sạch, lưới tam giác mảnh bán trong suốt, dải quét mượt, vòng lấy nét dịu, ngôn ngữ tự nhiên.
- **Ba phase cho mọi tình huống:** quét và thu nhận → nhận diện và đo đạc → kết luận và hành động. Chạy theo tiến trình video, bấm chuyển được.
- **Hai chế độ đầu ra:** cho người dùng thì lời đời thường kèm biểu tượng, không hiện tọa độ máy; cho AI Agent thì JSON chuẩn hóa `[0..1]`, lệnh gọi công cụ và mã TSX.

### Điểm nhận ra SightUI

Bốn góc khung ngắm mảnh. Chỉ dùng ở ba chỗ: logo, thẻ component khi rê chuột, và vật thể đang chọn. Đồ họa của từng tình huống theo phần trên; phần còn lại của trang giữ yên tĩnh. Hero là video có nhận diện chạy thật, không dùng hiệu ứng trừu tượng.

## 8. Các trang

| Trang | Nội dung |
|---|---|
| `/` | Trang chủ |
| `/components` | Tất cả component, lọc Miễn phí / Pro |
| `/components/[tên]` | Demo sống, bảng chỉnh, code, props, khi nào dùng / không dùng |
| `/use-cases` và `/use-cases/[tên]` | 64 tình huống Camera AI. Bấm thẻ mở ngăn bên phải rộng 50% màn hình; tình huống điện thoại nằm trong khung iPhone 375×812; dưới mỗi khung camera có thanh 4 chỉ số |
| `/screens` | 3 màn hình Pro |
| `/docs` | Cài đặt, định dạng dữ liệu, nối YOLO, quyền riêng tư |
| `/pricing` | Miễn phí, Pro, Đội, câu hỏi thường gặp |
| `/llms.txt` và `/components/[tên].md` | Bản cho agent |

### Trang chủ

```
┌────────────────────────────────────────────────────────────────┐
│ ⌜⌟ SightUI   Components  Screens  Docs  Pricing      [Get Pro] │
├────────────────────────────────────────────────────────────────┤
│              UI components for apps that see                   │
│   Real-time camera overlays, capture guides, vision Q&A &      │
│   machine HUDs across industries. Bring your own charts.       │
│              [Browse components]  [Get started]                │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  [Watch · CCTV] [Aim · Phone] [Supervise · Robot]        │  │
│  │  [Glance · Car] [Glance · Glasses]                       │  │
│  │  ──────────────────────────────────────────────────────  │  │
│  │  mặc định mở Watch · CCTV: video giao lộ, khung thật     │  │
│  │  ⌜ car 0.94 ⌝        ⌜ truck 0.88 ⌝                      │  │
│  │  [car ✓] [truck ✓] [person]   confidence ──●──  [Pause]  │  │
│  └──────────────────────────────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────┤
│  Component: lưới 2 cột gắn nhãn lĩnh vực, thẻ nào cũng thử được│
├────────────────────────────────────────────────────────────────┤
│  One core, four ways to look: Watch Aim Supervise Glance       │
├────────────────────────────────────────────────────────────────┤
│  Real-time Camera AI UI only (không làm chart/dashboard BI)    │
├────────────────────────────────────────────────────────────────┤
│  From alert to evidence: 4 bước (thêm khi mở Pro)              │
├────────────────────────────────────────────────────────────────┤
│  Privacy by default: công tắc che mặt / biển số                │
├────────────────────────────────────────────────────────────────┤
│  Works with your model: đoạn code YOLO + Copy prompt           │
├────────────────────────────────────────────────────────────────┤
│  Giá (thêm khi mở Pro) · Hỏi đáp · Chân trang                  │
└────────────────────────────────────────────────────────────────┘
```

Người xem có thể chuyển nhanh giữa 5 bối cảnh Camera AI ngay trong hero để thấy độ phủ đa lĩnh vực (mặc định là Watch · CCTV dùng chính `detection-overlay` và `class-filter` cho lọc loại vật thể và kéo ngưỡng tin cậy trực tiếp).

- `/llms.txt` đánh chỉ mục theo **cả kiểu nhìn lẫn bài toán/lĩnh vực** để agent tìm đúng component ngay khi người dùng mô tả ý tưởng Camera AI bất kỳ.

### Trang component

```
┌────────────┬─────────────────────────────┬───────────┐
│ Danh sách  │ detection-overlay    [Copy prompt] [Code] │
│ component  │ ┌─────────────────────────┐ │ Kiểu khung│
│            │ │       demo sống         │ │ Nhãn      │
│ Miễn phí   │ │                         │ │ Ngưỡng    │
│ Pro        │ └─────────────────────────┘ │ Độ dày    │
│            │ Cài đặt · Props · Dữ liệu   │           │
│            │ Khi nào dùng / không dùng   │           │
└────────────┴─────────────────────────────┴───────────┘
```

Trên điện thoại, danh sách thành menu và bảng chỉnh nằm dưới demo.

### Tốc độ

Chỉ phát video đang nằm trong màn hình, các ô khác hiện ảnh tĩnh. Video demo dưới 2 MB mỗi cái. Mục tiêu nội dung chính hiện trong 2,5 giây trên 4G.

## 9. Quyền riêng tư

- Demo dùng cảnh quay từ trên cao, cảnh dựng, hoặc video có giấy phép và đã che mặt, biển số.
- `privacy-mask` bật sẵn cho loại `face` và `plate`. Nó chỉ che được những gì model đã nhận ra; model bỏ sót thì mặt vẫn lộ. Tài liệu phải nói rõ điều này.
- Tài liệu phải ghi rõ, ngay đầu trang của component: che trên giao diện **không phải** bảo mật, vì video gốc vẫn về trình duyệt. Hệ thống thật cần che từ máy chủ.
- `audit-log` chỉ là phần hiển thị. Ghi nhật ký thật là việc của máy chủ bên mua.

## 10. Kỹ thuật

- React, TypeScript, Tailwind v4, Next.js cho web.
- Phân phối dạng source qua shadcn CLI: `npx shadcn@latest add @sightui/detection-overlay`.
- Pro dùng cùng registry, có token trong header. Kobra, AffectUI và UIArc đang làm như vậy.
- Thanh toán qua đơn vị bán hộ, lo luôn thuế quốc tế. Polar và Lemon Squeezy đều có Việt Nam trong danh sách nước hỗ trợ (xem ngày 24/12/2026); chọn khi làm phần đặt trước.
- Trước khi viết code phải tra tài liệu hiện hành của shadcn registry và API đồng bộ khung hình video.

## 11. Thứ tự làm

1. **Bản miễn phí:** 11 mục miễn phí, trang chủ, trang component, tài liệu, `llms.txt`.
2. **Đặt trước Pro:** trang giá ghi rõ "Đặt trước", danh sách sẽ có và điều kiện hoàn tiền ở bước 3.
3. **Mốc quyết định:** đủ 10 đơn trong 60 ngày thì làm Pro và giao trong 90 ngày kể từ mốc đó, trễ hạn thì ai muốn đều được hoàn đủ. Không đủ thì hoàn tiền tất cả, dừng lại, nói chuyện với người đã dùng bản miễn phí rồi mới tính tiếp. Các con số này là đề xuất, không dựa trên dữ liệu thị trường.
4. **Bản Pro:** `alert-queue` và `evidence-viewer` trước, vì là phần khó tự làm nhất và khác biệt nhất.
5. **Sau đó:** gói Pro cho kiểu nhìn được cài nhiều nhất trong ba kiểu còn lại.

## 12. Thế nào là xong giai đoạn 1

- Cài được cả 11 mục vào một dự án trống bằng một lệnh và chạy ngay với dữ liệu mẫu.
- Khung nhận diện khớp vật thể ở `contain` và `cover`, khi đổi kích thước và khi tua.
- Có kiểm thử tự động cho phép đổi toạ độ và bộ đọc YOLO, Supervision.
- Dùng được hết bằng bàn phím; đạt WCAG 2.1 AA; có bản sáng và tối.
- Mỗi component có trang Markdown gồm mục "khi nào không dùng".
- Một agent chỉ đọc `llms.txt` cài và dùng đúng được `detection-overlay`.

## 13. Còn để người dựng quyết

Cấu trúc thư mục, công cụ kiểm thử, bộ biểu tượng, câu chữ chi tiết (tiếng Anh), dữ liệu mẫu cho demo.
