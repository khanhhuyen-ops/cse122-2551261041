# Bài 25 – CSE.TLU Travel

Trang du lịch dùng Bootstrap 6 để giới thiệu Vịnh Hạ Long, Thác Bản Giốc và đỉnh Fansipan. Các thẻ điểm đến xếp thành ba cột trên màn hình rộng và một cột trên điện thoại. Giao diện dùng chế độ sáng hoặc tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex25/
├── README.md
├── index.html
├── assets/
│   ├── ex25-desktop.png
│   └── ex25-mobile-dark.png
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── js/
    └── script.js
```

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, chạy lệnh sau trong PowerShell từ thư mục `ex25`.

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JavaScript của Bootstrap từ jsDelivr.

Ở chiều rộng 375 px, mở menu và chọn **Điểm đến** để đóng menu và chuyển tới danh sách điểm đến. Bạn có thể bấm `Esc` để đóng menu.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![CSE.TLU Travel trên máy tính ở chế độ sáng](assets/ex25-desktop.png)

### Điện thoại ở chế độ tối

![CSE.TLU Travel trên điện thoại ở chế độ tối](assets/ex25-mobile-dark.png)
