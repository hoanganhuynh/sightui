import type { ComponentTranslation } from "@/content/i18n/components-vi"

export const PANEL_COMPONENTS_VI: Record<string, ComponentTranslation> = {
  "phase-steps": {
    title: "Thanh các bước (Phase Steps)",
    summary: "Cho biết camera đang làm tới đâu: đang nhìn, đã thấy, nên làm gì. Dạng thanh đầy đủ hoặc viên nhỏ.",
    whenToUse: [
      "Quy trình có hai đến năm bước rõ ràng.",
    ],
    whenNotToUse: [
      "Danh sách dài; hãy dùng Step Checklist.",
    ],
    props: {
      steps: "Các bước có tên, kèm dòng nhỏ, chi tiết, icon và màu tuỳ chọn.",
      current: "Id của bước đang chạy.",
      onSelect: "Cho phép bấm để nhảy tới bước.",
      variant: "Hiện mọi bước thành hàng, hoặc chỉ bước hiện tại.",
      label: "Tên danh sách cho trình đọc màn hình.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Bước đang chạy được đánh dấu bằng aria-current.",
      "Các bước chỉ là nút khi có onSelect.",
    ],
  },
  "stat-strip": {
    title: "Dải số liệu (Stat Strip)",
    summary: "Một hàng số to, dễ đọc dưới khung camera, có thể kèm thang vạch. Trên điện thoại tự xếp thành hai cột.",
    whenToUse: [
      "Hai đến năm con số cần đọc trong lúc xem.",
    ],
    whenNotToUse: [
      "Xu hướng theo thời gian; hãy dùng biểu đồ.",
    ],
    props: {
      items: "Tên và giá trị, kèm chi tiết, icon, màu và tiến độ 0 đến 1 tuỳ chọn.",
      label: "Tên nhóm cho trình đọc màn hình.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Dựng bằng danh sách mô tả nên mỗi số được đọc cùng tên.",
      "Chữ số đều bề rộng nên không nhảy khi đổi.",
    ],
  },
  "insight-card": {
    title: "Thẻ gợi ý của AI (Insight Card)",
    summary: "Một điều hữu ích AI vừa nhận ra, trong thẻ kính có ánh sáng mềm chạy quanh viền.",
    whenToUse: [
      "Câu hữu ích nhất trên màn hình.",
      "Cho thấy AI vẫn đang xử lý.",
    ],
    whenNotToUse: [
      "Báo động; ánh sáng này thân thiện, không gấp gáp.",
      "Nhiều hơn một thẻ trên một màn hình.",
    ],
    props: {
      title: "Tiêu đề ngắn.",
      children: "Nội dung gợi ý.",
      status: "Khi thinking, chữ được ẩn và hiện trạng thái chờ.",
      icon: "Thay cho icon lấp lánh.",
      badge: "Nhãn nhỏ cạnh tiêu đề.",
      actions: "Các nút ở dưới.",
      labels: "Chữ cho trạng thái chờ.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Nội dung mới được đọc nhẹ nhàng, trạng thái chờ được đánh dấu bận.",
      "Ánh sáng đứng yên khi bật giảm chuyển động.",
    ],
  },
  "step-checklist": {
    title: "Danh sách bước (Step Checklist)",
    summary: "Các bước tự đánh dấu xong khi camera thấy đã làm, bước hiện tại nổi rõ.",
    whenToUse: [
      "Sửa máy, nấu ăn, đóng gói, kiểm tra an toàn.",
    ],
    whenNotToUse: [
      "Chỉ hai ba giai đoạn; hãy dùng Phase Steps.",
    ],
    props: {
      title: "Tên công việc.",
      steps: "Các bước với trạng thái: todo, current, done hoặc problem.",
      onToggle: "Cho phép tự đánh dấu bằng tay.",
      labels: "Chữ cho bốn trạng thái.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Mỗi trạng thái đều có chữ, không chỉ dựa vào màu.",
      "Khi có onToggle, mỗi bước là một ô đánh dấu thật.",
    ],
  },
  "mini-map": {
    title: "Bản đồ nhỏ (Mini Map)",
    summary: "Mặt bằng nhỏ có các khu, đường đã đi, đường sắp tới và dấu cho biết đang nhìn hướng nào.",
    whenToUse: [
      "Đặt cạnh hình từ robot, drone hoặc người đi bộ.",
    ],
    whenNotToUse: [
      "Khi cần thấy mức độ và chiều cao; hãy dùng Bản đồ hiện trường 3D.",
    ],
    props: {
      label: "Tên nơi này, cho trình đọc màn hình.",
      zones: "Các khu hình chữ nhật, kèm tên và màu tuỳ chọn.",
      path: "Đường đã đi.",
      route: "Đường sắp đi, vẽ nét đứt.",
      markers: "Robot, người, xe hoặc ghim, kèm hướng tuỳ chọn.",
      aspect: "Chiều rộng chia chiều cao của mặt bằng.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Bản đồ có phần chữ mô tả các khu và dấu.",
    ],
  },
  "person-card": {
    title: "Thẻ nhân viên (Person Card)",
    summary: "Hiện nhân viên đã được hệ thống của bạn xác nhận: ảnh, tên, vai trò, ca làm và dấu đã xác minh.",
    whenToUse: [
      "Nhân viên trong ca tại cổng, công trường hay quầy.",
    ],
    whenNotToUse: [
      "Nêu tên khách hàng, khách ghé hay người qua đường.",
      "Bất kỳ loại danh sách theo dõi nào.",
    ],
    props: {
      name: "Tên lấy từ hệ thống nhân sự.",
      role: "Vai trò hoặc vị trí.",
      photo: "Địa chỉ ảnh. Không có ảnh thì hiện chữ viết tắt.",
      verified: "Hệ thống của bạn đã xác nhận người này.",
      facts: "Thông tin ngắn như mã nhân viên, ca làm.",
      action: "Một nút hoặc liên kết.",
      variant: "Thẻ đứng hoặc hàng gọn.",
      labels: "Chữ cho hai trạng thái.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Trạng thái xác minh được viết bằng chữ, không chỉ vẽ icon.",
      "Ảnh lỗi sẽ được thay bằng chữ viết tắt.",
    ],
    notes: [
      "SightUI không nhận diện khuôn mặt. Thẻ chỉ hiện kết quả hệ thống của bạn đã xác nhận.",
    ],
  },
  "direction-dial": {
    title: "Mặt chỉ hướng (Direction Dial)",
    summary: "Mặt đồng hồ nửa vòng cho biết cần nhìn hướng nào và gần hay xa.",
    whenToUse: [
      "Những thứ ngoài khung hình: tiếng còi, xe phía sau, người gọi bên trái.",
    ],
    whenNotToUse: [
      "Vị trí chính xác; hãy dùng Mini Map hoặc Cảnh lái xe 3D.",
    ],
    props: {
      targets: "Những thứ cần chỉ: tên, hướng tính bằng độ, khoảng cách 0 đến 1.",
      label: "Tên mặt chỉ hướng cho trình đọc màn hình.",
      span: "Tổng góc hiển thị, tính bằng độ.",
      labels: "Chữ trên mặt chỉ hướng.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Hướng cũng được viết thành chữ, ví dụ bên trái, phía trước.",
    ],
  },
}
