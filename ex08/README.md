# Bài 08 – Ai? Cái gì? Ở đâu?

Trang gồm năm chuyên mục về gia đình, sức khỏe, du lịch, ẩm thực và âm nhạc. Toàn bộ ảnh minh họa được đặt trong thư mục `images/` với đường dẫn tương đối và khai báo đầy đủ `width`/`height` cùng `loading="lazy"`. Trang hỗ trợ liên kết bỏ qua điều hướng (`skip-link`), đánh dấu chuyên mục đang xem (`:target`) và giữ màu thanh tiêu đề `#1668C1` ở cả chế độ sáng/tối.

## Cấu trúc thư mục

```text
ex08/
├── README.md
├── index.html
├── assets/
│   ├── ex08-desktop.png
│   └── ex08-mobile-dark.png
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── comtrua.jpg
    ├── da-nang.jpg
    ├── Nhac_dan_ca.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── Suc_khoe_03.jpg
    ├── traucau.jpg
    └── vinh-ha-long.jpg
```

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, chạy lệnh sau trong PowerShell từ thư mục `ex08`:

```powershell
Start-Process .\index.html
```

Chọn **Du lịch** trong danh sách chuyên mục để tới bài Hạ Long và Đà Nẵng. Chọn **Về đầu trang** để quay lại phần đầu.

## Ảnh giao diện

### Máy tính ở chế độ sáng

![Ai? Cái gì? Ở đâu? trên máy tính ở chế độ sáng](assets/ex08-desktop.png)

### Điện thoại ở chế độ tối

![Ai? Cái gì? Ở đâu? trên điện thoại ở chế độ tối](assets/ex08-mobile-dark.png)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Khánh Huyền (`khanhhuyen-ops`)
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
