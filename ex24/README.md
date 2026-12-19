# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Trang dùng **HTML5 và CSS thuần** (không nạp Bootstrap) để trình bày **Bảng giá khoá học** gồm 3 gói dịch vụ: **Starter** (`0 đ`), **Pro** (`499 k/tháng` – gói phổ biến nhất có mục `Bootstrap 6`) và **Team** (`1.2 tr/tháng`). Bố cục sử dụng lưới 3 cột `repeat(3, 1fr)`, Flexbox dọc (`flex: 1` cho danh sách quyền lợi) để 3 thẻ cao bằng nhau và nút ở đáy thẳng hàng; gói giữa (`.plan.hot`) nổi bật bằng viền `2px solid #4f46e5`, nâng cao `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
├── assets/
│   └── ex24-desktop.png
└── css/
    └── style.css
```

`index.html` định nghĩa tiêu đề và 3 thẻ `<article class="plan">` (gói giữa `.plan.hot`); `css/style.css` thiết lập lưới 3 cột, Flexbox căn thẳng nút đáy, hiệu ứng chuyển động mượt, responsive chuyển 1 cột và bỏ `translateY` khi màn hình `<= 768px`, cùng chế độ tối đồng bộ.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex24` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

Bấm nút của một gói để đưa thẻ tương ứng vào vùng nhìn và đánh dấu thẻ trên trang minh họa.

## Ảnh giao diện

![Bảng giá dịch vụ 3 gói Starter, Pro và Team trên máy tính](assets/ex24-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
