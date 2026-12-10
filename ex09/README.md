# Bài 09 – Trang hồ sơ cá nhân trực tuyến

Trang CV của Nguyễn Văn An dùng HTML và CSS, với bố cục hai cột, avatar chữ NA và thẻ kỹ năng bo tròn. Nội dung xếp thành một cột trên màn hình hẹp. Giao diện tự chuyển sáng hoặc tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex09/
├── README.md
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
└── css/
    └── style.css
```

`index.html` chứa nội dung CV, `css/style.css` định dạng bố cục và màu sắc, còn `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex09` và chạy lệnh sau.

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

### Máy tính ở chế độ sáng

![CV Nguyễn Văn An trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![CV Nguyễn Văn An trên điện thoại ở chế độ tối](asset/mobile-dark.png)
