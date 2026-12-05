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

Mở Terminal trong VS Code và di chuyển đến thư mục Bt01.

Thực hiện lệnh:

```bash
npm init -y
```

### Bước 2: Cài đặt Express

```bash
npm install express
```

### Bước 3: Xây dựng ứng dụng

Tạo file `app.js` để xây dựng máy chủ Express.

Tạo các Route `/`, `/about`, `/skills`, `/hobbies`, `/contact` để hiển thị nội dung từng trang.

Tạo thư mục `public` và file `style.css` để thiết kế giao diện website.

### Bước 4: Khởi chạy chương trình

Sử dụng lệnh:

```bash
npm start
```

Sau khi chạy thành công, truy cập địa chỉ:

http://localhost:3000

### Bước 5: Kiểm tra kết quả

Kiểm tra lần lượt các đường dẫn:

- http://localhost:3000/
- http://localhost:3000/about
- http://localhost:3000/skills
- http://localhost:3000/hobbies
- http://localhost:3000/contact
- http://localhost:3000/abc (kiểm tra lỗi 404)

### Ảnh minh chứng chạy trên máy cá nhân

**Hình 1: Giao diện trang chủ**

![Trang chủ](images/trangchu.png)

**Hình 2: Trang giới thiệu**

![Giới thiệu](images/gioithieu.png)

**Hình 3: Trang kỹ năng**

![Upl


**Hình 4: Trang sở thích**

![Sở thích](images/sothich.png)

**Hình 5: Trang liên hệ**

<img width="1301" height="813" alt="Screenshot 2026-12-05 091440" src="https://github.com/user-attachments/assets/339fea9b-0ae1-4870-aa07-e64db424dd83" />


**Hình 6: Trang lỗi 404**

<img width="1321" height="792" alt="image" src="https://github.com/user-attachments/assets/1c519e68-ba8d-4fb5-8e43-edc394488f54" />


## 4. Khảo sát dịch vụ hosting miễn phí

Tìm hiểu ba dịch vụ hỗ trợ triển khai ứng dụng Node.js:

| Dịch vụ | Đặc điểm |
|---|---|
| Render | Hỗ trợ triển khai ứng dụng Express từ GitHub |
| Railway | Hỗ trợ triển khai ứng dụng Node.js |
| Vercel | Hỗ trợ Node.js Functions |

Sau khi khảo sát, lựa chọn **Render** để triển khai website vì có quy trình kết nối GitHub và triển khai ứng dụng Express tương đối đơn giản.

## 5. Triển khai website trên Render

Các bước thực hiện:

1. Truy cập https://render.com/
2. Đăng ký hoặc đăng nhập tài khoản.
3. Đưa source code Bt01 lên GitHub.
4. Tạo dịch vụ Web Service mới trên Render.
5. Kết nối repository GitHub chứa source code.
6. Cấu hình:

   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`

7. Chọn gói Free nếu còn khả dụng.
8. Nhấn Deploy Web Service và chờ quá trình triển khai hoàn tất.
9. Truy cập đường link Render được cấp để kiểm tra website.

### Kết quả triển khai

**Link website:** Dán đường link Render sau khi triển khai thành công tại đây.

**Ảnh minh chứng triển khai:** Bổ sung ảnh giao diện website hoạt động trên Render tại đây.

## 6. Kết luận

Sau khi hoàn thành bài thực hành, em đã biết cách:

- Khởi tạo dự án Node.js.
- Cài đặt và sử dụng Express Framework.
- Xây dựng các Route trong Express.
- Thiết kế giao diện website bằng HTML và CSS.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.
- Tìm hiểu và triển khai ứng dụng Node.js lên dịch vụ hosting miễn phí.

Qua bài thực hành, em hiểu rõ hơn về cách xây dựng và triển khai một website cơ bản bằng Express Framework.

---

**Sinh viên thực hiện: Nguyễn Đức Dưỡng**
