# Bài 26 – Đăng ký tham gia CLB Lập trình Web

Biểu mẫu dùng Bootstrap 6.0.0-alpha.2, kiểm tra các trường bắt buộc và hiện thông báo khi gửi hợp lệ. Giao diện tự chuyển sáng hoặc tối theo cài đặt hệ thống.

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

`index.html` chứa biểu mẫu, `css/style.css` định dạng giao diện và `js/script.js` xử lý kiểm tra dữ liệu. Thư mục `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex26` và chạy lệnh sau.

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS Bootstrap từ jsDelivr.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Biểu mẫu đăng ký trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Biểu mẫu đăng ký trên điện thoại ở chế độ tối](asset/mobile-dark.png)
