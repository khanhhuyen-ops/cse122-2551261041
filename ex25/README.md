# Bài 25 – CSE.TLU Travel

Trang du lịch dùng Bootstrap 6.0.0-alpha.2 để giới thiệu Vịnh Hạ Long, Thác Bản Giốc và đỉnh Fansipan. Khối mở đầu có nền trắng theo đề bài. Nền trang và các thẻ điểm đến theo chế độ màu của thiết bị.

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

## Các lớp Bootstrap trong bài

Navbar dùng `lg:navbar-expand` với Drawer. Lưới `row g-7` và `md:col-4` có khoảng cách 24 px và xếp ba cột từ 768 px.

Khối mở đầu dùng `fs-3xl` cho tiêu đề, `p-7` và `mb-7` cho khoảng cách 24 px, `rounded-5` cho góc bo 8 px. Chân trang dùng `py-5` cho đệm dọc 16 px. [Hướng dẫn chuyển đổi Bootstrap 6](https://getbootstrap.com/docs/6.0/guides/migration/)

## Ảnh giao diện

### Máy tính ở chế độ sáng

![CSE.TLU Travel trên máy tính ở chế độ sáng](assets/ex25-desktop.png)

### Điện thoại ở chế độ tối

![CSE.TLU Travel trên điện thoại ở chế độ tối](assets/ex25-mobile-dark.png)
