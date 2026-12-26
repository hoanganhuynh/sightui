# SightUI — Hồ sơ Tổng hợp Dự án, Quy tắc Thiết kế & Tài nguyên

> **Cập nhật lần cuối:** `2026-12-26` · **Trạng thái:** **64/64 tình huống đã có video Cloudflare R2 & đồ họa tương tác 12 FPS**  
> **Mục đích tài liệu:** Lưu trữ toàn bộ kiến thức cốt lõi về dự án **SightUI**, các nguyên tắc sản phẩm & thẩm mỹ anh đã chỉ đạo, danh sách tài nguyên (GitHub, Cloudflare R2, nguồn tham khảo UI/Motion/3D), kiến trúc kỹ thuật và danh mục đầy đủ **64/64 tình huống Camera AI**.

---

## 1. Định vị Cốt lõi của Dự án (Core Product Identity)

- **Tên dự án:** **SightUI** (`https://sightui.dev`)
- **Bản chất sản phẩm:** Thư viện giao diện **Camera AI thời gian thực** mã nguồn mở (**MIT License**) dành cho **React 19 / Next.js / Web & Mobile WebView**, phân phối trực tiếp dưới dạng mã nguồn qua chuẩn **`shadcn` CLI** (`@sightui/*`), đi kèm trang web showcase tĩnh song ngữ **Việt – Anh (`VI / EN`)**.
- **Ranh giới kiến trúc sống còn (Core Boundary):**
  - **SightUI KHÔNG phải công ty làm thuật toán AI** và không chạy model nhận diện trong thư viện UI.
  - **SightUI chuyên trách 100% lớp Giao diện Sản phẩm Hậu Thuật Toán (Post-Algorithm Product UI):** Sau khi backend hoặc edge runtime (Golang, Rust, Python, YOLO, ONNX, MediaPipe, InsightFace, ROS 2, hoặc VLM như Gemini / GPT-4o / Moondream) trả về JSON tọa độ chuẩn hóa `[0..1]`, điểm mốc (landmarks), OCR và ngữ cảnh sự kiện, SightUI biến dữ liệu thô đó thành giao diện trực quan, giàu chuyển động và ra quyết định tức thì.
  - **Không trình bày quy trình thuật toán:** Trang chi tiết và ngăn kéo không có mục "Quy trình hoạt động" (đã gỡ 2026-12-26 theo ý anh) — SightUI chỉ cung cấp UI, mô tả cách thuật toán chạy có thể không đúng với backend của khách.
  - **Không làm lại Dashboard BI truyền thống:** Biểu đồ báo cáo lịch sử thuộc về Recharts / Tremor / BI có sẵn của khách hàng; SightUI tập trung vào trải nghiệm ngay trên luồng ống kính thời gian thực (*Ống kính → Tín hiệu AI → Hành động → Bằng chứng*).

---

## 2. Tổng hợp Toàn bộ Lưu ý & Chỉ đạo của Anh (Product & UX Directives)

### 2.1. Quy tắc Git, Kim chỉ nam Sản phẩm & Kho Thư viện UI Phong phú
1. **Kim chỉ nam (North Star):** SightUI chuyên sâu về **UI nhìn qua camera có AI**. Đầu ra phải **đẹp, hiện đại, mang hơi thở tương lai (ý tưởng viễn tưởng / sci-fi hoàn toàn được chào đón)**, đồng thời **trực quan, dễ hiểu ngay trong một ánh nhìn và thiết thực** — vì AI ngày càng mạnh sẽ nhận diện được mọi thứ, nên chất lượng và sự rõ ràng của lớp UI chính là lý do khách hàng chọn SightUI.
2. **Kho thư viện UI phong phú, không trùng lặp kiểu:** Giá trị cốt lõi nằm ở sự đa dạng các mẫu giao diện thật sự khác nhau; những tình huống có kiểu hiển thị trùng lặp (ví dụ chỉ detect rồi khoanh khung vuông) chỉ cần giữ 1 đại diện, nhưng **luôn liệt kê để anh duyệt chọn trước khi xóa bất kỳ tình huống nào**.
3. **Không tự ý push GitHub:** Tuyệt đối **chỉ chạy `git push`** lên `origin/master` khi anh yêu cầu rõ ràng (*"nào anh kêu push github ha push"*). Mọi chỉnh sửa mặc định build ra `./out` để kiểm tra trước tại `http://localhost:4322`.
4. **Kiểm chứng trực quan & tự động trước khi báo cáo:** Luôn đảm bảo `tsc --noEmit`, `eslint`, `vitest` (`299` bài), `playwright` (`103` bài E2E + WCAG AA Sáng/Tối) và `smoke-install` xanh sạch.

