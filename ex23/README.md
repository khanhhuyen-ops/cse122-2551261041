# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Trang dùng HTML5 và CSS3 để xây dựng **Thư viện ảnh — Hiệu ứng Hover** gồm 6 bức ảnh danh thắng Việt Nam xếp trên lưới CSS Grid 3 cột. Mỗi ô ảnh bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden`, phóng to mượt mà khi rê chuột (`transform: scale(1.12)`) và hiển thị lớp phủ tên địa danh ở đáy ảnh bằng `position: absolute` kết hợp `linear-gradient`.

## Cấu trúc thư mục

```text
ex23/
├── README.md
├── index.html
├── assets/
│   └── ex23-desktop.png
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

`index.html` định nghĩa tiêu đề và 6 thẻ `<figure class="photo-card">` kèm `<figcaption class="photo-overlay">` với đầy đủ `width`, `height`, `alt`, `loading="lazy"` và `decoding="async"`; `css/style.css` thiết lập lưới 3 cột, hiệu ứng Hover Zoom `scale(1.12)`, lớp phủ gradient, bố cục đáp ứng 2 cột/1 cột, dark mode đồng bộ và `@media (prefers-reduced-motion: reduce)`.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex23` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Rê chuột lên từng ô ảnh để quan sát hiệu ứng phóng to mượt (`scale(1.12)`) bên trong khung bo góc `12px`.

## Ảnh giao diện

![Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom trên máy tính](assets/ex23-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
