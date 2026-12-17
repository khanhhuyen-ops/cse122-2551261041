# Bài 18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

Trang dùng HTML5 và CSS3 để trình bày bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** cùng hộp chuyên đề **“Hương vị miền Nam”**. Giao diện sử dụng CSS Grid 2 cột tỉ lệ `2fr 1fr`, chữ cái đầu rơi (`Drop Cap`) chỉ áp dụng cho đoạn văn đầu tiên bằng `p:first-of-type::first-letter` và hộp `<aside>` chia danh sách 7 đặc sản thành 2 cột bằng `columns: 2`.

## Cấu trúc thư mục

```text
ex18/
├── README.md
├── index.html
├── assets/
│   └── ex18-desktop.png
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

`index.html` định nghĩa tiêu đề chính 2 dòng, nội dung 2 đoạn văn kèm ảnh minh họa và hộp `<aside>` danh sách 7 đặc sản miền Nam; `css/style.css` thiết lập màu cam đậm `#E65100`, lưới `grid-template-columns: 2fr 1fr` (`gap: 24px`), Drop Cap `3rem`, hộp viền xanh lá `2px solid #2E7D32` nền `#f4fbf4` chia 2 cột và bố cục đáp ứng; `images/Diendien.jpg` là ảnh minh họa bông điên điển.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex18` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Bài viết Bông điên điển và hộp Hương vị miền Nam trên máy tính](assets/ex18-desktop.png)

Trên màn hình máy tính, bài viết hiển thị 2 cột tỉ lệ `2fr : 1fr` và hộp đặc sản chia 2 cột; trên màn hình hẹp (`<= 700px`), cả phần bài viết lẫn danh sách đặc sản tự động chuyển sang 1 cột để dễ đọc.

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