### 2.2. Triết lý Đồ họa Camera AI (Vượt qua kiểu "Khoanh khung vuông" bình thường)
1. **Cấm lạm dụng khung chữ nhật (bounding box) đơn điệu:** Chỉ khoanh khung vuông như OpenCV thì quá bình thường, khách hàng không cần tới UI riêng của mình. Mỗi bài toán phải có **đồ họa hậu thuật toán thích ứng đúng chuyên môn**, trực quan, sống động nhưng khó bắt chước:
   - **Thể thao & Vật lý trị liệu (`sports-ai-referee`, `racket-swing-analyzer`, `physio-rehab-coach`, `home-gym-coach`):** Vẽ cấu trúc xương **skeleton dạng que** nối khớp chuẩn xác + góc khớp goniometer + quỹ đạo bay parabol của quả bóng + chấm điểm động tác, tính số rep, lực kéo và tốc độ vung.
   - **Da liễu, Thẩm mỹ & Bề mặt (`skin-nail-health-tracker`, `clinic-treatment-tracking`, `apartment-defect-inspection`, `insurance-60s-claim`):** Dùng hiệu ứng **quét bề mặt (laser/mesh scan)** làm nổi rõ vân da, vệt thấm phồng sơn góc cửa sổ, đường vết nứt tường (vẽ đúng hình dáng vết nứt/vệt thấm thay vì chỉ đóng khung), vẽ đường nét mặt & lưới cấu trúc gò má – cằm 3D, hoặc quy đổi mức độ móp xước xe ra **giá trị tiền thiệt hại** cụ thể.
   - **Kiểm định hàng hiệu (`luxury-auth-check`):** Phải nhận diện rõ **tên thương hiệu dập nổi (`Brand: SOHN`)**, soi từng ký tự `S · O · H · N` theo góc nghiêng phối cảnh và nhịp chỉ khâu yên ngựa.
   - **Kho vận & Robot tự hành (`warehouse-robot-supervision`):** Robot đếm số lượng thùng hàng trên từng kệ, loại hàng gì, nhận diện người phía trước có phải nhân viên kho không (*tên, mã NV, ca trực, vị trí*) và vẽ **bản đồ kho dạng Top-View SLAM** sáng dần từng dãy kệ theo đúng vị trí robot đi tới.
   - **Công trường xây dựng (`construction-safety-progress`):** Đo hiệu suất công nhân/tổ đội, chấm điểm an toàn, hiển thị danh sách công nhân, giờ vào ca, nhận diện chân dung và tiến độ BIM.
   - **Siêu thị & Bán lẻ (`retail-store-operations`):** Đếm món hàng thuộc về giỏ của khách nào, số lượng bao nhiêu, mật độ đông đúc, phát hiện hàng bỏ sót dưới đáy xe đẩy chưa quét mã, ai đang trực quầy và thời gian trực bao lâu.
   - **Khách sạn (`hotel-room-inspection`):** Không kẻ vạch ngang vô nghĩa; làm nổi khối phối cảnh 3D trực tiếp lên vật thể bỏ quên (tờ giấy trên bàn, dây sạc), đếm số lượng chai minibar để suy ra khách đã uống món gì và **tính thành tiền** ngay.
   - **Tủ lạnh & Siêu thị dinh dưỡng (`fridge-recipe-waste`, `grocery-health-ar`):** Nhận diện ra hình ảnh từng nguyên liệu rồi ghép công thức trực quan kiểu **`A + B + C = Món ăn gợi ý`**; soi sâu ra bảng **thành phần dinh dưỡng / chất gây dị ứng** trên từng hũ/gói hàng.
   - **Hầm sạc xe điện phòng cháy (`ev-parking-fire-watch`):** Không gán nhiệt ảo lên chiếc ô tô EV đang sạc bình thường (`34°C` an toàn); phải khoanh cảnh báo nguy cơ tiềm ẩn sớm ở cụm pin chiếc **xe scooter** (`62°C → 78°C`), kèm **màn hình phụ đo nhiệt hồng ngoại (FLIR thermal PIP)** và **hiệu ứng nháy viền đỏ khẩn cấp** khi phát sinh khói/quá nhiệt.
   - **Bảo mật đường phố (`street-privacy-monitoring`):** Phải hiển thị nhãn xác định rõ thực thể đó là gì (*Con người / Khuôn mặt* hay *Biển số xe ô tô*) thì việc che ẩn danh mới có ý nghĩa minh bạch.
   - **Đào tạo nghề hàn mạch & Học đàn (`vocational-training-coach`, `music-instrument-tutor`):** Không vẽ mấy nhánh que vô nghĩa; với hàn mạch phải bắt đúng **chân linh kiện (Đi-ốt D1) cắm vào lỗ hàn (R4)** kèm góc mỏ hàn `45°`; với học guitar phải khớp đúng các ngón tay bấm xuống dây đàn và hiện rõ **nốt nhạc (`C3`, `E3`, `G3`, `C4`)**.
   - **Hướng dẫn sửa chữa (`appliance-repair-coach`) & Thiên nhiên cho bé (`kids-living-encyclopedia`, `orchard-crop-doctor`):** Chỉ dẫn sửa chữa phải gọn đúng trọng tâm (không phủ kín màn hình làm người thao tác không thấy ốc để vặn); soi cây/lá phải bắt được **cả lá lẫn côn trùng/bọ** kèm icon sinh động.

2. **Hiệu ứng Quét 3D hiện đại & thân thiện (`3D Scan FX`):**
   - Học kỹ thuật lưới 106 điểm mốc & góc xoay 3D từ **InsightFace** và bản đồ không gian camera 3D từ **Natix**, cộng với phong cách quét lưới tam giác 3D thực phẩm hiện đại:
   - **Yêu cầu cốt lõi:** Phải làm **hiện đại (modern) và thân thiện (human-friendly)** — dùng khung góc bo tròn trắng sạch, lưới tam giác mảnh bán trong suốt, dải quét mượt trên GPU, vòng lấy nét dịu và ngôn ngữ tự nhiên; tránh hoàn toàn kiểu HUD quân sự/sci-fi nặng nề gây sợ hãi.

