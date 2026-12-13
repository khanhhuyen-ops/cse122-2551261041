# Bài 26 – Đăng ký tham gia CLB Lập trình Web

Biểu mẫu đăng ký sử dụng **Bootstrap 5.3.3** (Card, hệ thống lưới 12 cột, Form controls và Validation) giúp kiểm tra các trường bắt buộc và hiển thị thông báo khi gửi hợp lệ. Giao diện hỗ trợ responsive trên nhiều kích thước màn hình và tự động thích ứng sáng/tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` chứa cấu trúc biểu mẫu, `css/style.css` tinh chỉnh giao diện và responsive, `js/script.js` xử lý kiểm tra dữ liệu đầu vào. Thư mục `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex26` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JavaScript của Bootstrap 5.3.3 từ jsDelivr.

## Các lớp Bootstrap 5.3 trong bài

- **Bố cục thẻ (Card):** `card mx-auto shadow-sm`, tiêu đề `card-header bg-success text-white fw-semibold text-center` và nội dung `card-body`.
- **Lưới & Biểu mẫu:** `row g-3 needs-validation`, các ô nhập ngắn dùng `col-md-6` (2 cột trên màn hình `>= 768px`, 1 cột trên di động), các trường dài dùng `col-12`.
- **Điều khiển nhập liệu:** `form-label`, `form-control`, `form-select`, `form-check` / `form-check-input` / `form-check-label` (cho radio và checkbox) và `invalid-feedback` kết hợp `was-validated`.
- **Nút & Thông báo:** `btn btn-outline-secondary`, `btn btn-success` và thông báo kết quả `alert alert-success`.
- **Tùy chỉnh CSS:** `css/style.css` bổ sung chế độ sáng/tối qua `@media (prefers-color-scheme: dark)` và tinh chỉnh khoảng cách trên màn hình nhỏ qua `@media (max-width: 575.98px)`.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Biểu mẫu đăng ký trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Biểu mẫu đăng ký trên điện thoại ở chế độ tối](asset/mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
