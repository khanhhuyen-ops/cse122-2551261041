# Bài 13 – Đồng hồ số điện tử thời gian thực (`setInterval`)

Trang dùng HTML5, CSS3 và JavaScript để hiển thị **đồng hồ điện tử thời gian thực** theo định dạng `hh:mm:ss` dạng LED 7 thanh trên khung nền đen (`#000000`), kèm lời chào màu đỏ `#c62828` tự động theo khung giờ hệ thống. Ứng dụng tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) để ánh xạ sang các tệp ảnh `images/00.gif` → `images/09.gif`, ngăn cách bởi hai dấu hai chấm nhấp nháy `images/haicham.gif`, và cập nhật mỗi giây bằng `setInterval(updateClock, 1000)`.

## Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── assets/
│   └── ex13-desktop.png
├── css/
│   └── style.css
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   └── haicham.gif
└── js/
    └── script.js
```

`index.html` định nghĩa khung đồng hồ 8 ảnh LED (`hh:mm:ss`), thẻ lời chào (`role="status"`) và nạp script với `defer`; `css/style.css` thiết lập khung đồng hồ nền đen bo góc, thẻ lời chào nền trắng chữ đỏ `#c62828` (`Times New Roman`), bố cục đáp ứng cho màn hình nhỏ và chế độ sáng/tối; `js/script.js` tách chữ số, ánh xạ sang tệp ảnh GIF, cập nhật lời chào theo giờ và chạy vòng lặp `setInterval` mỗi giây; `images/` chứa 10 ảnh chữ số LED 7 thanh (`00.gif` → `09.gif`) và ảnh dấu hai chấm nhấp nháy (`haicham.gif`).

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex13` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Khi mở trang, đồng hồ hiển thị ngay thời gian hiện tại của hệ thống và tự động nhảy mỗi giây. Khung lời chào bên dưới tự động thay đổi theo khung giờ:
- `00:00 – 11:59`: **Chào buổi sáng!**
- `12:00 – 17:59`: **Chào buổi chiều!**
- `18:00 – 23:59`: **Chào buổi tối!**

## Ảnh giao diện

![Đồng hồ số điện tử thời gian thực trên máy tính](assets/ex13-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