3. **Bắt buộc chia 3 Phase cho mọi tình huống (`ScenarioPhaseBar`):**
   - Camera AI ngoài đời không thể quét 1 khung hình là phán ngay lập tức. Mọi tình huống đều phải thể hiện rõ 3 giai đoạn đồng bộ theo tiến trình video (và bấm chuyển phase được):
     - **Phase 1:** Quét / Thu nhận bề mặt & khung hình (kèm hiệu ứng tia quét quang học).
     - **Phase 2:** Nhận diện đặc trưng, suy luận & đo đạc thông số.
     - **Phase 3:** Kết luận, ra quyết định điều phối hoặc phát cảnh báo.

4. **Tách bạch 2 chế độ đầu ra (`Cho người dùng` vs `Cho AI Agent · Code`):**
   - **Chế độ Người dùng (`User UI`):** Ngôn từ đời thường thân thiện, kèm icon ngữ nghĩa rõ ràng; tuyệt đối không hiện tọa độ máy móc kiểu `X.350 Y.330` hay `-0.95`.
   - **Chế độ AI Agent (`AI Agent · Code`):** Hiển thị payload JSON chuẩn hóa `[0..1]`, hàm gọi công cụ MCP / Function Calling và mã tích hợp TSX.

### 2.3. Chuẩn Thẩm mỹ Giao diện, Bố cục & Thiết bị
1. **Tinh thần Impeccable (Chống AI-Slop UI):**
   - **Không thanh cuộn thừa (`Zero scrollbars`):** Ẩn thanh cuộn và cô đọng nội dung vừa khít trong bottom sheet điện thoại cũng như ngăn trượt bên phải; không để chữ bị cắt lửng hay tràn cột hẹp.
   - **Phẳng hóa phân cấp:** Không lồng nhiều lớp hộp có viền chồng lên nhau (*nested cards*); ưu tiên dùng đường kẻ chia ngăn (`divide-x`, `divide-y`) và khoảng thở sạch sẽ.
   - **Typography rõ nét:** Dùng `Google Sans` và `Google Sans Code` (hỗ trợ đầy đủ tiếng Việt), cỡ chữ nhãn chức năng tối thiểu `11px`, văn bản mô tả `13px–15px` dễ đọc, không dính chữ tiêu đề.
2. **Bố cục trang cân đối (Responsive Containers):**
   - Đường phân tầng ngang trải rộng toàn màn hình (full-bleed), nhưng nội dung bên trong đặt trong khung chuẩn **`.sight-container` (`1312px`)** và **`.sight-container-wide` (`1440px`)** để trên màn hình rộng `1920px–2560px` bố cục luôn cân đối, chặt chẽ, không bị tràn ngang trống rỗng.
3. **Ngăn kéo chi tiết 2/3 màn hình bên phải (`UseCaseRightPanel`):**
   - Bấm vào bất kỳ thẻ tình huống nào sẽ mở panel trượt bên phải rộng đúng **2/3 màn hình** (mobile: toàn màn hình) để xem trực tiếp luồng AI, chuyển đổi User/JSON và điều hướng tình huống kế tiếp.
4. **Khung điện thoại iPhone `375×812` (`PhoneFrame`):**
   - **Mockup theo đúng thiết bị người dùng nhìn (`lib/device-mockup.ts` + `device-frames.tsx`, theo ý anh 2026-12-26):** điện thoại → iPhone; tình huống tài xế xem trong xe → màn hình trung tâm xe (`car-screen-frame.webp`); UI xem trên máy tính (camera cố định, robot, drone, hồ sơ bảo hiểm/thuê xe) → iMac xóa nền (`imac-frame.webp`); kính AR → không khung. Tab "Cho AI Agent · Code" luôn hiện khung hình trần.
   - Avatar nhân sự dùng ảnh mặt người do AI tạo từ uifaces.co (`public/demo/faces/`), không vẽ hoạt hình.
   - Toàn bộ tình huống di động (`sector: "phone"`) đặt trong khung mockup phần cứng iPhone tỉ lệ `375×812` (Dynamic Island, nút sườn titan, vùng ngắm trên + bottom sheet vùng ngón cái dưới).
   - **Lưu ý:** Không ghi câu giải thích thừa *"Thiết kế đúng tỷ lệ 375×812 cho thao tác một tay"* ra giao diện.
5. **Thanh thống kê số liệu dưới đáy (`ScenarioBottomStatsBar`) & Icon ngữ nghĩa:**
   - Ngay dưới mỗi khung camera có thanh 4 chỉ số thống kê gọn gàng kèm icon riêng cho từng chỉ số; các thẻ đối tượng, checklist và thương hiệu SightUI đều có điểm nhấn icon sắc nét.
6. **Phong cách anh chọn (2026-12-26): clean, modern, future, 3D thật:**
   - Hình 2D vài nét vẽ là quá bình thường. Tình huống nào có không gian, cơ thể hoặc bề mặt thì dùng cảnh 3D (three.js, WebGL shader, anime.js); nét AR 2D chỉ là lớp nhãn đi kèm.
   - Kính xám trung tính, viền mảnh có ánh sáng ở cạnh trên, bo góc lớn, màu chỉ dùng làm điểm nhấn nhỏ, số liệu đặt trên nền đọc rõ. Cảnh 3D luôn nền tối ở cả hai giao diện.
   - Chữ gọn, gọi đúng tên thứ người xem thấy ("Camera điện thoại", không phải "Soi").
7. **Favicon & App Icon:**
   - Đã trang bị trọn bộ nhận diện ống kính ngắm + vòng cảm biến AI + đèn REC tại `app/icon.svg`, `app/favicon.ico` (đa kích thước 16/32/48) và `app/apple-icon.png` (`180×180`).

---

## 3. Tài nguyên, Hạ tầng & Nguồn Tham khảo (Resources & References)

