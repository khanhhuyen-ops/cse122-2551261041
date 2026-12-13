# Bài 09 – Trang hồ sơ cá nhân trực tuyến

Trang CV của Nguyễn Văn An dùng HTML5 và CSS3, với bố cục hai cột, avatar chữ NA, icon liên hệ SVG và thẻ kỹ năng bo tròn. Nội dung xếp thành một cột trên màn hình hẹp, hỗ trợ chế độ sáng/tối theo cài đặt hệ thống và có print stylesheet (`@media print`) tối ưu khi in hoặc xuất PDF.

## Cấu trúc thư mục

```text
ex09/
├── README.md
├── favicon.svg
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
└── css/
    └── style.css
```

`index.html` chứa nội dung CV, `css/style.css` định dạng bố cục, màu sắc và bản in, `favicon.svg` là biểu tượng trang, còn `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex09` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

### Máy tính ở chế độ sáng

![CV Nguyễn Văn An trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![CV Nguyễn Văn An trên điện thoại ở chế độ tối](asset/mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
