# Bài 01 – Trang thơ Bốn Mùa

Trang web tĩnh bằng HTML và CSS trình bày ba khổ thơ *Bốn Mùa*. Khung thơ co theo chiều rộng màn hình, tối đa 640 px. Bảng màu tự chuyển giữa sáng và tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
.
├── .gitignore
├── README.md
├── assets/
│   ├── ex01-desktop.png
│   └── ex01-mobile-dark.png
└── ex01/
    ├── index.html
    └── css/
        └── style.css
```

## Cách chạy

Mở tệp [ex01/index.html](ex01/index.html) bằng trình duyệt. Ví dụ trên Windows, chạy lệnh này trong PowerShell từ thư mục gốc của kho mã.

```powershell
Start-Process .\ex01\index.html
```

Để thử bố cục trên điện thoại, mở công cụ phát triển của trình duyệt bằng phím `F12`, bật chế độ mô phỏng thiết bị và đặt chiều rộng 375 px.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Trang thơ Bốn Mùa trên máy tính ở chế độ sáng](assets/ex01-desktop.png)

### Điện thoại ở chế độ tối

![Trang thơ Bốn Mùa trên điện thoại ở chế độ tối](assets/ex01-mobile-dark.png)

## Quy ước commit

Mỗi commit gồm một thay đổi nhỏ có cùng mục đích. Viết thông điệp theo mẫu `loại: mô tả ngắn` của Conventional Commits.

```text
feat: tao cau truc ex01
style: can giua khung tho
docs: them README huong dan
```