### 3.1. Hạ tầng Dự án
| Hạng mục | Giá trị / Đường dẫn |
|---|---|
| **Thư mục Workspace** | `/Volumes/My Passport/Claude Pro/sightui` |
| **GitHub Repository** | `https://github.com/hoanganhuynh/sightui.git` (nhánh `master`) |
| **Domain & Registry** | `https://sightui.dev` · `@sightui=https://sightui.dev/r/{name}.json` |
| **Tài liệu cho AI Agent** | `public/llms.txt` (`/llms.txt`) & `/components/<slug>.md` |
| **Local Preview Server** | `http://localhost:4322` (`./node_modules/.bin/serve out -l 4322`) |
| **Cloudflare R2 Bucket** | Bucket: `sightui-media` (thư mục `demo/<slug>.mp4` & `demo/<slug>.webm`) |
| **Cloudflare R2 Public URL** | `https://pub-4a6bc9f1d2a944978617c20f1958a273.r2.dev` (cấu hình tại `lib/media.ts`) |

### 3.2. Các Nguồn Tham khảo Thiết kế, Motion & AI Anh Đã Gửi
- **Trình bày Component & Motion sạch, hiện đại:**
  - `https://beui.dev/components/motion`
  - `https://1mockup.space/space` (khoảng thở thoáng, bố cục tối giản hiện đại)
  - `https://motion.dev/` (Framer Motion / Motion for React — chuyển động spring vật lý)
- **Nội suy mượt & Đồ họa HUD kỹ thuật:**
  - `https://github.com/franciscop/ola` (đã cài gói `ola` làm mượt tọa độ bounding box 60 FPS giữa các mẫu 12 FPS trong `lib/use-ola-detections.ts`)
  - `https://github.com/motion-canvas/motion-canvas` (tư duy hoạt họa vector theo tiến trình thời gian)
  - `https://libraries.dev/mood-recognition` (đường dẫn leader line gấp khúc 45°, reticle mảnh kép tinh tế)
- **Giao diện Hậu Thuật Toán & Phẩm chất UI:**
  - `https://github.com/robert-mcdermott/EyerisAI` (luồng biến kết quả VLM/Vision thành thẻ sự kiện & hành động điều phối)
  - `https://github.com/pbakaus/impeccable` (bộ quy tắc & công cụ `npx -y impeccable detect` kiểm tra chất lượng UI, chống nested-cards / tiny-text / dark-glow)
- **Hiệu ứng Quét 3D Khuôn mặt, Vật thể & Bản đồ Không gian:**
  - `https://www.insightface.ai/` & `https://github.com/deepinsight/insightface` (lưới 106 điểm mốc `2d106det`, 68 điểm 3D và góc tư thế đầu `pose` pitch/yaw/roll — làm lại theo hướng thân thiện)
  - `https://dribbble.com/shots/25992949-Natix-Web-Design-for-Smart-Camera-Mapping-Network` (lưới mặt phẳng không gian camera 3D, sóng quét độ sâu & khối lăng trụ 3D)

---

## 4. Kiến trúc Mã nguồn & Ràng buộc Kỹ thuật

### 4.1. Cấu trúc Thư mục Chính
- `registry/sightui/`: **32 thành phần UI độc lập (MIT)** được đóng gói ra `public/r/*.json` (11 bản đầu + 21 bản dựng lại từ 64 tình huống, 2026-12-26):
  - `lib/sightui.ts` (toán học `fitRect`, `boxToView`, lọc nhãn, chuẩn hóa `[0..1]` không phụ thuộc DOM)
  - `lib/sightui-adapters.ts` (`fromUltralytics`, `fromSupervision`)
  - `hooks/use-video-detections.ts` (đồng bộ frame theo `HTMLVideoElement` 60 FPS + kiểm tra dữ liệu trễ `staleAfterMs`)
  - `ui/detection-overlay.tsx`, `ui/privacy-mask.tsx`, `ui/class-filter.tsx`, `ui/camera-tile.tsx`, `ui/camera-grid.tsx`, `ui/event-list.tsx`, `ui/vision-answer.tsx`, `ui/capture-guide.tsx`, `ui/machine-status.tsx`, `ui/glance-cue.tsx`
  - **Lớp AR trên hình thật (2D):** `ui/ar-layer.tsx` (khung chứa, khớp đúng vùng ảnh/video), `ar-callout`, `ar-marker`, `ar-path`, `ar-measure`, `ar-cuboid`, `ar-loupe`, `ar-pose`, `ar-heat`
  - **Cảnh 3D thật (three.js + shader riêng):** `ui/scene-3d.tsx` (sân khấu: kéo để xoay, phím mũi tên, nhãn bám điểm 3D, tự ngủ khi ra khỏi màn hình, có bản thay thế khi máy không có WebGL), `body-map-3d` (cơ thể sáng đúng nhóm cơ), `heat-field-3d` (sân bóng/sàn nhiệt), `site-map-3d` (bản đồ sự cố), `drive-view-3d` (đường nhìn từ xe)
  - **Bảng thông tin:** `phase-steps`, `stat-strip`, `insight-card`, `step-checklist`, `mini-map`, `person-card`, `direction-dial`
  - `lib/`: `scene-kit`, `body-model`, `body-pose`, `body-muscles`, `heat-surface`, `site-blocks`, `road-models`
  - `lib/label-layout.ts`: nhãn trên hình tự né nhau. Phần tử cố định trên khung hình (nút, bản đồ nhỏ, ảnh nhiệt) gắn `data-keep-out` thì nhãn cũng tránh. Màn hẹp giữ tối đa 3 nhãn, ưu tiên cảnh báo.
  - **Bộ icon SightUI (`icons/`, MIT, 2026-12-26):** 151 icon vẽ mới, mỗi icon 3 kiểu `linear` / `bulk` / `bold`, cài bằng `@sightui/icons`, xem tại `/icons`. File SVG ở `public/icons/sightui/`, tạo lại bằng `npm run icons:build`. Bộ Vuesax chỉ là chuẩn phong cách (lưới 24, nét 1.5, bo tròn), không chép nét vẽ nào. Trang web dùng bộ này trước, thiếu icon nào mới lấy `lucide-react`.
