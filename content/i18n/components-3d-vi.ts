import type { ComponentTranslation } from "@/content/i18n/components-vi"

export const SCENE_COMPONENTS_VI: Record<string, ComponentTranslation> = {
  "scene-3d": {
    title: "Khung cảnh 3D (3D Stage)",
    summary: "Nền chung cho mọi cảnh 3D: máy quay, kéo để xoay, nhãn gắn vào điểm trong không gian, và tự nghỉ khi không ai nhìn.",
    whenToUse: [
      "Tự dựng cảnh 3D bằng three.js mà vẫn đồng bộ với các cảnh khác.",
      "Gắn nhãn, thẻ, nút HTML thật vào các điểm 3D đang di chuyển.",
    ],
    whenNotToUse: [
      "Khi đã có cảnh dựng sẵn phù hợp: cơ thể, bản đồ nhiệt, hiện trường, lái xe.",
      "Đừng đặt nhiều cảnh 3D trên một trang: trình duyệt giới hạn số cảnh chạy cùng lúc. Trong danh sách hãy dùng ảnh tĩnh.",
    ],
    props: {
      label: "Mô tả cảnh cho trình đọc màn hình.",
      view: "Vị trí máy quay: target, distance, azimuth, elevation, fov và fit (tỉ lệ khung mà khoảng cách này được chọn cho).",
      setup: "Dựng cảnh một lần, trả về frame và dispose. Giữ hàm này ổn định giữa các lần render.",
      turn: "Góc xoay tối đa mỗi bên, tính bằng độ. 180 là xoay trọn vòng.",
      sway: "Độ đung đưa nhẹ khi không ai chạm, tính bằng độ. 0 là đứng yên.",
      hint: "Gợi ý ngắn ở dưới, tự mờ đi khi người xem đã xoay. Truyền chuỗi rỗng để ẩn.",
      fallback: "Hiện ra khi thiết bị không vẽ được 3D.",
      children: "Nội dung đặt đè lên cảnh: bảng, nút hoặc ScenePin của bạn.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Khung vẽ có nhãn chữ kể những gì đang hiện, và xoay được bằng phím mũi tên.",
      "Khi bật giảm chuyển động, cảnh đứng yên và chỉ vẽ lại khi có thay đổi.",
    ],
    notes: [
      "Mọi thứ thêm vào cảnh được tự dọn khi component bị gỡ.",
    ],
  },
  "body-map-3d": {
    title: "Cơ thể 3D (3D Body Map)",
    summary: "Người 3D thật, đứng đúng tư thế camera nhìn thấy. Nhóm cơ đang làm việc sáng lên, khớp có thể gắn ghi chú ngắn.",
    whenToUse: [
      "Hướng dẫn squat, giãn cơ hay cú đánh vợt qua camera điện thoại.",
      "Cho thấy bài tập dùng nhóm cơ nào, mỗi bên làm việc bao nhiêu.",
      "Phát lại động tác bằng cách đưa tư thế mới theo video.",
    ],
    whenNotToUse: [
      "Để chẩn đoán y khoa. Mức tải cơ tính từ một camera chỉ là ước lượng.",
      "Đừng đặt nhiều cảnh 3D trên một trang: trình duyệt giới hạn số cảnh chạy cùng lúc. Trong danh sách hãy dùng ảnh tĩnh.",
    ],
    props: {
      loads: "Nhóm cơ cần sáng, mỗi nhóm có mức tải 0 đến 1. Thêm side để chỉ một bên, isPinned để hiện thẻ.",
      pose: "Tên tư thế có sẵn, hoặc góc khớp tính bằng độ. poseFromKeypoints đổi kết quả model thành góc.",
      joints: "Ghi chú ngắn tại khớp, ví dụ góc gập hoặc lời nhắc chỉnh.",
      facing: "Hướng cơ thể quay về phía người xem.",
      focus: "Cả người, hoặc nhìn gần nửa trên, nửa dưới.",
      accent: "Màu cho tải nhẹ và tải nặng.",
      names: "Tên nhóm cơ của bạn, ví dụ bằng ngôn ngữ khác.",
      label: "Mô tả cảnh cho trình đọc màn hình.",
      hint: "Gợi ý ngắn ở dưới, tự mờ đi khi người xem đã xoay. Truyền chuỗi rỗng để ẩn.",
      meshUrl: "Địa chỉ file cơ thể.",
      children: "Nội dung đặt đè lên cảnh: bảng, nút hoặc ScenePin của bạn.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Khung vẽ có nhãn chữ kể những gì đang hiện, và xoay được bằng phím mũi tên.",
      "Khi bật giảm chuyển động, cảnh đứng yên và chỉ vẽ lại khi có thay đổi.",
    ],
    notes: [
      "Cơ thể lấy từ lưới gốc MakeHuman, giấy phép CC0. File nặng khoảng 190 KB khi nén.",
    ],
  },
  "heat-field-3d": {
    title: "Bản đồ nhiệt 3D (3D Heat Field)",
    summary: "Nơi nào diễn ra nhiều nhất sẽ nổi thành đồi sáng có đường đồng mức, trên sân bóng, sân đấu hay mặt bằng.",
    whenToUse: [
      "Di chuyển của cầu thủ, số lần chạm bóng trên sân.",
      "Nơi khách dừng lại, nơi đám đông tụ lại.",
      "Chuyển giữa hai khoảng thời gian: các ngọn đồi chảy từ hình này sang hình kia.",
    ],
    whenNotToUse: [
      "Khi cần số chính xác. Hãy đặt thêm bảng bên cạnh.",
      "Đừng đặt nhiều cảnh 3D trên một trang: trình duyệt giới hạn số cảnh chạy cùng lúc. Trong danh sách hãy dùng ảnh tĩnh.",
    ],
    props: {
      spots: "Các điểm có vị trí 0 đến 1, giá trị 0 đến 1 và bán kính tuỳ chọn.",
      surface: "Mặt sân có vạch đúng tỉ lệ, hoặc mặt sàn trơn.",
      aspect: "Chiều rộng chia chiều sâu, dùng cho mặt sàn trơn.",
      pins: "Đèn trên cọc đánh dấu từng sự kiện, có thể kèm tên và chi tiết.",
      palette: "Bộ màu có sẵn, hoặc ba màu của bạn.",
      legend: "Chữ cho hai đầu thang màu.",
      label: "Mô tả cảnh cho trình đọc màn hình.",
      hint: "Gợi ý ngắn ở dưới, tự mờ đi khi người xem đã xoay. Truyền chuỗi rỗng để ẩn.",
      view: "Đổi góc máy: target, distance, azimuth, elevation, fov, fit. Máy quay lướt êm tới góc mới.",
      children: "Nội dung đặt đè lên cảnh: bảng, nút hoặc ScenePin của bạn.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Khung vẽ có nhãn chữ kể những gì đang hiện, và xoay được bằng phím mũi tên.",
      "Khi bật giảm chuyển động, cảnh đứng yên và chỉ vẽ lại khi có thay đổi.",
    ],
  },
  "site-map-3d": {
    title: "Bản đồ hiện trường 3D (3D Site Map)",
    summary: "Cả hiện trường thành mô hình 3D: camera nào nhìn tới đâu, chỗ nào mất tín hiệu, sự cố là cột sáng càng nặng càng cao.",
    whenToUse: [
      "Phòng điều khiển cần thấy ngay chỗ nào và nặng đến đâu.",
      "Tính chỗ đặt camera: điểm mù lộ ra ngay.",
      "Theo dõi robot hay xe chạy giữa các kệ hàng, con đường.",
    ],
    whenNotToUse: [
      "Làm bản đồ đo đạc. Các khối chỉ là hình đơn giản, không phải công trình đo thật.",
      "Có quá tám camera trong một cảnh; hãy chọn những camera quan trọng.",
    ],
    props: {
      plan: "Các khối, đường, vạch kẻ (marks) và xe đỗ, người, thùng hàng (things), tính bằng mét. Khối có lift sẽ nằm trên cao, dùng cho tầng trên. cityPlan và rackPlan dựng sẵn giúp bạn. Bỏ trống sẽ ra thành phố mẫu.",
      cameras: "Vị trí, hướng, góc nhìn, tầm xa và trạng thái của tối đa tám camera.",
      incidents: "Sự cố có mức độ 0 đến 1. Cột sáng càng cao là càng nặng.",
      movers: "Vật đang di chuyển kèm đường đã đi. Vị trí mới nhất nằm cuối. Thêm kind để hiện đúng loại xe.",
      selectedId: "Sự cố đang được chọn.",
      onSelect: "Biến nhãn sự cố thành nút bấm.",
      view: "Đổi góc máy: target, distance, azimuth, elevation, fov, fit. Máy quay lướt êm tới góc mới.",
      label: "Mô tả cảnh cho trình đọc màn hình.",
      hint: "Gợi ý ngắn ở dưới, tự mờ đi khi người xem đã xoay. Truyền chuỗi rỗng để ẩn.",
      children: "Nội dung đặt đè lên cảnh: bảng, nút hoặc ScenePin của bạn.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Khung vẽ có nhãn chữ kể những gì đang hiện, và xoay được bằng phím mũi tên.",
      "Khi bật giảm chuyển động, cảnh đứng yên và chỉ vẽ lại khi có thay đổi.",
      "Khi có onSelect, mỗi sự cố là một nút thật có trạng thái đã chọn.",
    ],
  },
  "drive-view-3d": {
    title: "Cảnh lái xe 3D (3D Drive View)",
    summary: "Xe của bạn nhìn từ phía sau cùng mọi thứ camera thấy: ô tô, xe tải, xe máy, người đi bộ là khối 3D gọn gàng, kèm làn đường, lộ trình và vùng rủi ro.",
    whenToUse: [
      "Màn hình xe cần giải thích vì sao xe cảnh báo hay giảm tốc.",
      "Phát lại tình huống suýt va chạm từ camera hành trình.",
      "Điểm mù, xe tạt đầu, khe hẹp và đỗ xe.",
    ],
    whenNotToUse: [
      "Làm màn hình hỗ trợ lái đã được chứng nhận.",
      "Hiển thị trên kính lái khi đang chạy; hãy dùng Glance Cue cho một tin ngắn.",
    ],
    props: {
      objects: "Các phương tiện, người: loại, số mét lệch phải và phía trước, hướng, màu. Tự lướt tới vị trí mới.",
      zones: "Vùng đánh dấu trên mặt đường, ví dụ điểm mù hay ổ gà.",
      lanes: "Số làn, và làn của bạn, đếm từ trái sang.",
      bend: "Độ cong của đường. Số dương là cua phải; 0.004 là cua nhẹ.",
      route: "Lộ trình dự kiến, vẽ thành dải sáng.",
      speed: "Tốc độ km/h. Làm mặt đường chạy dưới xe.",
      isScanning: "Vòng sóng cho thấy camera đang nhìn quanh.",
      view: "Đổi góc máy: target, distance, azimuth, elevation, fov, fit. Máy quay lướt êm tới góc mới.",
      label: "Mô tả cảnh cho trình đọc màn hình.",
      hint: "Gợi ý ngắn ở dưới, tự mờ đi khi người xem đã xoay. Truyền chuỗi rỗng để ẩn.",
      children: "Nội dung đặt đè lên cảnh: bảng, nút hoặc ScenePin của bạn.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Khung vẽ có nhãn chữ kể những gì đang hiện, và xoay được bằng phím mũi tên.",
      "Khi bật giảm chuyển động, cảnh đứng yên và chỉ vẽ lại khi có thay đổi.",
    ],
    notes: [
      "Đây là phần hiển thị, không phải hệ thống an toàn đã chứng nhận.",
    ],
  },
}
