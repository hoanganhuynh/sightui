# SightUI bản miễn phí: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 11 mục miễn phí cài được bằng shadcn CLI, kèm web giới thiệu sạch kiểu 10 trang tham khảo có hero chuyển nhanh 5 bối cảnh Camera AI đa lĩnh vực, demo sống theo ngành, và `llms.txt` đánh chỉ mục theo bài toán cho agent.

**Scope Boundary:** SightUI chỉ làm lớp UI quanh camera và đầu ra AI nhìn thấy; không làm báo cáo phân tích, biểu đồ thống kê hay dashboard BI.

**Architecture:** Một dự án Next.js xuất ra web tĩnh. Source component nằm trong `registry/sightui/`, web import thẳng từ đó, `shadcn build` đóng gói cùng source ấy vào `public/r/`. Toán toạ độ và bộ đọc dữ liệu là hàm thuần, tách khỏi React.

**Tech Stack:** Next.js (App Router, `output: "export"`), React 19, TypeScript, Tailwind v4, shadcn CLI, Vitest 5 (node và Chromium thật), Playwright, npm.

**Spec:** `docs/2026-12-24-sightui-design.md`

**Ngoài kế hoạch này:** `/screens`, `/pricing`, đặt trước, thanh toán, mọi component Pro, mua tên miền, đưa lên mạng.

## Global Constraints

- Node 22.12 trở lên (Vitest 5 yêu cầu). Dùng `npm`; máy này không có pnpm.
- Component trong registry chỉ phụ thuộc `react` và `cn` từ `@/lib/utils`. Không thêm thư viện khác.
- File registry import nhau qua `@/registry/sightui/{ui,lib,hooks}/...`. Trong `registry.json`, `registryDependencies` phải ghi `@sightui/<tên>`; tên trần sẽ bị hiểu là component của shadcn.
- Chữ trên giao diện là tiếng Anh. Mọi chữ người dùng cuối nhìn thấy đều thay được qua prop.
- Màu (tối / sáng): nền `#121212` / `#FFFFFF`; thẻ `#1A1A1A` / `#F7F7F7`; chữ `#EDEDED` / `#171717`; chữ phụ `#A1A1A1` / `#666666`; nguy cấp `#F87171` / `#DC2626`; cảnh báo `#FBBF24` / `#B45309`; bình thường `#4ADE80` / `#15803D`; đang chọn `#60A5FA` / `#2563EB`.
- Font Inter. Tiêu đề 52/56px, đậm 500, -0.03em; điện thoại 36px. Nội dung 15px, chữ phụ 13px. Số thay đổi dùng `tabular-nums`.
- Nút bo tròn cao 36px, vùng chạm 44px trên điện thoại. Thẻ bo 20px, ô video bo 12px.
- Chuyển động vào 200ms, ra 140ms; tắt khi `prefers-reduced-motion`. Khung nhận diện không có hiệu ứng.
- Trạng thái luôn có chữ hoặc hình đi kèm màu. WCAG 2.1 AA. Dùng được hết bằng bàn phím.
- Cấm: xanh neon, vạch quét, chữ nhấp nháy, viền phát sáng; logo, lời khen, số liệu người dùng không có thật.
- Cấm: nhận danh tính khuôn mặt; giao diện ngắm bắn hay chọn mục tiêu; gọi component là thiết bị an toàn.
- Commit cục bộ sau mỗi task, **không** ghi công Claude trong commit. Không push, không deploy, không mua gì khi chưa được đồng ý.

## Review Focus

1. **Model mất dấu khuôn mặt trong vài khung hình.** Lớp che phải giữ nguyên, không để lộ mặt. (Task 5)
2. **Nhầm toạ độ pixel với toạ độ 0–1.** `result.summary()` của YOLO mặc định trả pixel. Phải báo lỗi nói rõ cách sửa, không vẽ sai. (Task 2)
3. **Loại vật thể mới xuất hiện khi đang lọc.** Phải hiện ra, không bị ẩn âm thầm. (Task 1, 6)
4. **Robot mất kết nối khi đang chờ duyệt.** Không cho bấm duyệt, nhưng nút dừng vẫn bấm được. (Task 11)
5. **Sự kiện mới đến khi người trực đang đọc sự kiện cũ.** Danh sách không được nhảy. (Task 8)

## Cấu trúc file

