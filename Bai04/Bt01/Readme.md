# Bài 01: Xây dựng Website giới thiệu cá nhân bằng Express

**Sinh viên:** Nguyễn Đức Dưỡng  
**Môn học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

---

## 1. Giới thiệu bài tập

Xây dựng website giới thiệu cá nhân sử dụng Node.js và Express Framework.

Website gồm các trang:

- Trang chủ (`/`)
- Giới thiệu (`/about`)
- Kỹ năng (`/skills`)
- Sở thích (`/hobbies`)
- Liên hệ (`/contact`)
- Xử lý lỗi 404 khi truy cập đường dẫn không tồn tại.

Giao diện được thiết kế bằng HTML và CSS, có menu điều hướng giữa các trang.

## 2. Cấu trúc thư mục

```text
Bt01/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
│
└── public/
    └── style.css
```

## 3. Các bước thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án Node.js

Mở Terminal trong VS Code và di chuyển đến thư mục