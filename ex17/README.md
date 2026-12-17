# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Trang dùng HTML5, CSS3 và JavaScript để xây dựng biểu mẫu **Đăng ký tài khoản** với kiểm tra dữ liệu phía trình duyệt (Client-side Validation). Biểu mẫu kiểm tra 4 trường (Họ và tên, Email theo biểu thức chính quy, Mật khẩu tối thiểu 6 ký tự và Xác nhận mật khẩu trùng khớp) cả khi gõ sửa (`input`) lẫn khi nhấn **Đăng ký** (`submit`), phản hồi trực quan ngay bên dưới từng ô bằng viền xanh (`#16a34a`) / viền đỏ (`#dc2626`).

## Cấu trúc thư mục

```text
ex17/
├── README.md
├── index.html
├── assets/
│   └── ex17-desktop.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` định nghĩa biểu mẫu đăng ký tài khoản với 4 trường có đầy đủ `name`, `id`, `aria-describedby` và vùng thông báo phản hồi; `css/style.css` thiết lập nền kem cam (`#fff7ed`), khung biểu mẫu rộng `560px` viền `#fed7aa` bo góc `12px`, nút Đăng ký `#c2410c`, trạng thái `.is-valid` (`#16a34a`) / `.is-invalid` (`#dc2626`, nền `#fef2f2`) và bố cục đáp ứng; `js/script.js` cài đặt các quy tắc kiểm tra bằng Regular Expression và xử lý sự kiện thời gian thực.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex17` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Quy tắc kiểm tra áp dụng cho từng trường:
- **Họ và tên:** Không được để trống, tối thiểu 2 ký tự.
- **Email:** Đúng định dạng email chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
- **Mật khẩu:** Ít nhất 6 ký tự.
- **Xác nhận mật khẩu:** Không rỗng và khớp chính xác với ô Mật khẩu (tự động kiểm tra lại khi sửa ô Mật khẩu).

## Ảnh giao diện

![Biểu mẫu Đăng ký tài khoản trên máy tính](assets/ex17-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
