# Bài 10 – Biểu mẫu liên hệ khách hàng

Trang dùng HTML5, CSS3 và JavaScript để hiển thị biểu mẫu liên hệ khách hàng. Các ô ngắn xếp thành hai cột trên máy tính và một cột trên màn hình hẹp. Biểu mẫu có đầy đủ thuộc tính `name`/`value`, kiểm tra hợp lệ bằng HTML5, hiển thị thông báo xác nhận khi gửi thành công và giữ màu nhấn `#0f766e` ở cả chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex10/
├── README.md
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` chứa biểu mẫu, `css/style.css` định dạng giao diện, `js/script.js` xử lý hiển thị trạng thái sau khi gửi, còn `asset` chứa ảnh chụp giao diện.

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex10` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Nút **Gửi liên hệ** kiểm tra tính hợp lệ của dữ liệu và hiển thị thông báo xác nhận ngay trên trang. Nút **Nhập lại** khôi phục các trường về trạng thái ban đầu và ẩn thông báo.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Biểu mẫu liên hệ trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Biểu mẫu liên hệ trên điện thoại ở chế độ tối](asset/mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
