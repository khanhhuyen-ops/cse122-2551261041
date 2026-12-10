# Bài 07 – Trang chương trình khuyến mãi dầu gội Double Rich

Trang giới thiệu sản phẩm khuyến mãi, đối tượng tham gia và cách nhận giải. Trên màn hình rộng, phần sản phẩm và đối tượng nằm phía trên bên phải, phần nhận giải nằm phía dưới bên trái. CSS Grid tạo đường phân cách 1 px và xếp nội dung thành một cột trên màn hình hẹp. Giao diện tự chuyển sáng hoặc tối theo cài đặt hệ thống.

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

Mở [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex07` và chạy lệnh sau.

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Trang Double Rich trên máy tính ở chế độ sáng](asset/desktop-light.png)

### Điện thoại ở chế độ tối

![Trang Double Rich trên điện thoại ở chế độ tối](asset/mobile-dark.png)
