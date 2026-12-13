# Bài 07 – Trang chương trình khuyến mãi dầu gội Double Rich

Trang giới thiệu sản phẩm khuyến mãi, đối tượng tham gia và cách thức nhận giải của dầu gội Double Rich. Trên màn hình rộng, bố cục CSS Grid chia 2 cột cân đối: cột trái chứa ảnh sản phẩm, mục **Sản phẩm khuyến mãi** và **Đối tượng tham gia**; cột phải chứa mục **Cách thức nhận giải**; ở giữa là vạch phân cách dọc `1px` phủ toàn bộ chiều cao. Trên màn hình hẹp (`<= 640px`), nội dung tự xếp thành một cột. Giao diện giữ đúng bảng màu thương hiệu (`#C8102E`, `#FBE3E8`) ở cả chế độ sáng và tối.

## Cấu trúc thư mục

```text
ex07/
├── README.md
├── index.html
├── asset/
│   ├── desktop-light.png
│   └── mobile-dark.png
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

`index.html` chứa nội dung trang, `css/style.css` định dạng bố cục và màu sắc, còn `asset` chứa ảnh chụp giao diện. [Nguồn ảnh sản phẩm Double Rich](https://github.com/ngockhanh21/cse122-2551261042/blob/28d26503d15112e6db7bed6eddd91467b088a9c2/ex07/images/DoubleRich.jpg)

## Cách chạy

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex07` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Trang Double Rich trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Trang Double Rich trên điện thoại ở chế độ tối](asset/mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
