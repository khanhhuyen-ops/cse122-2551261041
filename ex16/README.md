# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Trang dùng HTML5, CSS3 và JavaScript để xây dựng **ứng dụng Danh sách việc cần làm (To-do List)**. Ứng dụng quản lý mảng trạng thái công việc trong JavaScript, cho phép thêm mới (qua nút **Thêm** hoặc phím `Enter`), bật/tắt trạng thái hoàn thành (`done`), xoá từng mục và tự động cập nhật dòng thống kê `Còn X việc chưa hoàn thành` sau mọi thao tác.

## Cấu trúc thư mục

```text
ex16/
├── README.md
├── index.html
├── assets/
│   └── ex16-desktop.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

`index.html` định nghĩa khung ứng dụng `<article class="todo-app">`, tiêu đề, biểu mẫu nhập liệu, danh sách `<ul>` và chân trang bộ đếm; `css/style.css` thiết lập đúng thông số đặc tả (khung rộng `600px` bo góc `12px`, nền tím `#6d28d9`, viền đứt nét `#ede9fe`, trạng thái `.done` gạch ngang `#9ca3af`, nút **Xoá** `#fde2e2` / `#b91c1c` và bố cục đáp ứng); `js/script.js` quản lý mảng trạng thái công việc, kết xuất DOM an toàn bằng `DocumentFragment` và xử lý sự kiện qua event delegation.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex16` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Ứng dụng Danh sách việc cần làm trên máy tính](assets/ex16-desktop.png)

Khi mở trang, danh sách khởi tạo sẵn 3 công việc mẫu (1 việc đã hoàn thành, 2 việc chưa hoàn thành). Nhập nội dung công việc mới và nhấn **Thêm** (hoặc `Enter`) để thêm vào danh sách; bấm vào ô vuông hoặc tên công việc để đánh dấu hoàn thành/chưa hoàn thành; bấm **Xoá** để loại bỏ công việc khỏi danh sách.

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