```
registry.json                         danh mục registry
registry/sightui/
  lib/sightui.ts                      kiểu dữ liệu, toán toạ độ, lọc
  lib/sightui-adapters.ts             đọc JSON của YOLO, Supervision
  hooks/use-video-detections.ts       khớp nhận diện với video
  ui/<component>.tsx                  mỗi component một file
content/site.ts                       tên, địa chỉ, menu
content/components.ts                 nội dung tài liệu, nguồn duy nhất
demos/<component>.tsx                 demo và bảng chỉnh
app/                                  các trang
components/site/                      phần khung của web
scripts/make-fixture.sh               tạo clip thử
scripts/smoke-install.sh              cài thử vào dự án trống
scripts/build-agent-docs.ts           sinh llms.txt và .md
tests/unit  tests/browser  tests/site
```

---

### Task 1: Khung dự án và lõi `core`

**Files:**
- Create: dự án Next.js tại `sightui/`, `vitest.config.ts`, `registry/sightui/lib/sightui.ts`
- Test: `tests/unit/sightui.test.ts`

**Interfaces, Produces:** các kiểu `Point`, `Keypoint`, `Detection` (chuẩn bị sẵn `polygon?` và `keypoints?` cho pha sau, đợt 1 vẽ `box`), `DetectionFrame`, `CameraEvent`, `Evidence`, `VisionAnswerData` đúng như mục 6 của bản thiết kế, cùng với:

```ts
type Size = { width: number; height: number }
type Rect = Size & { x: number; y: number }
type Fit = "contain" | "cover" | "fill"
type DetectionFilter = { hidden: string[]; minConfidence: number }

fitRect(media: Size, view: Size, fit: Fit): Rect | null
boxToView(box: Detection["box"], frame: Rect): Rect
frameAt(frames: DetectionFrame[], time: number, maxAge: number): DetectionFrame | null
filterDetections(detections: Detection[], filter: DetectionFilter): Detection[]
labelCounts(detections: Detection[]): { label: string; count: number }[]
```

Bộ lọc lưu danh sách **bị ẩn**, không lưu danh sách được hiện, để loại mới xuất hiện luôn nhìn thấy.

- [ ] **Step 1: Dựng khung.** `git init`, rồi `npx create-next-app@latest . --yes`. Nếu nó từ chối vì có thư mục `docs/`, dựng ở thư mục tạm rồi chép vào. Chạy `npx shadcn@latest init -y -d`. Đặt `output: "export"` và `images.unoptimized: true`.
- [ ] **Step 2: Cài kiểm thử.** `npm i -D vitest @vitejs/plugin-react @vitest/browser-playwright vitest-browser-react @playwright/test @axe-core/playwright serve`, rồi `npx playwright install chromium`. `vitest.config.ts` có hai project: `unit` (node, `tests/unit/**`) và `browser` (chromium, `tests/browser/**`), cùng alias `@`. Script: `test` chạy cả hai, `test:unit` chỉ chạy `unit`.
- [ ] **Step 3: Viết test trước.**

```ts
const V = { width: 800, height: 800 }, M = { width: 1920, height: 1080 }

test("contain leaves bars", () => {
  const r = fitRect(M, V, "contain")!
  expect(r.x).toBeCloseTo(0); expect(r.y).toBeCloseTo(175)
  expect(r.width).toBeCloseTo(800); expect(r.height).toBeCloseTo(450)
})
test("cover crops the sides", () => {
  const r = fitRect(M, V, "cover")!
  expect(r.x).toBeCloseTo(-311.11, 1); expect(r.width).toBeCloseTo(1422.22, 1)
})
test("unknown media size gives null, not NaN", () => {
  expect(fitRect({ width: 0, height: 0 }, V, "contain")).toBeNull()
})
test("box maps into the visible frame", () => {
  const r = boxToView([0.5, 0.5, 0.1, 0.2], { x: 0, y: 175, width: 800, height: 450 })
  expect(r.x).toBeCloseTo(400); expect(r.y).toBeCloseTo(400)
  expect(r.width).toBeCloseTo(80); expect(r.height).toBeCloseTo(90)
})
test("frameAt takes the latest past frame within maxAge", () => {
  const f = [0, 0.1, 0.2, 2].map((time) => ({ time, detections: [] }))
  expect(frameAt(f, 0.15, 0.5)?.time).toBe(0.1)
  expect(frameAt(f, 0.9, 0.5)).toBeNull()
  expect(frameAt(f, -1, 0.5)).toBeNull()
  expect(frameAt([], 1, 0.5)).toBeNull()
})
test("a label that was never hidden stays visible", () => {
  const d = (label: string, confidence: number): Detection => ({ label, confidence, box: [0, 0, 1, 1] })
  const out = filterDetections([d("car", 0.9), d("person", 0.5), d("dog", 0.49)], { hidden: ["car"], minConfidence: 0.5 })
  expect(out.map((x) => x.label)).toEqual(["person"])
})
test("labelCounts sorts by count, then name", () => {
  const d = (label: string): Detection => ({ label, confidence: 1, box: [0, 0, 1, 1] })
  expect(labelCounts([d("car"), d("bus"), d("car"), d("ant")])).toEqual([
    { label: "car", count: 2 }, { label: "ant", count: 1 }, { label: "bus", count: 1 },
  ])
})
```

