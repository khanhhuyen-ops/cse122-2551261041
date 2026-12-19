# Bài 30 – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Trang tổng hợp xây dựng **Bảng điều khiển quản trị – CSE.TLU Admin** toàn màn hình bằng **Bootstrap 6.0.0-alpha.2** (CSS & ES Module JS bundle qua jsDelivr). Giao diện gồm thanh bên trái cố định `230px` (`bg-inverse fg-white`), thanh tiêu đề đầu trang kèm nút `+ Thêm bài tập`, hàng 4 thẻ chỉ số thống kê KPI (`md:col-3`, thanh tiến độ `6px`) và khối **Tiến độ theo chương** dạng `list-group-flush` kèm huy hiệu `.badge.theme-*`.

## Cấu trúc thư mục

```text
ex30/
├── README.md
├── index.html
├── assets/
│   └── ex30-desktop.png
└── css/
    └── style.css
```

`index.html` nạp Bootstrap `6.0.0-alpha.2` và tổ chức khung toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100` gồm `<aside class="sidebar">` và `<main class="col p-7">` (4 thẻ KPI: Sinh viên `128`, Đã nộp `96`, Chưa nộp `32`, Điểm TB `7.8`; 4 chương tiến độ); `css/style.css` đặt `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }`, hover/focus-visible và responsive trên màn hình nhỏ (`<= 767.98px`).

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex30` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JS module của Bootstrap 6.0.0-alpha.2 từ jsDelivr.

Các mục **Sinh viên**, **Bài tập** và **Báo cáo** trỏ đến khối tương ứng trong bảng điều khiển minh họa.

## Ảnh giao diện

![Bảng điều khiển quản trị Admin Dashboard bằng Bootstrap 6 trên máy tính](assets/ex30-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
