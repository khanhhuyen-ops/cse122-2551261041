# Bài 25 – CSE.TLU Travel

Trang du lịch sử dụng **Bootstrap 5.3.3** (Navbar và hệ thống lưới 12 cột) để giới thiệu ba địa danh nổi tiếng của Việt Nam: Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan. Giao diện có nền xám nhạt, thanh điều hướng màu xanh dương (`bg-primary`), khối Hero và thẻ địa danh nền trắng, chân trang nền tối (`bg-dark`).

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

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, chạy lệnh sau trong PowerShell từ thư mục `ex25`:

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JavaScript của Bootstrap 5.3.3 từ jsDelivr.

Trên màn hình nhỏ, bấm biểu tượng menu (`.navbar-toggler`) để mở/đóng menu điều hướng dạng collapse; khi chọn một mục điều hướng, menu sẽ tự động thu gọn.

## Các lớp Bootstrap 5.3 trong bài

- **Navbar:** `navbar navbar-expand-lg navbar-dark bg-primary` kết hợp nút `navbar-toggler`, khối thu gọn `collapse navbar-collapse` và danh sách liên kết `navbar-nav ms-auto`.
- **Hero:** `p-4 mb-4 bg-white rounded-3 shadow-sm text-center` với tiêu đề `h1.display-6.fw-bold` và mô tả `p.text-muted.mb-0`.
- **Lưới 12 cột & Card:** `row g-4` và `col-md-4` xếp 3 cột đều nhau từ mốc `768px`; mỗi thẻ dùng `card h-100 shadow-sm`, mô tả `card-text text-muted` và nút `btn btn-outline-primary btn-sm`.
- **Footer:** `bg-dark text-white text-center py-3` hiển thị `© 2026 CSE.TLU - Bootstrap 5`.
- **Tùy chỉnh CSS:** `css/style.css` định dạng ảnh thẻ (`object-fit: cover`), hiệu ứng chuyển động nhẹ và các `@media` query tinh chỉnh khoảng cách, kích thước ảnh trên màn hình di động và máy tính.

## Ảnh giao diện

### Máy tính khi hệ thống dùng chế độ sáng

![Trang CSE.TLU Travel với nền và thẻ sáng trên máy tính](assets/ex25-desktop.png)

### Điện thoại khi hệ thống dùng chế độ tối

![Trang CSE.TLU Travel dùng cùng bảng màu đề bài trên điện thoại](assets/ex25-mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
