# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Trang dùng HTML5, CSS3 và JavaScript để minh họa kỹ thuật **Dark / Light Theme** hiện đại. Toàn bộ bảng màu được khai báo bằng CSS Custom Properties trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối). Nút gạt `.cong-gat` kích thước `64px × 32px` nằm trên thanh `.thanh-dau`. Giao diện chuyển màu bằng `transition` và lưu tùy chọn vào `localStorage`.

## Cấu trúc thư mục

```text
ex22/
├── README.md
├── index.html
├── assets/
│   └── ex22-desktop.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` định nghĩa thanh tiêu đề kèm nút gạt (`role="switch"`), 3 thẻ nội dung và dòng trạng thái (`role="status"`); `css/style.css` khai báo hệ thống biến màu `:root` (`#ffffff`, `#0f172a`, `#f1f5f9`, `#e2e8f0`, `#2563eb`) và `body.toi` (`#0f172a`, `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`), nút gạt trượt mượt `64×32px` và bố cục đáp ứng; `js/script.js` bật/tắt class `.toi` trên `<body>`, cập nhật `aria-checked`, thông báo trạng thái và lưu trạng thái vào `localStorage`.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex22` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Bấm vào nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ **TỐI** và **SÁNG**.

## Ảnh giao diện

![Chuyển đổi giao diện Sáng / Tối trên máy tính](assets/ex22-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
