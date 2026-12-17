# Bài 14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

Trang dùng HTML5, CSS3 và JavaScript để giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha). Giao diện gồm dải tiêu đề nền xanh lá đậm (`#2E7D32`) – chữ vàng tươi (`#FFEB3B`), đoạn dẫn nhập in nghiêng màu xanh đậm (`#1b5e20`) có đường kẻ ngăn cách bên dưới (`#e0e6df`) và lưới CSS Grid `3 cột × 2 hàng` kết xuất động từ mảng đối tượng JavaScript.

## Cấu trúc thư mục

```text
ex14/
├── README.md
├── index.html
├── assets/
│   └── ex14-desktop.png
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── js/
    └── script.js
```

`index.html` định nghĩa khung trang ngữ nghĩa gồm `<header>`, đoạn dẫn nhập và vùng lưới `#wonders-grid`; `css/style.css` định dạng bảng màu đặc tả, lưới `repeat(3, 1fr)`, ảnh thẻ cao `150px` (`object-fit: cover`, viền đáy `3px solid #2E7D32`), bố cục đáp ứng 2 cột/1 cột và chế độ tối; `js/script.js` lưu mảng 6 đối tượng kỳ quan và kết xuất DOM an toàn bằng `DocumentFragment`; `images/` chứa 6 ảnh kỳ quan tương ứng.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex14` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![6 Kỳ quan thiên nhiên Việt Nam trên máy tính](assets/ex14-desktop.png)

Trên màn hình máy tính, 6 thẻ kỳ quan hiển thị theo lưới `3 cột × 2 hàng`; trên máy tính bảng (`<= 900px`) chuyển sang 2 cột và trên điện thoại (`<= 600px`) xếp thành 1 cột.

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
