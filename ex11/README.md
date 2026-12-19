# Bài 11 – Thư viện ảnh Việt Nam

Trang hiển thị bộ sưu tập 6 danh thắng tiêu biểu của Việt Nam bằng HTML5 và CSS3, minh họa cách sử dụng thẻ `<figure>` và `<figcaption>` kết hợp bố cục CSS Grid 3 cột × 2 hàng trên nền tối (`#0f172a`). Giao diện tự động chuyển sang 2 cột trên máy tính bảng và 1 cột trên điện thoại, đồng thời tôn trọng tùy chọn `prefers-reduced-motion`.

## Cấu trúc thư mục

```text
ex11/
├── README.md
├── index.html
├── assets/
│   └── ex11-desktop.png
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

`index.html` định nghĩa cấu trúc ngữ nghĩa của thư viện ảnh với 6 thẻ `<figure>`/`<figcaption>`, `css/style.css` thiết lập nền tối, khung chứa căn giữa rộng `1000px`, lưới 3×2 và bố cục đáp ứng, còn `images/` lưu 6 ảnh danh thắng định dạng JPEG.

## Cách chạy

Mở tệp [index.html](index.html) bằng trình duyệt. Trên Windows, mở PowerShell tại thư mục `ex11` và chạy lệnh sau:

```powershell
Start-Process .\index.html
```

## Ảnh giao diện

![Thư viện ảnh Việt Nam trên máy tính](assets/ex11-desktop.png)

## Nguồn ảnh

- `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`: Tài nguyên ảnh danh thắng trong kho bài tập CSE122.
- `2-son-doong.jpg` của Dave Bunnell. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_%281%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- `5-mekong.jpg` của Doron. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CanThoFloatingMarket.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- `6-phong-nha.jpg` của Tycho / shansov.net. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Phong_Nha-Ke_Bang_cave3.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

## Tác giả & Liên hệ

- **Sinh viên thực hiện:** Vũ Thị Khánh Huyền
- **Mã sinh viên:** `2551261041`
- **Học phần:** CSE122 – Công nghệ Web
- **Email:** vukhanhhuyen849@gmail.com
- **GitHub:** https://github.com/khanhhuyen-ops/cse122-2551261041
