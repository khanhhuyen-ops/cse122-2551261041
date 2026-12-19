# Bài 28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang giới thiệu hành trình du lịch sử dụng **Bootstrap 6.0.0-alpha.2** (CSS & ES Module JS bundle qua jsDelivr), kết hợp **Carousel** (`#trinh`, `carousel-overlay`) với 3 slide điểm đến (**Vịnh Hạ Long**, **Hang Sơn Đoòng**, **Thác Bản Giốc**) và thanh **Nav Pills / Tab Content** 3 tab (**Giới thiệu**, **Lịch trình**, **Chi phí**).

## Cấu trúc thư mục

```text
ex28/
├── README.md
├── index.html
├── assets/
│   └── ex28-desktop.png
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

`index.html` nạp Bootstrap `6.0.0-alpha.2` và dựng cấu trúc Carousel (`#trinh`, hộp chú thích tiện ích `.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white`, hàng điều khiển `.carousel-overlay-controls`) cùng 3 tab `data-bs-toggle="tab"`; `css/style.css` giới hạn `.container` tối đa `900px`, cố định ảnh Carousel cao `360px` (`object-fit: cover`) và tinh chỉnh responsive trên di động.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex28` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Trang cần kết nối Internet để tải CSS và JS module của Bootstrap 6.0.0-alpha.2 từ jsDelivr.

Dùng nút **Trước**, **Tiếp** hoặc các nút chỉ mục để chọn ảnh.

## Ảnh giao diện

![Trình chiếu ảnh Carousel và Tabs bằng Bootstrap 6 trên máy tính](assets/ex28-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
