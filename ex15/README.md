# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Trang dùng HTML5, CSS3 và JavaScript để mô phỏng **máy tính bỏ túi (Calculator)** hoạt động thực tế. Vỏ máy rộng `320px` nền `#111827`, bo góc `16px`, đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)`; màn hình LED 2 dòng nền xanh rêu tối (`#022c22`) chữ xanh lá sáng (`#4ade80`) phông monospace căn phải; bàn phím lưới CSS Grid `4 cột × 5 hàng` với nút `0` kéo dài 2 cột (`grid-column: span 2`) và bộ phân tích biểu thức toán học an toàn không dùng `eval()`.

## Cấu trúc thư mục

```text
ex15/
├── README.md
├── index.html
├── assets/
│   └── ex15-desktop.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` định nghĩa vỏ máy tính, màn hình `.man-hinh` gồm hai dòng `.phep-tinh` và `.ket-qua` cùng bàn phím 4×5; `css/style.css` thiết lập đúng bảng màu đặc tả (`#111827`, `#022c22`, `#4ade80`, `#25313f`, `#0d6efd`, `#dc2626`, `#16a34a`), lưới `repeat(4, 1fr)`, trạng thái focus/hover và bố cục đáp ứng; `js/script.js` cài đặt bộ phân tích biểu thức đệ quy an toàn (hỗ trợ `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `()`, số âm, xử lý lỗi chia 0) và lắng nghe sự kiện bấm nút cũng như bàn phím vật lý.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex15` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Bạn có thể bấm trực tiếp trên bàn phím ảo hoặc nhập từ bàn phím vật lý:
- Số `0–9`, dấu thập phân `.`, dấu ngoặc `(` / `)`
- Toán tử `+`, `-`, `*`, `/` và `%` (chia lấy dư)
- `Enter` hoặc `=` để tính kết quả
- `Backspace` để xóa từng ký tự, `Esc` hoặc `C` để xóa sạch màn hình

## Ảnh giao diện

![Máy tính bỏ túi đơn giản trên máy tính](assets/ex15-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
