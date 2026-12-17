# Bài 19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang dùng HTML5 và CSS3 để giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** với bố cục 2 cột ảnh trái – chữ phải (`grid-template-columns: 300px 1fr`), tiêu đề màu vàng đồng (`#C9A227`) có hiệu ứng bóng đổ kép (`text-shadow`), khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`) bo góc `8px` và tô nổi bật các từ khóa địa danh (**Phan Thiết**, **Hòn Rơm**).

## Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── assets/
│   └── ex19-desktop.png
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

`index.html` định nghĩa bố cục ngữ nghĩa gồm ảnh đồi cát Mũi Né ở cột trái, tiêu đề và 2 đoạn nội dung giới thiệu ở cột phải; `css/style.css` thiết lập lưới `300px 1fr`, ảnh bo góc `8px` có `box-shadow`, tiêu đề `#C9A227` cỡ `28px` đổ bóng kép, khung viền nét đứt `2px dashed #E07B00` và bố cục đáp ứng; `images/muine.jpg` là ảnh minh họa đồi cát Mũi Né.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex19` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Trang địa danh Mũi Né – Huyền bí và quyến rũ trên máy tính](assets/ex19-desktop.png)

Trên màn hình rộng, trang hiển thị 2 cột ảnh trái (`300px`) – nội dung phải (`1fr`); trên màn hình hẹp (`<= 720px`), ảnh và nội dung tự xếp thành 1 cột cân đối.

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
