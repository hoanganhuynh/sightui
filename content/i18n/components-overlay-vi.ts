import type { ComponentTranslation } from "@/content/i18n/components-vi"

export const OVERLAY_COMPONENTS_VI: Record<string, ComponentTranslation> = {
  "ar-layer": {
    title: "Lớp nhãn trên hình (AR Layer)",
    summary: "Lớp trong suốt giữ nhãn, đường dẫn và dấu luôn dính đúng chỗ trên hình, dù hình to nhỏ hay bị cắt.",
    whenToUse: [
      "Mỗi khi cần vẽ gì đó lên ảnh, video hay camera trực tiếp.",
      "Tự vẽ dấu riêng bằng ArSheet, ArStroke và useArLayer.",
    ],
    whenNotToUse: [
      "Khi chỉ cần khung quanh vật; Detection Overlay đã làm việc đó.",
    ],
    props: {
      media: "Ref tới ảnh hoặc video nằm bên dưới.",
      detections: "Danh sách vật để các dấu bám theo id.",
      fit: "Giống giá trị object-fit của hình.",
      children: "Các dấu cần vẽ.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-callout": {
    title: "Nhãn chỉ điểm (AR Callout)",
    summary: "Thẻ kính nhỏ nối với điểm cần chỉ bằng đường gấp 45°. Tự chọn bên còn trống, không che vật đang chỉ.",
    whenToUse: [
      "Ghi tên linh kiện, lỗi hay giá ngay tại chỗ.",
      "Một hai điều đáng nói trên khung hình.",
    ],
    whenNotToUse: [
      "Quá ba nhãn cùng lúc; người xem sẽ rối.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      at: "Id của vật cần bám theo, hoặc một điểm cố định từ 0 đến 1.",
      title: "Chữ chính, nên thật ngắn.",
      detail: "Dòng phụ nhẹ hơn.",
      icon: "Icon nhỏ trước chữ.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
      side: "Bên ưu tiên. Tự chuyển bên khi không đủ chỗ.",
      gap: "Khoảng cách tới điểm, tính bằng pixel.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-marker": {
    title: "Dấu đánh dấu (AR Marker)",
    summary: "Đánh dấu một chỗ: vòng quanh chi tiết, đĩa nằm trên mặt đất, hoặc ghim đứng tại đó.",
    whenToUse: [
      "Chỉ đúng chỗ cần bấm, vặn hoặc đứng.",
      "Theo người hoặc vật mà không cần vẽ khung.",
    ],
    whenNotToUse: [
      "Khi cần có chữ; hãy dùng AR Callout.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      at: "Id của vật cần bám theo, hoặc một điểm cố định từ 0 đến 1.",
      kind: "Kiểu dấu.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
      scale: "Độ lớn so với mặc định.",
      pulse: "Nhịp sáng nhẹ để dễ thấy.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-path": {
    title: "Đường dẫn trên hình (AR Path)",
    summary: "Làn sáng nằm trên mặt đất theo phối cảnh, hoặc vệt mảnh cho thấy vật đã đi qua đâu.",
    whenToUse: [
      "Chỉ đường đi bộ hoặc lái xe trên hình trực tiếp.",
      "Đường đi của bóng, bàn tay hay robot.",
    ],
    whenNotToUse: [
      "Khi lộ trình đi khắp toà nhà; hãy dùng Mini Map hoặc 3D Site Map.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      points: "Các điểm từ 0 đến 1, điểm gần nhất đứng trước.",
      variant: "Làn rộng trên mặt đất, hoặc vệt mảnh.",
      width: "Bề rộng làn ở hai đầu, tính theo tỉ lệ hình.",
      progress: "Vẽ bao nhiêu phần đường, 0 đến 1.",
      chevrons: "Mũi tên chạy dọc làn.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-measure": {
    title: "Thước đo trên hình (AR Measure)",
    summary: "Đường đo giữa hai điểm, có vạch hai đầu và số đo ở giữa.",
    whenToUse: [
      "Độ dài vết xước, bề rộng khe, chiều cao kệ.",
    ],
    whenNotToUse: [
      "Khi model không đo được. Đừng tự đặt ra con số.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      from: "Đầu thứ nhất.",
      to: "Đầu thứ hai.",
      label: "Số đo kèm đơn vị.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-cuboid": {
    title: "Khối hộp quanh vật (AR Cuboid)",
    summary: "Biến khung phẳng thành khối hộp trong suốt, nghiêng đúng về điểm tụ.",
    whenToUse: [
      "Xe cộ, kiện hàng, pallet khi cần thấy chiều sâu.",
    ],
    whenNotToUse: [
      "Người và khuôn mặt; hãy dùng dấu nằm trên đất.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      at: "Id của vật cần bám theo, hoặc một điểm cố định từ 0 đến 1.",
      vanish: "Điểm tụ của khung cảnh, 0 đến 1.",
      depth: "Mặt sau lùi về điểm tụ bao nhiêu.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-loupe": {
    title: "Kính phóng to (AR Loupe)",
    summary: "Phóng to một chi tiết nhỏ từ chính hình đó vào ống kính tròn ở góc, có đường nối về chỗ gốc.",
    whenToUse: [
      "Vết nứt, chữ nhỏ, tem niêm phong, mối hàn.",
      "Để người xem tự kiểm chứng bằng mắt.",
    ],
    whenNotToUse: [
      "Hình độ phân giải thấp, phóng lên chỉ thấy nhoè.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      at: "Id của vật cần bám theo, hoặc một điểm cố định từ 0 đến 1.",
      label: "Chữ dưới ống kính.",
      dock: "Góc đặt ống kính.",
      size: "Bề rộng ống kính, tính bằng pixel.",
      padding: "Phần hình chừa thêm quanh chi tiết, theo tỉ lệ.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-pose": {
    title: "Khung xương và góc khớp (AR Pose)",
    summary: "Vẽ khớp cơ thể thành khung xương mảnh, kèm cung góc tự đổi sang màu hổ phách khi lệch khỏi khoảng tốt.",
    whenToUse: [
      "Vật lý trị liệu, tập gym, kỹ thuật thể thao, tư thế ngồi.",
      "Đi cùng Cơ thể 3D: khung xương trên video, nhóm cơ trên mô hình.",
    ],
    whenNotToUse: [
      "Để nhận diện danh tính.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      at: "Id của người có keypoints. Bỏ trống để vẽ tất cả.",
      bones: "Các cặp tên khớp cần nối.",
      angles: "Khớp cần đo góc, kèm khoảng tốt và nhãn tuỳ chọn.",
      minConfidence: "Khớp dưới mức này sẽ không vẽ.",
      tone: "Màu của dấu. Chỉ dùng warn và critical khi cần người xem hành động.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
  "ar-heat": {
    title: "Lớp nhiệt trên hình (AR Heat)",
    summary: "Lớp màu nhiệt mềm phủ lên hình: nhiệt độ, độ đông, độ ẩm hay áp lực.",
    whenToUse: [
      "Điểm nóng trên máy, tấm pin, chỗ rò rỉ sau tường.",
      "Chỗ người đứng trong góc camera cố định.",
    ],
    whenNotToUse: [
      "Khi cần nhìn từ trên xuống với vị trí rõ; hãy dùng Bản đồ nhiệt 3D.",
      "Cần nằm trong một ArLayer.",
    ],
    props: {
      points: "Các điểm có vị trí, giá trị 0 đến 1 và bán kính tuỳ chọn.",
      opacity: "Độ đậm của màu phủ lên hình.",
      legend: "Chữ cho hai đầu thang màu.",
      className: "Class CSS thêm cho phần tử ngoài cùng.",
    },
    accessibility: [
      "Các dấu được ẩn với trình đọc màn hình, nhãn là chữ thật. Phần quan trọng hãy viết cả trong trang.",
      "Chuyển động dừng lại khi bật giảm chuyển động.",
    ],
  },
}
