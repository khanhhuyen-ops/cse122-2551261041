# Bài 03 – Vịnh Hạ Long

Bài viết giới thiệu cảnh quan và hoạt động du lịch ở Vịnh Hạ Long, sử dụng HTML5 ngữ nghĩa (`main`, `article`, `header`, `section`, `footer`), bố cục CSS Grid/Flexbox kết hợp đoạn dẫn nổi bật (`sapo`), chữ cái đầu khổ lớn (`::first-letter`) và ảnh minh họa `float`. Giao diện hỗ trợ responsive và giữ màu nhấn `#0b3d5c` đúng đặc tả ở cả chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex03/
├── README.md
├── index.html
├── package.json
├── assets/
│   ├── ex03-desktop.png
│   └── ex03-mobile-dark.png
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, chạy lệnh sau trong PowerShell từ thư mục `ex03`:

```powershell
Start-Process .\index.html
```

Hoặc chạy qua server tĩnh bằng npm:

```powershell
npm run serve
```

Đặt chiều rộng cửa sổ ở `375px` để xem ảnh chuyển từ cạnh bài viết sang giữa cột nội dung.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Vịnh Hạ Long trên máy tính ở chế độ sáng](assets/ex03-desktop.png)

### Điện thoại ở chế độ tối

![Vịnh Hạ Long trên điện thoại ở chế độ tối](assets/ex03-mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