- [ ] **Step 4:** `npm run test:unit`. Expected: FAIL, chưa có module.
- [ ] **Step 5:** Viết `sightui.ts`. `frameAt` tìm nhị phân vì được gọi mỗi khung hình.
- [ ] **Step 6:** `npm run test:unit`. Expected: PASS.
- [ ] **Step 7:** Commit `feat: project scaffold and detection core`.

---

### Task 2: `adapters`

**Files:** Create `registry/sightui/lib/sightui-adapters.ts`; Test `tests/unit/adapters.test.ts`

**Interfaces**
- Consumes: `Detection`, `DetectionFrame` từ Task 1.
- Produces:

```ts
class DetectionFormatError extends Error { path: string }
fromUltralytics(rows: unknown, opts: Size | { normalized: true }): Detection[]
fromSupervision(rows: unknown, opts: Size & {
  fps: number
  frameKey?: string                      // "frame_index"
  classNames?: Record<number, string>
  defaultConfidence?: number
}): DetectionFrame[]
```

Tên trường lấy từ source hiện hành. YOLO `result.summary()`: `name`, `class`, `confidence`, `box.{x1,y1,x2,y2}` (khung xoay có tới `x4,y4`), `track_id`. Supervision `JSONSink`: `x_min`, `y_min`, `x_max`, `y_max`, `class_id`, `confidence`, `tracker_id`, cùng trường tự thêm như `class_name`, `frame_index`.

- [ ] **Step 1: Viết test trước.**

```ts
const HD = { width: 1920, height: 1080 }
const yolo = (box: object, extra = {}) => ({ name: "car", class: 2, confidence: 0.91, box, ...extra })
const sv = (extra = {}) => ({ x_min: 192, y_min: 108, x_max: 384, y_max: 216, class_id: 2,
  confidence: 0.91, tracker_id: 7, class_name: "car", frame_index: 50, ...extra })

test("ultralytics pixels", () => {
  expect(fromUltralytics([yolo({ x1: 192, y1: 108, x2: 384, y2: 216 }, { track_id: 7 })], HD))
    .toEqual([{ id: "7", label: "car", confidence: 0.91, box: [0.1, 0.1, 0.1, 0.1].map((n) => expect.closeTo(n, 5)) }])
})
test("rotated box becomes its bounding box", () => {
  const box = { x1: 100, y1: 50, x2: 200, y2: 50, x3: 200, y3: 150, x4: 100, y4: 150 }
  expect(fromUltralytics([yolo(box)], { width: 1000, height: 500 })[0].box)
    .toEqual([0.1, 0.1, 0.1, 0.2].map((n) => expect.closeTo(n, 5)))
})
test("box outside the frame is clamped", () => {
  expect(fromUltralytics([yolo({ x1: -96, y1: 0, x2: 96, y2: 108 })], HD)[0].box)
    .toEqual([0, 0, 0.05, 0.1].map((n) => expect.closeTo(n, 5)))
})
test("pixels passed as normalized explain the fix", () => {
  expect(() => fromUltralytics([yolo({ x1: 192, y1: 108, x2: 384, y2: 216 })], { normalized: true }))
    .toThrow(/look like pixels.*pass width and height/i)
})
test("normalized passed as pixels explain the fix", () => {
  expect(() => fromUltralytics([yolo({ x1: 0.1, y1: 0.1, x2: 0.2, y2: 0.2 })], HD))
    .toThrow(/already normalized.*normalized: true/i)
})
test("bad value names its path", () => {
  const good = yolo({ x1: 1, y1: 1, x2: 9, y2: 9 })
  expect(() => fromUltralytics([good, yolo({ x1: "abc", y1: 1, x2: 9, y2: 9 })], HD))
    .toThrow('rows[1].box.x1: expected a number, got "abc"')
})
test("supervision rows group into timed frames", () => {
  const out = fromSupervision([sv(), sv({ frame_index: 25 }), sv({ tracker_id: "" })], { ...HD, fps: 25 })
  expect(out.map((f) => [f.time, f.detections.length])).toEqual([[1, 1], [2, 2]])
  expect(out[1].detections[1].id).toBeUndefined()
})
test("supervision without a class name or confidence asks for the option", () => {
  expect(() => fromSupervision([sv({ class_name: undefined })], { ...HD, fps: 25 })).toThrow(/classNames/)
  expect(() => fromSupervision([sv({ confidence: "" })], { ...HD, fps: 25 })).toThrow(/defaultConfidence/)
})
```