- `components/site/`: Giao diện ứng dụng web showcase:
  - `scenario-ar-overlay.tsx`: **23 giao diện AR riêng biệt** cho 23 cảnh mới (thảm sáng dẫn làn, quạt mở cửa xe, thước đo mực nước ngập, nâng sáng ban đêm & giảm chói đèn pha, vòng đồng hồ mí mắt DMS, kính lúp canvas trực tiếp soi chữ nhòe mực & vết xước cản xe, đạo diễn ánh sáng chụp ảnh, bản đồ va chạm 2D...).
  - `scenario-surface-overlay.tsx`: **16 chế độ đồ họa hậu thuật toán & quét 3D** chuyên biệt theo từng tình huống (`facial-contour`, `pose-stick`, `sports-hawk-eye`, `object-highlight`, `grocery-ar`, `surface-scan`, `defect-trace`, `pcb-solder`, `guitar-chord`, `hand-kinematics`, `thermal-isotherm`, `macro-grain`, `volume-mesh`, `spatial-3d-map`, `ar-pin`, `surgical-hud`) + `PrivacyIdentificationOverlay`.
  - `hero-live-tabs.tsx`: 4 tab tương tác đầu trang (`Camera điện thoại`, `Điều phối · Robot`, `Nhìn nhanh · Ô tô`, `Nhìn nhanh · Kính`) phát video R2 thật + đồ họa chuyên biệt, tải lười khi người dùng bấm chọn tab.
  - `scenario-domain-widgets.tsx`: Bảng nghiệp vụ chuyên sâu cho từng ngành (Hóa đơn minibar, Công thức nấu ăn `A+B+C`, Bảng soi chất lượng thực phẩm, Định giá thiệt hại bảo hiểm, Chấm điểm công trường BIM, Bản đồ kho Top-View SLAM, Màn hình nhiệt FLIR PIP, Khám phá song ngữ cho bé, Giám định thương hiệu `SOHN`...).
  - `scene-view-3d.tsx` + `content/scene-3d.ts`: khung "Góc nhìn 3D" của các tình huống có 3D, nội dung đổi theo 3 Phase. Thêm cảnh mới chỉ cần thêm dữ liệu vào `SCENE_VIEWS_3D`.
  - `hero-intro.tsx`, `hero-scene-walls.tsx`, `hero-scene-art.tsx`, `hero-watch-tab.tsx`: phần đầu trang chủ. `lazy-3d.tsx`: chỉ tải three.js khi người xem cuộn tới gần.
  - `scenario-phase-bar.tsx`: Thanh tiến trình 3 Phase + tia quét quang học Phase 1.
  - `scenario-stats-bar.tsx`: Thanh 4 KPI gọn dưới đáy camera kèm icon.
  - `views-3d-showcase.tsx`: sân khấu 3D trên trang chủ (cơ thể, bản đồ sự cố, bản đồ nhiệt, đường phía trước). `scan-3d-showcase.tsx` là bản cũ, hiện không dùng.
  - `content/use-case-parts.ts`: mỗi tình huống được ghép từ component nào (danh sách hiện ở trang chi tiết và trong prompt dựng màn).
  - `post-algorithm-showcase.tsx`: Minh họa trực tiếp luồng `Backend JSON → SightUI Product Surface`.
  - `use-case-drawer.tsx`: Ngăn kéo trượt phải 2/3 màn hình.
  - `phone-frame.tsx`: Khung phần cứng iPhone `375×812`.
- `content/`:
  - `use-cases.ts` & `i18n/use-cases-vi.ts`: Định nghĩa song ngữ cho **toàn bộ 64/64 tình huống live** (0 còn ở trạng thái chờ).
  - `tracks.ts` & `*-tracks.ts`: **64 bộ dữ liệu tracking 12 FPS** được tách chunk tải lười theo yêu cầu qua `lib/use-tracks.ts` để giảm dung lượng HTML trang chủ.
  - `components.ts` & `i18n/components-vi.ts`: Tài liệu API & hướng dẫn cho 32 component (21 bản mới nằm ở `components-{overlay,3d,panel}.ts`, nhóm hiển thị ở `component-groups.ts`).
- `lib/`:
  - `humanize-detection.ts`: Bộ chuyển đổi nhãn kỹ thuật sang tiếng Việt / tiếng Anh thân thiện cho người dùng + sinh mã MCP/TSX cho AI Agent.
  - `use-ola-detections.ts`: Hook nội suy mượt tọa độ bằng `ola`.
  - `use-case-taxonomy.ts`: Phân loại 6 nhóm chủ đề ngành nghề & 6 mẫu UI đầu ra.
  - `media.ts`: Helper `r2Video()` trỏ tới Cloudflare R2.

