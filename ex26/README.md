# Bài 26 – Đăng ký tham gia CLB Lập trình Web

Biểu mẫu đăng ký sử dụng **Bootstrap 5.3.3** (Card, hệ thống lưới 12 cột, Form controls và Validation) với đầy đủ các trường theo đặc tả: Họ và tên, Mã sinh viên, Email, Chọn lớp, nhóm radio **Kỹ năng yêu thích** (`HTML5/CSS3`, `JavaScript`, `Bootstrap 5`), textarea **Mục tiêu tham gia** và checkbox cam kết. Giao diện hỗ trợ responsive và tự động thích ứng sáng/tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── package.json
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` chứa cấu trúc biểu mẫu, `css/style.css` tinh chỉnh giao diện và responsive, `js/script.js` xử lý kiểm tra từng trường bắt buộc (`.is-valid` / `.is-invalid` / `.was-validated`), còn `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex26` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Hoặc chạy qua server tĩnh bằng npm:

```powershell
npm run serve
```

Trang cần kết nối Internet để tải CSS và JavaScript của Bootstrap 5.3.3 từ jsDelivr.

## Các lớp Bootstrap 5.3 trong bài

- **Bố cục thẻ (Card):** `card mx-auto shadow-sm`, tiêu đề `card-header bg-success text-white fw-bold fs-5 text-center` và nội dung `card-body`.
- **Lưới & Biểu mẫu:** `row g-3 needs-validation`, hàng 1–2 dùng `col-md-6` (2 cột từ `768px`, xếp chồng 1 cột trên di động), các trường dài dùng `col-12`.
- **Điều khiển nhập liệu:** `form-label`, `form-control`, `form-select`, `form-check form-check-inline` (nhóm radio Kỹ năng yêu thích), `textarea` (`rows="3"`), `form-check` (checkbox cam kết) và `invalid-feedback`.
- **Nút & Thông báo:** `.col-12.text-end` với `btn btn-secondary` (**Nhập lại**), `btn btn-success` (**Đăng ký**) và thông báo kết quả `alert alert-success`.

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
