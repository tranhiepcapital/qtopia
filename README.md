# Sa bàn 3D & Mặt bằng Tầng Qtopia Phước Hải 360°

Ứng dụng web tương tác 3D & toàn cảnh 360° (chạy trực tiếp trên trình duyệt, không cần máy chủ phụ trợ) gồm đầy đủ các tính năng:

- **Sa bàn 3D trên nền bản đồ vệ tinh** (MapLibre GL + Three.js): xoay 360°, chuyển đổi Tổng mặt bằng / Vệ tinh, bật lớp Hạ tầng khu vực, la bàn trực tiếp.
- **Mặt bằng Tầng 3D & Nội thất 3D**: chọn trực tiếp từng tòa (`Q5`, `Q6`, `Q7`) và từng tầng (`T4–T20`, `Mái ★`), cắt tầng 3D, phóng to mã căn, dựng nội thất 3D kèm nhãn phòng và góc nhìn **View Ban Công**.
- **Chọn tầng 2D & Flycam 360°**: chọn tầng nhanh trên ảnh phối cảnh 2D và xoay toàn cảnh 360° hướng Biển / hướng Núi Minh Đạm.
- **Salekit 7 mục & Giỏ hàng tham khảo**: xem tổng quan, vị trí, mặt bằng, tiện ích, chính sách bán hàng & phiếu tính giá (PTG), bộ lọc giỏ hàng và xuất thẻ báo giá ảnh PNG.
- **Tương thích 3 thiết bị**: máy tính (1440×900), máy tính bảng (iPad Gen 10 820×1180), điện thoại (iPhone 15 Pro Max 430×932).

## Chạy cục bộ

```bash
python3 -m http.server 8765
```

Mở trình duyệt tại `http://localhost:8765/`.

## Lưu ý về độ chính xác

Mọi hình ảnh mô phỏng 3D, góc nhìn ban công, diện tích, giỏ hàng và bảng tính giá trong ứng dụng chỉ mang tính chất **tham khảo trực quan** phục vụ nghiên cứu và trải nghiệm. Số liệu chính thức, chính sách bán hàng và pháp lý căn cứ theo tài liệu công bố của chủ đầu tư tại thời điểm giao dịch thực tế.