### 4.2. Các Ràng buộc Kỹ thuật Không Được Phá Vỡ
1. **Độc lập gói `registry/sightui/*`:** Chỉ nhóm 3D được dùng `three` và `animejs` (khai báo trong `registry.json`). Không import `motion` hoặc `ola` vào bên trong `registry/sightui/*` (chỉ dùng trong `components/site/*` và `lib/*` của trang showcase) để người dùng cài `@sightui/*` qua `shadcn` không bị kéo theo thư viện ngoài ý muốn.
2. **Đồng bộ 1–1 Props Registry (`tests/unit/agent-docs.test.ts`):** Mọi prop trong `export type *Props` của `registry/sightui/ui/*.tsx` phải khớp chính xác với bảng `props` trong `content/components.ts`. Khi sửa file trong `registry/sightui/*`, luôn chạy `npm run registry:build` để cập nhật `public/r/*.json`.
3. **Kích thước mặc định `GlanceCue` (`tests/browser/glance-cue.test.tsx`):** `<GlanceCue>` độc lập phải giữ `fontSize >= 32px` (mặc định `--sight-cue-size: 32px`; khi nhúng thu gọn trong khung preview mới truyền biến CSS `--sight-cue-size`).
4. **Cơ thể 3D:** `public/sightui/body-mesh.json` tạo từ mô hình MakeHuman (giấy phép CC0) bằng `scripts/build-body-mesh.mjs`; `BodyMap3D` tải tệp này qua `meshUrl`.
5. **Kiểm tra cài đặt:** `scripts/write-example-pages.ts` đưa ví dụ trong tài liệu của từng component vào dự án thử, nên ví dụ sai là `npm run smoke` báo lỗi.
6. **Static Export (`next.config.ts`):** Dự án chạy `output: "export"`, không dùng API động phía server lúc runtime.

---

## 5. Danh mục 64/64 Tình huống Camera AI (100% Đã Có Video Cloudflare R2 & Tracking 12 FPS)

