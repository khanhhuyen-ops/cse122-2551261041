# Bài 29 – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Trang trình bày **Bảng kết quả học tập** sinh viên kèm thanh phân trang bằng **Bootstrap 6.0.0-alpha.2** (CSS & ES Module JS bundle qua jsDelivr). Giao diện đặt trong `body.bg-1` > `.container` > `.card.shadow-sm` > `.card-body.p-7`, sử dụng `.table-responsive`, `<thead data-bs-theme="dark">`, huy hiệu `.badge.theme-*` và phân trang `.pagination` cho phép chọn chỉ mục trang bằng JavaScript.

## Cấu trúc thư mục

```text
ex29/
├── README.md
├── index.html
├── assets/
│   └── ex29-desktop.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` nạp Bootstrap `6.0.0-alpha.2` và định nghĩa thanh tiêu đề (`h4.fw-bold.mb-0` + `span.badge.badge-lg.theme-primary`), bảng 5 sinh viên (`table-striped table-hover align-middle`, `<thead data-bs-theme="dark">`, huy hiệu `.badge.theme-success` / `.badge.theme-warning`) và thanh phân trang `ul.pagination.justify-content-center.mb-0`; `css/style.css` tinh chỉnh độ rộng khung và bố cục trên màn hình nhỏ; `js/script.js` cập nhật lớp `.active`, `aria-current="page"` và trạng thái `.disabled` cho `Trước`/`Sau` khi chọn trang. Năm dòng dữ liệu là bộ mẫu cố định của đề bài.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex29` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JS module của Bootstrap 6.0.0-alpha.2 từ jsDelivr. Thu hẹp cửa sổ trình duyệt xuống `375px` để thấy `.table-responsive` tự động tạo thanh cuộn ngang.

## Ảnh giao diện

![Bảng kết quả học tập và phân trang bằng Bootstrap 6 trên máy tính](assets/ex29-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
