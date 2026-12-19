# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Trang dùng HTML5, CSS3 và JavaScript để mô phỏng tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu theo Ngày – Tháng – Năm. Ứng dụng sử dụng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để tính thứ trong tuần bằng tiếng Việt, tự động hiển thị lời chào theo khung giờ hiện tại, chặn tải lại trang bằng `event.preventDefault()` và kiểm tra ngày hợp lệ theo lịch thực tế (bao gồm năm nhuận).

## Cấu trúc thư mục

```text
ex12/
├── README.md
├── index.html
├── assets/
│   └── ex12-desktop.png
├── css/
│   └── style.css
├── images/
│   └── bg-pattern.gif
└── js/
    └── script.js
```

`index.html` định nghĩa cấu trúc tờ lịch bloc, dòng lời chào và biểu mẫu nhập liệu; `css/style.css` thiết lập ảnh nền lặp, khung thẻ căn giữa rộng `420px`, màu sắc truyền thống và bố cục đáp ứng; `js/script.js` xử lý khởi tạo ngày hiện tại, tính thứ tiếng Việt, lời chào theo giờ và kiểm tra hợp lệ khi nhấn **In lịch**; `images/bg-pattern.gif` là ảnh nền họa tiết lặp sáng nhẹ.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex12` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Ứng dụng In lịch tờ theo Ngày – Tháng – Năm trên máy tính](assets/ex12-desktop.png)

Khi mở trang, ứng dụng tự động hiển thị ngày hiện tại và lời chào phù hợp theo giờ hệ thống (`Chào buổi sáng!`, `Chào buổi chiều!`, hoặc `Chào buổi tối!`). Nhập **Ngày**, **Tháng**, **Năm** và nhấn **In lịch** để cập nhật tờ lịch ngay trên trang; nếu ngày không tồn tại (ví dụ `29/02/2025` hoặc `31/02/2026`), hệ thống sẽ hiển thị thông báo lỗi mà không làm hỏng tờ lịch hiện tại.

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
