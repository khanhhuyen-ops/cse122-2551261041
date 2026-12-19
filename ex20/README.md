# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Trang dùng HTML5, CSS3 và JavaScript nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform và SVG Filter** hiện đại. Giao diện gồm khung trưng bày ảnh nền tối (`#1c2226`) bo góc `12px` hiển thị ảnh `images/hoahong.gif` cùng dòng chữ nghệ thuật *“Special For You”* ánh kim chuyển sắc (`background-clip: text`), và thanh điều khiển gồm **13 nút hiệu ứng**.

## Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── assets/
│   └── ex20-desktop.png
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
└── js/
    └── script.js
```

`index.html` định nghĩa bộ lọc SVG `<filter id="song">`, khung trưng bày ảnh và thanh 13 nút điều khiển; `css/style.css` định dạng nền tối, chữ ánh kim `linear-gradient`, chuyển động mượt (`transition`) và 13 lớp hiệu ứng CSS3 Filter / Transform / SVG Filter; `js/script.js` lắng nghe sự kiện click để đổi hiệu ứng và đánh dấu nút đang chọn màu xanh (`#0d6efd`); `images/hoahong.gif` là ảnh hoa hồng trưng bày.

## 13 hiệu ứng hỗ trợ

`Gray` (`grayscale(1)`, mặc định) · `Xray` · `Invert` · `Flip H` (`scaleX(-1)`) · `Flip V` (`scaleY(-1)`) · `Glow` · `Shadow` · `Bold Shadow` · `DropShadow` · `Blur` · `Wave` (`url(#song)`) · `Mask` (mặt nạ chuyển trong suốt về phía rìa ảnh) · `Alpha`.

## Cách chạy

Dùng trình duyệt hỗ trợ CSS Filter, SVG Filter và CSS Masking, chẳng hạn Microsoft Edge.

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex20` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter trên máy tính](assets/ex20-desktop.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