- [ ] **Step 2:** `npm run test:unit`. Expected: FAIL.
- [ ] **Step 3:** Viết adapters. Khung có chiều rộng hoặc cao bằng 0 sau khi cắt thì bỏ. Đầu vào không phải mảng thì báo `rows: expected an array`.
- [ ] **Step 4:** `npm run test:unit`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: YOLO and Supervision adapters`.

---

### Task 3: `detection-overlay`

**Files:** Create `scripts/make-fixture.sh`, `public/demo/fixture.{webm,mp4}`, `registry/sightui/hooks/use-video-detections.ts`, `registry/sightui/ui/detection-overlay.tsx`; Test `tests/browser/detection-overlay.test.tsx`

**Interfaces**
- Consumes: `fitRect`, `boxToView`, `frameAt` từ Task 1.
- Produces:

```ts
useVideoDetections(
  video: RefObject<HTMLVideoElement | null>,
  source: { mode: "recorded"; frames: DetectionFrame[] } | { mode: "live"; frame: DetectionFrame | null },
  options?: { staleAfterMs?: number }    // 500
): Detection[]

<DetectionOverlay
  media={RefObject<HTMLVideoElement | HTMLImageElement | null>}
  detections={Detection[]}
  fit?="contain" frameStyle?="box" | "corners" strokeWidth?=1.5
  showLabel?=true showConfidence?=true lowConfidence?=0.5
  selectedId?: string | null  onSelect?: (d: Detection) => void
  labels?: Record<string, string>  className? />
```

Mỗi khung là `g[data-detection]` có `rect`; khung dưới `lowConfidence` là nét đứt và có `data-low`. Khung đang chọn đổi sang bốn góc. Chỉ vật thể có `id` mới chọn được, vì không có `id` thì lựa chọn sẽ nhảy sang vật khác.

- [ ] **Step 1: Tạo clip thử** 1280×720, 6 giây, 25 hình/giây: ô trắng 128×72 chạy ngang, toạ độ chuẩn `[0.1 + 0.1t, 0.4, 0.1, 0.1]`. Lệnh đã chạy thử và khớp từng pixel:

```bash
SRC="-f lavfi -i color=c=0x404040:s=1280x720:r=25:d=6 -f lavfi -i color=c=white:s=128x72:r=25:d=6"
F="[0][1]overlay=x='128+128*t':y=288"
ffmpeg -y $SRC -filter_complex "$F" -c:v libvpx-vp9 -crf 30 -b:v 0 -g 25 -an public/demo/fixture.webm
ffmpeg -y $SRC -filter_complex "$F" -c:v libx264 -pix_fmt yuv420p -g 25 -movflags +faststart -an public/demo/fixture.mp4
```

Script chạy bằng `bash` (zsh không tự tách `$SRC`). Test dùng bản `.webm`, vì Chromium của Playwright không có H.264.

- [ ] **Step 2: Viết test trước**, trong khung 800×800, tua tới giây 3:

| Test | Kết quả phải đúng |
|---|---|
| `contain` | rect `320, 355, 80, 45`, sai số 1px |
| `cover` | rect `257.8, 320, 142.2, 80`, sai số 1px |
| khớp hình thật | ẩn overlay, chụp ảnh, tìm vùng trắng; lệch rect không quá 2px |
| đổi khung từ 800×800 sang 400×400 | rect thành `160, 177.5, 40, 22.5` |
| tua từ giây 3 về giây 1 khi đang dừng | rect cập nhật, không cần bấm phát |
| video chưa có kích thước | không có `rect` nào, không có `NaN` trong DOM |
| trực tiếp, khung cuối đến cách đây 600ms | không còn khung nào |
| Tab tới một khung rồi Enter | `onSelect` nhận đúng vật thể |
| vật thể không có `id` | không nhận tiêu điểm bàn phím |

- [ ] **Step 3:** `npx vitest run --project browser`. Expected: FAIL.
- [ ] **Step 4:** Viết hook và component. Hook dùng `requestVideoFrameCallback` (Chrome 83, Safari 15.4, Firefox 132 trở lên), không có thì dùng `requestAnimationFrame`; nghe thêm `seeked`. Chế độ trực tiếp tính độ cũ theo **lúc dữ liệu đến trình duyệt**, vì đồng hồ camera có thể lệch. Overlay theo dõi kích thước bằng `ResizeObserver`.
- [ ] **Step 5:** `npm test`. Expected: PASS.
- [ ] **Step 6:** Commit `feat: detection overlay`.

---

### Task 4: Registry và cài thử

Làm sớm vì đây là giả định rủi ro nhất: source viết ở đây phải chạy được trong dự án của khách.

**Files:** Create `registry.json`, `scripts/smoke-install.sh`; Modify `app/globals.css`, `package.json`

**Interfaces, Produces:** lệnh `npm run registry:build` và `npm run smoke -- <tên...>`. Mỗi task sau tự thêm mục của mình vào `registry.json`.

- [ ] **Step 1:** Viết `registry.json`: tên `sightui`, homepage `https://sightui.dev`, các mục `core` (`registry:lib`), `adapters` (`registry:lib`), `detection-overlay` (`registry:ui`, kèm hook, phụ thuộc `@sightui/core`). `core` mang `cssVars` cho `--sight-critical`, `--sight-warning`, `--sight-ok`, `--sight-active` ở cả hai chế độ, và phần `theme` nối thành `--color-sight-*`.
- [ ] **Step 2:** Viết `smoke-install.sh`: build registry, phục vụ `public/` tại cổng 4321, tạo dự án trống trong thư mục tạm, rồi lần lượt chạy:

```bash
npx create-next-app@latest app --yes
npx shadcn@latest init -y -d
npx shadcn@latest registry add @sightui=http://localhost:4321/r/{name}.json
npx shadcn@latest add @sightui/<tên> --yes
npm run build
```

Trước khi build, script ghi một trang dùng component vừa cài với dữ liệu mẫu. Script tự dừng server và dọn thư mục tạm của chính nó, kể cả khi lỗi.

- [ ] **Step 3:** `npm run smoke -- detection-overlay adapters`. Expected: build thành công; không file nào còn chữ `@/registry/`; `globals.css` có `--sight-critical`.
- [ ] **Step 4:** Nếu import không được đổi đúng, sửa cách đặt thư mục ở đây, trước khi viết các component còn lại.
- [ ] **Step 5:** Commit `feat: registry and install smoke test`.

---

### Task 5: `privacy-mask`

**Files:** Create `registry/sightui/ui/privacy-mask.tsx`; Test `tests/browser/privacy-mask.test.tsx`

**Interfaces, Produces:** `<PrivacyMask media detections fit?="contain" labels?={["face","plate"]} mode?="solid" | "blur" padding?=0.1 holdMs?=1000 />`

Mặc định là `solid`, vì vùng làm mờ có thể đoán ngược được. Khi model mất dấu, giữ lớp che thêm `holdMs`. Có `id` thì khớp theo `id`; không có thì giữ lớp che cũ trừ khi một lớp che mới cùng loại đã chồng lên nó.

- [ ] **Step 1: Viết test trước**, khung 800×800 `contain`, vật thể `[0.4, 0.4, 0.1, 0.1]`:

| Test | Kết quả phải đúng |
|---|---|
| nới lề 10% | lớp che `312, 350.5, 96, 54` |
| nhãn `car` | không bị che |
| mất nhận diện, sau 500ms | lớp che vẫn còn đúng chỗ |
| mất nhận diện, sau 1100ms | lớp che đã gỡ |
| hai khuôn mặt không có `id`, một cái mất | vẫn đủ hai lớp che |
| `solid` | nền đặc hoàn toàn, alpha bằng 1 |
| trình duyệt không có `backdrop-filter` | `blur` chuyển thành che đặc |

- [ ] **Step 2:** Chạy, Expected: FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, Expected: PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: privacy mask`.

---

### Task 6: `class-filter`

**Files:** Create `registry/sightui/ui/class-filter.tsx`; Test `tests/browser/class-filter.test.tsx`

**Interfaces, Produces:** `<ClassFilter classes={{label,count}[]} value={DetectionFilter} onChange={(f) => void} labels? />`. Dùng checkbox và thanh trượt có sẵn của trình duyệt.

- [ ] **Step 1: Viết test trước:** bỏ chọn `car` gọi `onChange` với `hidden: ["car"]`; ẩn hết thì hiện "No classes selected" và nút "Select all" trả `hidden: []`; đang ẩn `car` mà `classes` có thêm `person` thì `person` đang được chọn; mũi tên phải trên thanh trượt tăng ngưỡng 0.05; 20 loại không làm tràn khung rộng 320px.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: class filter`.

---

### Task 7: `camera-tile` và `camera-grid`

**Files:** Create `registry/sightui/ui/camera-tile.tsx`, `registry/sightui/ui/camera-grid.tsx`; Test `tests/browser/camera.test.tsx`

**Interfaces, Produces:**

```ts
type CameraStatus = "loading" | "live" | "recording" | "delayed" | "offline"
<CameraTile name status children timestamp?: string timeZone?="UTC" latencyMs? onRetry? labels? />
<CameraGrid cameras={{ id: string; label: string; content: ReactNode }[]} layout={1 | 4 | 9} labels? />
```