### 5.1. Đợt 1 — 41 Tình huống Nền tảng (`ScenarioSurfaceOverlay` / `DetectionOverlay` / `PrivacyMask`)
| # | Slug tình huống | Tên tiếng Việt | File video trên R2 (`demo/`) | Khung |
|---|---|---|---|---|
| 01 | `smart-traffic-signals` | Điều tiết đèn giao thông thông minh | `hero-traffic.{mp4,webm}` | 16:9 |
| 02 | `natural-language-security` | Giám sát an ninh biết suy luận ngữ cảnh | `cam-gate.{mp4,webm}` | 16:9 |
| 03 | `senior-care-virtual-nurse` | Điều dưỡng ảo chăm sóc người lớn tuổi | `cam-nursing.{mp4,webm}` | 16:9 |
| 04 | `construction-safety-progress` | Giám sát an toàn & hiệu suất nhân sự công trường | `construction-traffic.{mp4,webm}` | 16:9 |
| 05 | `retail-store-operations` | Vận hành siêu thị & cửa hàng bán lẻ | `cam-retail.{mp4,webm}` | 16:9 |
| 06 | `fnb-loss-control` | Chuỗi F&B kiểm soát thất thoát & tốc độ phục vụ | `fnb-bar.{mp4,webm}` | 16:9 |
| 07 | `factory-quality-control` | Nhà máy kiểm tra lỗi sản phẩm trên băng chuyền | `factory-qc.{mp4,webm}` | 16:9 |
| 08 | `ev-parking-fire-watch` | Hầm xe & trạm sạc điện phòng cháy sớm | `parking-ev.{mp4,webm}` | 16:9 |
| 09 | `ecommerce-packing-check` | Kho bãi & đóng gói E-commerce không cần quét tay | `packing-station.{mp4,webm}` | 16:9 |
| 10 | `kitchen-hygiene-waste` | Bếp công nghiệp kiểm soát vệ sinh & chống lãng phí | `kitchen-prep.{mp4,webm}` | 16:9 |
| 11 | `pet-health-watch` | Chăm sóc thú cưng & Pet Hotel phát hiện bệnh sớm | `pet-cat.{mp4,webm}` | 16:9 |
| 12 | `vocational-training-coach` | Đào tạo nghề & trợ giảng chấm thao tác tay | `training-bench.{mp4,webm}` | 16:9 |
| 13 | `sports-ai-referee` | Sân thể thao phong trào: trọng tài AI & highlight | `sports-court.{mp4,webm}` | 16:9 |
| 14 | `street-privacy-monitoring` | Giám sát đường phố tự động che danh tính | `privacy-street.{mp4,webm}` | 16:9 |
| 15 | `appliance-repair-coach` | Trợ lý hướng dẫn sửa đồ gia dụng qua camera | `repair-appliance.{mp4,webm}` | Phone `375×812` |
| 16 | `physio-rehab-coach` | Huấn luyện viên vật lý trị liệu tại nhà | `physio-knee.{mp4,webm}` | Phone `375×812` |
| 17 | `orchard-crop-doctor` | Bác sĩ cây trồng tại vườn cho nông dân | `plant-leaf.{mp4,webm}` | Phone `375×812` |
| 18 | `insurance-60s-claim` | Giám định bảo hiểm xe trong 60 giây | `insurance-damage.{mp4,webm}` | Phone `375×812` |
| 19 | `clinic-treatment-tracking` | Phòng khám da liễu, nha khoa & thẩm mỹ theo dõi liệu trình | `clinic-skin.{mp4,webm}` | Phone `375×812` |
| 20 | `hotel-room-inspection` | Khách sạn & Airbnb kiểm phòng trả trong 10 giây | `hotel-room.{mp4,webm}` | Phone `375×812` |
| 21 | `fridge-recipe-waste` | Quét tủ lạnh gợi ý món ăn & chống lãng phí | `fridge-recipe.{mp4,webm}` | Phone `375×812` |
| 22 | `grocery-health-ar` | Đi siêu thị quét kệ hàng theo bệnh lý cá nhân | `grocery-health.{mp4,webm}` | Phone `375×812` |
| 23 | `resale-pricing-listing` | Định giá & đăng bán đồ cũ chỉ bằng 1 vòng lia máy | `resale-listing.{mp4,webm}` | Phone `375×812` |
| 24 | `luxury-auth-check` | Kiểm định nhanh hàng hiệu & sneaker qua ống kính macro | `luxury-auth.{mp4,webm}` | Phone `375×812` |
| 25 | `declutter-space-planner` | Trợ lý dọn phòng & tối ưu tủ đồ chật | `declutter-space.{mp4,webm}` | Phone `375×812` |
| 26 | `home-gym-coach` | PT gym tại nhà sửa form & đếm rep trực tiếp | `home-gym.{mp4,webm}` | Phone `375×812` |
| 27 | `racket-swing-analyzer` | Phân tích cú vung vợt Pickleball, Tennis & Golf | `racket-swing.{mp4,webm}` | Phone `375×812` |
| 28 | `meal-3d-calorie-scan` | Quét 3D bữa ăn tính dinh dưỡng chuẩn | `meal-3d-scan.{mp4,webm}` | Phone `375×812` |
| 29 | `skin-nail-health-tracker` | Theo dõi sức khỏe da & móng định kỳ tại nhà | `skin-nail-health.{mp4,webm}` | Phone `375×812` |
| 30 | `presentation-speech-coach` | Huấn luyện viên luyện thuyết trình & phỏng vấn | `presentation-coach.{mp4,webm}` | Phone `375×812` |
| 31 | `apartment-defect-inspection` | Nghiệm thu nhận bàn giao căn hộ & soi lỗi nhà thuê | `apartment-defect.{mp4,webm}` | Phone `375×812` |
| 32 | `field-voice-site-report` | Nhật ký hiện trường tự động bằng video + giọng nói | `field-voice-report.{mp4,webm}` | Phone `375×812` |
| 33 | `interior-ar-floorplan` | Đo phòng 3D & ướm thử nội thất đúng kích thước | `interior-ar-floorplan.{mp4,webm}` | Phone `375×812` |
| 34 | `music-instrument-tutor` | Gia sư tự học nhạc cụ sửa ngón đàn trực tiếp | `music-tutor.{mp4,webm}` | Phone `375×812` |
| 35 | `ar-tour-guide` | Hướng dẫn viên du lịch AR & dịch thực đơn bản địa | `ar-tour-guide.{mp4,webm}` | Phone `375×812` |
| 36 | `kids-living-encyclopedia` | Bách khoa toàn thư sống cho trẻ em ngoài đời thực | `kids-encyclopedia.{mp4,webm}` | Phone `375×812` |
| 37 | `ai-mirror-stylist` | Gương thông minh phối đồ theo thời tiết & sự kiện | `ai-mirror-stylist.{mp4,webm}` | Phone `375×812` |
| 38 | `lego-boardgame-ar` | Xếp Lego từ gạch lẻ & trọng tài luật Boardgame | `lego-boardgame.{mp4,webm}` | Phone `375×812` |
| 39 | `fleet-driver-safety` | Đội xe vận tải hỗ trợ tài xế an toàn | `car-dashcam.{mp4,webm}` | 16:9 |
| 40 | `warehouse-robot-supervision` | Giám sát từ xa robot kho hàng & giao hàng | `warehouse-robot.{mp4,webm}` | 16:9 |
| 41 | `drone-solar-inspection` | Drone kiểm tra điện mặt trời & đường dây | `drone-solar.{mp4,webm}` | 16:9 |

---

### 5.2. Đợt 2 — 23 Tình huống Giao diện AR Chuyên biệt (`ScenarioArOverlay` — mỗi cảnh 1 kiểu UI riêng)

