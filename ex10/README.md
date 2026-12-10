# Bài 10 – Biểu mẫu liên hệ khách hàng

Trang dùng HTML5 và CSS để hiển thị biểu mẫu liên hệ. Các ô ngắn xếp thành hai cột trên máy tính và một cột trên màn hình hẹp. Giao diện tự chuyển sáng hoặc tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex10/
├── README.md
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
└── css/
    └── style.css
```

`index.html` chứa biểu mẫu, `css/style.css` định dạng giao diện và `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex10` và chạy lệnh sau.

```powershell
Start-Process .\index.html
```

Nút **Gửi liên hệ** dùng kiểm tra hợp lệ của HTML5 trước khi mở lại trang mẫu. Nút **Nhập lại** khôi phục các trường về trạng thái ban đầu.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Biểu mẫu liên hệ trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Biểu mẫu liên hệ trên điện thoại ở chế độ tối](asset/mobile-dark.png)