- [ ] **Step 1: Viết test trước.** Tile: năm trạng thái hiện chữ "Connecting", "Live", "Recording", "Delayed 4 s" (với `latencyMs={4000}`), "Offline"; `offline` có nút "Retry" khi truyền `onRetry` và hình cuối bị làm tối; `2026-12-24T01:00:00Z` ở `Asia/Ho_Chi_Minh` hiện `08:00:00` kèm múi giờ. Grid: 3 camera ở lưới 4 còn một ô trống có chữ "No camera"; 12 camera ở lưới 9 hiện "1–9 of 12" và nút trang sau; Enter phóng to, Escape thu lại và trả tiêu điểm về đúng ô; một ô báo lỗi khi vẽ thì các ô khác vẫn chạy.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component; ô lỗi được bọc bằng error boundary. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm hai mục vào `registry.json`, commit `feat: camera tile and grid`.

---

### Task 8: `event-list`

**Files:** Create `registry/sightui/ui/event-list.tsx`; Test `tests/browser/event-list.test.tsx`

**Interfaces, Produces:** `<EventList events={CameraEvent[]} loading? cameraNames? typeLabels? timeZone?="UTC" selectedId? onSelect? emptyMessage?="No events yet" labels? />`

- [ ] **Step 1: Viết test trước:** sắp mới nhất lên đầu; mức độ hiện bằng chữ "Critical", "Warning", "Info"; `loading` hiện khung chờ đúng kích thước; đang cuộn xuống mà có 3 sự kiện mới thì dòng đang đọc không dịch quá 1px và hiện nút "3 new events", bấm vào thì về đầu; đang ở đầu danh sách thì sự kiện mới hiện luôn; ảnh hỏng thì hiện ô thay thế; mũi tên lên xuống đổi dòng, Enter chọn.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: event list`.

---

### Task 9: `vision-answer`

**Files:** Create `registry/sightui/ui/vision-answer.tsx`; Test `tests/browser/vision-answer.test.tsx`

**Interfaces**
- Consumes: `VisionAnswerData`, `Evidence` từ Task 1.
- Produces: `<VisionAnswer state={"idle" | "looking" | "answered" | "error"} data? onAsk={(q: string) => void} onEvidence?={(e: Evidence) => void} onRetry? suggestions?: string[] errorMessage? labels? />`

- [ ] **Step 1: Viết test trước:** Enter gửi câu hỏi đã cắt khoảng trắng, câu trống thì không gửi; `looking` khoá nút gửi và báo cho trình đọc màn hình một lần; bấm bằng chứng ở giây 83 (nhãn "1:23") gọi `onEvidence` đúng mục; `certainty: "unsure"` hiện "Not sure" phía trên câu trả lời; có câu trả lời mà `evidence` rỗng thì hiện "No footage to back this up"; `error` giữ nguyên câu hỏi trong ô nhập; câu trả lời chứa `<b>` hiện ra nguyên chữ.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: vision answer`.

---

### Task 10: `capture-guide`

**Files:** Create `registry/sightui/ui/capture-guide.tsx`; Test `tests/browser/capture-guide.test.tsx`

**Interfaces, Produces:**

```ts
type CaptureHint = "move-closer" | "move-back" | "center" | "hold-still" | "more-light"
<CaptureGuide state={"requesting" | "denied" | "unavailable" | "aligning" | "ready"}
  hint?: CaptureHint shape?="rect" | "square" | "circle" progress?: number
  onRetry? labels? children />
```

- [ ] **Step 1: Viết test trước**, khung 375×667: `aligning` với `move-closer` hiện "Move closer"; `denied` hiện cách bật lại quyền và nút "Try again"; `unavailable` hiện "No camera found"; gợi ý đổi 5 lần trong 500ms thì trình đọc màn hình chỉ nghe gợi ý cuối; `progress={0.6}` có `aria-valuenow="60"`; khung ngang 667×375 không che mất gợi ý; `ready` hiện chữ "Got it", không chỉ đổi màu.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: capture guide`.

---

### Task 11: `machine-status`

**Files:** Create `registry/sightui/ui/machine-status.tsx`; Test `tests/browser/machine-status.test.tsx`

**Interfaces, Produces:**

```ts
type MachineRequest = { id: string; title: string; detail?: string; expiresAt?: string }
<MachineStatus name mode={"auto" | "awaiting" | "manual" | "stopped" | "lost"}
  doing: string next?: string reason?: string request?: MachineRequest
  onApprove?={(id) => void} onDeny?={(id) => void} onStop?={() => void}
  lastSeen?: string battery?: number latencyMs?: number labels? />