| # | Slug tình huống | Tên tiếng Việt | File video trên R2 (`demo/`) | Khung |
|---|---|---|---|---|
| 42 | `glasses-sign-translation` | Kính thông minh dịch biển báo rảnh tay | `glasses-street.{mp4,webm}` | 16:9 |
| 43 | `paper-ledger-ocr` | Sàng lọc hóa đơn giấy & Sổ viết tay tự động | `paper-ledger.{mp4,webm}` | Phone `375×812` |
| 44 | `ai-photo-director` | Đạo diễn chụp ảnh / quay clip cho người không chuyên | `ai-photo-director.{mp4,webm}` | Phone `375×812` |
| 45 | `predictive-cutin-blindspot` | Dự đoán tạt đầu, mở cửa xe & lao ra đường | `car-cutin-predict.{mp4,webm}` | 16:9 |
| 46 | `time-gated-traffic-signs` | Đọc biển báo phức tạp & Luật theo khung giờ | `car-complex-signs.{mp4,webm}` | 16:9 |
| 47 | `pothole-flood-depth` | Cảnh báo ổ gà, vật cản rơi & Độ sâu điểm ngập | `car-pothole-flood.{mp4,webm}` | 16:9 |
| 48 | `parking-360-narrow-alley` | Trợ lý đỗ xe & Lách ngõ hẹp bằng giọng nói | `car-narrow-alley.{mp4,webm}` | 16:9 |
| 49 | `night-fog-vision-boost` | Tăng cường thị giác ban đêm & Sương mù quốc lộ | `car-night-fog.{mp4,webm}` | 16:9 |
| 50 | `cabin-drowsy-medical-alert` | Cảnh báo ngủ gật & Sự cố sức khỏe khẩn cấp | `cabin-driver-drowsy.{mp4,webm}` | 16:9 |
| 51 | `child-pet-cabin-check` | Chống bỏ quên trẻ em & Thú cưng trên xe | `cabin-rear-seat.{mp4,webm}` | 16:9 |
| 52 | `cabin-comfort-auto-tune` | Cá nhân hóa tiện nghi & Vùng ngủ yên trên xe | `cabin-comfort-sleep.{mp4,webm}` | 16:9 |
| 53 | `gesture-gaze-cabin-control` | Điều khiển không chạm bằng cử chỉ tay & Ánh mắt | `cabin-gesture-wave.{mp4,webm}` | 16:9 |
| 54 | `novice-driver-trip-coach` | Huấn luyện viên tổng kết lái xe cho tài mới | `cabin-novice-coach.{mp4,webm}` | 16:9 |
| 55 | `sentry-smart-guard` | Chế độ “Vệ sĩ” đỗ xe thông minh | `car-sentry-parked.{mp4,webm}` | 16:9 |
| 56 | `auto-crash-reconstruction` | Tự động lập hồ sơ va chạm & Giám định quỹ đạo 2D | `car-crash-dossier.{mp4,webm}` | 16:9 |
| 57 | `valet-garage-guard` | Chế độ giao xe an toàn (Valet & Gara) | `car-valet-guard.{mp4,webm}` | 16:9 |
| 58 | `basement-pillar-memory` | Tự ghi nhớ vị trí đỗ trong hầm chung cư / sân bay | `car-garage-pillar.{mp4,webm}` | 16:9 |
| 59 | `rideshare-driver-sos` | Bảo vệ tài xế xe công nghệ · SOS ngầm mã hóa | `car-rideshare-cabin.{mp4,webm}` | 16:9 |
| 60 | `rideshare-lost-item-scan` | Nhắc đồ bỏ quên trên xe dịch vụ (Taxi / Công nghệ) | `car-lost-item.{mp4,webm}` | 16:9 |
| 61 | `rental-exterior-360-diff` | Quét ngoại thất 360 kiểm xước & lốp xe tự lái trong 30 giây | `car-rental-diff.{mp4,webm}` | 16:9 |
| 62 | `crowd-curb-parking-map` | Bản đồ tìm chỗ đậu xe trống ven đường thời gian thực | `car-curb-map.{mp4,webm}` | 16:9 |
| 63 | `roadtrip-vlog-highlight` | Tự động dựng Vlog hành trình du lịch 1 phút cuối ngày | `car-roadtrip-vlog.{mp4,webm}` | 16:9 |
| 64 | `ubi-driving-behavior-score` | Bảo hiểm theo hành vi lái thực tế (UBI · Giảm 20–40% phí) | `car-ubi-score.{mp4,webm}` | 16:9 |

---

## 6. Sổ tay Lệnh Vận hành & Kiểm thử Nhanh (Commands Cheat Sheet)

```bash
# 1. Cài đặt & chạy dev
npm install
npm run dev

# 2. Đồng bộ gói shadcn registry (bắt buộc chạy khi sửa registry/sightui/*)
npm run registry:build

# 3. Kiểm tra TypeScript, ESLint, Unit + Browser Tests (299 tests)
npx tsc --noEmit && npm run lint && npm test

# 4. Xuất bản build tĩnh (./out) & mở server xem trước tại cổng 4322
npm run build
./node_modules/.bin/serve out -l 4322

# 5. Chạy trọn bộ 103 bài Playwright E2E + kiểm tra tương phản WCAG AA Sáng/Tối
npx playwright test

# 6. Quét kiểm tra chất lượng thẩm mỹ Impeccable trên URL live
npx -y impeccable detect 'http://localhost:4322/?lang=vi'

# 7. Kiểm tra cài đặt độc lập toàn bộ gói @sightui/all trên một dự án Next.js sạch
npm run smoke -- all
```

### Quy trình chuẩn khi nạp thêm 1 video mới lên Cloudflare R2
1. Chuẩn hóa video sang `.mp4` (H.264, `faststart`, không âm thanh nếu là cam giám sát) + `.webm` (VP9) và trích khung đầu làm ảnh poster `public/demo/<file>.webp`.
2. Đẩy `.mp4` và `.webm` lên bucket R2 `sightui-media` tại khóa `demo/<file>.mp4` và `demo/<file>.webm` (qua Wrangler / Cloudflare R2).
3. Trích xuất hoặc căn khớp tọa độ đối tượng 12 FPS vào `content/<file>-tracks.ts`, bổ sung nhãn tiếng Việt/Anh thân thiện trong `lib/humanize-detection.ts`.
4. Gắn `video: r2Video("<file>")` và `image: "/demo/<file>.webp"` trong `content/use-cases.ts`, khai báo track tải lười trong `content/tracks.ts` (không import track thẳng vào `use-cases.ts`, sẽ làm nặng trang chủ), vẽ giao diện riêng trong `components/site/scenario-ar-overlay.tsx` và khai báo ở `AR_SCENES` (`use-case-scene.tsx`), hoặc chọn chế độ có sẵn trong `components/site/scenario-surface-overlay.tsx` và widget chuyên môn trong `components/site/scenario-domain-widgets.tsx`.
5. Build tĩnh, kiểm tra trực quan trên `http://localhost:4322` và chạy test trước khi chờ lệnh push từ anh.
