# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang dùng HTML5 và CSS3 để xây dựng **bố cục cổng thông tin 4 vùng** bằng `grid-template-areas: "banner banner banner" "menu main qc"`, thay thế hoàn toàn thẻ `<frameset>` lỗi thời. Giao diện gồm vùng Banner nền đỏ `#C62828` kết hợp `Nen_banner.jpg` và `LogoTT.gif`, vùng Menu dọc trái rộng `200px` chuyển sắc `#C62828 → #8E0000` với 4 mục liên kết, vùng Nội dung chính ở giữa và vùng Quảng cáo phải hiển thị `Qcao01.gif`, `Qcao02.gif`. Trên thiết bị di động (`<= 768px`), `@media` tự động gộp 4 vùng về 1 cột.

## Cấu trúc thư mục

```text
ex21/
├── README.md
├── index.html
├── assets/
│   └── ex21-desktop.png
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

`index.html` định nghĩa 4 vùng ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<aside>`) cùng liên kết bỏ qua điều hướng; `css/style.css` khai báo bản đồ vùng `grid-template-areas`, màu sắc thương hiệu, bố cục đáp ứng 1 cột trên di động và chế độ tối đồng bộ; `images/` chứa 4 ảnh tài nguyên của cổng thông tin.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex21` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Ba liên kết JavaScript, đối tượng và CSS mở lần lượt các bài máy tính, lịch tờ và thư viện ảnh trong cùng repository.

## Ảnh giao diện

![Bố cục cổng thông tin 4 vùng bằng CSS Grid Areas trên máy tính](assets/ex21-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