```

- [ ] **Step 1: Viết test trước:** `auto` hiện việc đang làm và "Next: …"; `awaiting` hiện yêu cầu, bấm "Approve" gọi `onApprove` với đúng `id` đang hiển thị; yêu cầu quá `expiresAt` thì khoá cả hai nút và hiện "Expired"; `lost` hiện "Connection lost" cùng thời gian từ lần cuối, khoá "Approve", còn nút dừng vẫn bấm được với chữ "Stop (may not reach the machine)"; bấm dừng gọi `onStop` ngay, không hỏi lại, bấm hai lần gọi hai lần; `stopped` hiện lý do.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, commit `feat: machine status`.

---

### Task 12: `glance-cue`

**Files:** Create `registry/sightui/ui/glance-cue.tsx`; Test `tests/browser/glance-cue.test.tsx`

**Interfaces, Produces:**

```ts
type Cue = { id: string; text: string; level: "info" | "caution" | "urgent"
  direction?: "left" | "right" | "ahead" | "behind" }
<GlanceCue cues={Cue[]} infoMs?=4000 cautionMs?=6000 labels? />
```

- [ ] **Step 1: Viết test trước:** mỗi lúc chỉ một tín hiệu; `urgent` thắng `info` dù `info` đến sau; `info` tự tắt sau 4000ms, `urgent` còn đến khi bị gỡ khỏi `cues`; tín hiệu đã tắt không hiện lại khi component vẽ lại; hướng có mũi tên và chữ cho trình đọc màn hình; `urgent` dùng `role="alert"`, còn lại `role="status"`; chữ từ 32px; câu dài hơn 5 từ cảnh báo trong console ở chế độ phát triển.
- [ ] **Step 2:** FAIL. **Step 3:** Viết component. **Step 4:** `npm test`, PASS.
- [ ] **Step 5:** Thêm vào `registry.json`, thêm mục `all` gồm cả 11 mục, commit `feat: glance cue`.

---

### Task 13: Khung web và trang component

**Files:** Create `content/site.ts`, `content/components.ts`, `demos/*.tsx`, `components/site/{header,footer,theme-toggle,demo-frame,copy-button,props-table}.tsx`, `app/components/page.tsx`, `app/components/[slug]/page.tsx`; Modify `app/layout.tsx`, `app/globals.css`; Test `tests/site/components.spec.ts`

**Interfaces, Produces:**

```ts
type Mode = "shared" | "watch" | "aim" | "supervise" | "glance"
type ComponentDoc = { slug: string; title: string; mode: Mode; domains: string[]; summary: string
  whenToUse: string[]; whenNotToUse: string[]
  props: { name: string; type: string; default?: string; description: string }[]
  usage: string; accessibility: string[]; notes?: string[] }
export const components: ComponentDoc[]          // 11 mục

type Control = { name: string; label: string } & (
  | { type: "select"; options: string[]; default: string }
  | { type: "range"; min: number; max: number; step: number; default: number }
  | { type: "toggle"; default: boolean })
type DemoModule = { controls: Control[]; Demo: (p: { values: Record<string, string | number | boolean> }) => ReactNode }
```

- [ ] **Step 1: Viết test trước:** đủ 11 trang mở được và không có lỗi console; mỗi trạng thái bắt buộc ở mục 5 của bản thiết kế có một lựa chọn trong bảng chỉnh; đổi bảng chỉnh thì demo đổi theo; "Copy prompt" chép đúng mẫu dưới đây; ở 375px bảng chỉnh nằm dưới demo và trang không cuộn ngang.

```
Install SightUI <title> in this project:
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/<slug>
Read https://sightui.dev/components/<slug>.md before writing code. Do not guess props.
```

- [ ] **Step 2:** `npx playwright test tests/site/components.spec.ts`. Expected: FAIL.
- [ ] **Step 3:** Viết khung web và 11 demo. Nội dung demo lấy từ bảng 20 ứng dụng và gắn nhãn lĩnh vực áp dụng (`domains`). Menu ở giai đoạn này: Components, Docs. Danh sách bên trái chia theo kiểu nhìn. Demo `detection-overlay` có thêm lựa chọn mật độ 1, 10, 50 khung.
- [ ] **Step 4:** Trang `privacy-mask` mở đầu bằng hai cảnh báo ở mục 9 của bản thiết kế. Trang `machine-status` và `glance-cue` ghi rõ không thay thiết bị an toàn.
- [ ] **Step 5:** Chạy lại, Expected: PASS. Commit `feat: component pages with live demos`.

---

### Task 14: Trang chủ và tài liệu

**Files:** Create `app/docs/page.tsx`, `components/site/{hero,four-modes}.tsx`; Modify `app/page.tsx`; Test `tests/site/home.spec.ts`

- [ ] **Step 1: Viết test trước:** tiêu đề là "UI components for apps that see"; bỏ chọn `car` trong hero thì khung `car` biến mất; kéo ngưỡng làm giảm số khung; có nút tạm dừng video; bật giảm chuyển động thì video không tự chạy; bốn tab Watch, Aim, Supervise, Glance đổi được bằng mũi tên; chỉ video đang trong màn hình mới phát.
- [ ] **Step 2:** Expected: FAIL.
- [ ] **Step 3:** Dựng theo bố cục ở mục 8 của bản thiết kế (giữ style clean từ 10 trang tham khảo). Phần "From alert to evidence" và "Giá" chưa làm, để tới khi mở Pro. Hero mặc định là bối cảnh Watch · CCTV chạy bằng chính `DetectionOverlay` và `ClassFilter`, kèm bộ chuyển nhanh sang 4 bối cảnh còn lại (Aim · Phone, Supervise · Robot, Glance · Car, Glance · Glasses). Trang chủ nêu rõ ranh giới *"Camera AI UI only — bring your own charts for analytics"*. Năm demo chính là năm ứng dụng có dấu ★.
- [ ] **Step 4:** `/docs` có bốn phần: cài đặt, định dạng dữ liệu, nối YOLO và Supervision (kèm đoạn Python xuất JSON), quyền riêng tư.
- [ ] **Step 5:** Expected: PASS. Commit `feat: home and docs`.

**Cần anh quyết trước khi ra mắt, không chặn việc dựng:** clip thật cho hero. Trong lúc dựng dùng clip thử của Task 3. Clip thật phải có giấy phép thương mại, quay từ trên cao, không rõ mặt và biển số.

---

### Task 15: Tài liệu cho agent

**Files:** Create `scripts/build-agent-docs.ts`; Test `tests/unit/agent-docs.test.ts`

**Interfaces**
- Consumes: `components` từ Task 13.
- Produces: `renderComponentMarkdown(doc: ComponentDoc): string`, `renderLlmsTxt(docs: ComponentDoc[]): string`; ghi ra `public/llms.txt` và `public/components/<slug>.md` trước mỗi lần build.

- [ ] **Step 1: Viết test trước:** mỗi file `.md` có lệnh cài, props, "When to use" và "When not to use"; `llms.txt` liên kết đủ 11 file, có mục lục ánh xạ theo lĩnh vực/ý tưởng Camera AI, dưới 6 KB, và có hướng dẫn thêm registry cùng MCP của shadcn; mọi prop trong `content/components.ts` có thật trong source của component tương ứng, và ngược lại.
- [ ] **Step 2:** FAIL. **Step 3:** Viết script, nối vào `prebuild`. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: agent docs`.

---

### Task 16: Cửa kiểm tra cuối

**Files:** Create `tests/site/quality.spec.ts`, `README.md`, `LICENSE` (MIT)

- [ ] **Step 1:** `npm run build`, phục vụ `out/` bằng `serve`, rồi kiểm tra từng trang ở bản sáng và tối, rộng 375px và 1280px:
  - axe không có lỗi mức A hoặc AA;
  - đi hết trang bằng Tab, luôn thấy tiêu điểm;
  - không cuộn ngang, không lỗi console.
- [ ] **Step 2: Tốc độ.** Giả lập 4G chậm (1.6 Mbps, trễ 150ms): nội dung chính của trang chủ hiện trong 2,5 giây. Demo 50 khung khi video chạy: 95% khung hình vẽ trong 20ms. Không đạt thì đổi phần vẽ sang canvas như bản thiết kế đã định, giữ nguyên props.
- [ ] **Step 3: Cài trọn bộ.** `npm run smoke -- all`. Expected: 11 mục cài bằng một lệnh, build thành công.
- [ ] **Step 4: Thử với agent.** Mở một phiên agent mới, chỉ đưa `llms.txt` và một dự án trống, yêu cầu hiện nhận diện YOLO lên video. Đạt khi build được, khung khớp clip thử và không có prop bịa.
- [ ] **Step 5:** Xem lại bằng mắt từng trang so với mục 7 của bản thiết kế và danh sách cấm.
- [ ] **Step 6:** Commit `chore: release checks`. Dừng ở đây, báo anh để quyết việc mua tên miền và đưa lên mạng.

## Thứ tự

1 → 2 → 3 → 4 phải tuần tự. 5 đến 12 độc lập với nhau. 13 → 14 → 15 → 16 tuần tự.
