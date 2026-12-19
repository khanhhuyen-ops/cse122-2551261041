# Bài 01 – Trang thơ Bốn Mùa

Trang web tĩnh bằng HTML và CSS trình bày ba khổ thơ *Bốn Mùa*. Khung thơ co theo chiều rộng màn hình, tối đa 640 px. Nền trang đổi theo cài đặt sáng hoặc tối của hệ thống. Khung thơ dùng bảng màu của đề bài.

## Cấu trúc thư mục

```text
ex01/
├── README.md
├── index.html
├── assets/
│   ├── ex01-desktop.png
│   └── ex01-mobile-dark.png
└── css/
    └── style.css
```

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Ví dụ trên Windows, chạy lệnh này trong PowerShell từ thư mục `ex01`.

```powershell
Start-Process .\index.html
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

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
