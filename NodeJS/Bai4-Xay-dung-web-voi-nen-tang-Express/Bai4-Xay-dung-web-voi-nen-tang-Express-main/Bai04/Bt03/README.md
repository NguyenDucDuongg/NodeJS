# Bài 03. Xây dựng hệ thống giám sát truy cập

**Sinh viên:** Nguyễn Đức Dưỡng

**Môn học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

## 1. Giới thiệu 

Xây dựng website giám sát truy cập bằng Node.js và Express.js. Hệ thống có chức năng ghi nhật ký, đếm số lượng yêu cầu HTTP và kiểm soát quyền truy cập trang quản trị.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript
- Nodemon

## 3. Các chức năng chính

Website gồm các trang:

- `/`: Trang chủ.
- `/news`: Trang tin tức công nghệ.
- `/admin`: Trang quản trị, yêu cầu mã truy cập.
- `/stats`: Trang thống kê hệ thống.

Các chức năng Middleware:

- Ghi nhật ký thời gian truy cập.
- Ghi nhận phương thức HTTP và đường dẫn.
- Đếm tổng số yêu cầu gửi đến máy chủ.
- Kiểm soát quyền truy cập trang quản trị.

Các trạng thái HTTP:

| Mã | Ý nghĩa |
|---|---|
| 200 | Truy cập thành công |
| 403 | Không có quyền truy cập |
| 404 | Không tìm thấy trang |

## 4. Các bước thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt Express

```bash
npm install express
```

### Bước 3: Cài đặt Nodemon

```bash
npm install --save-dev nodemon
```

### Bước 4: Chạy chương trình

```bash
npm run dev
```

### Bước 5: Truy cập website

Mở trình duyệt và truy cập:

- Trang chủ: http://localhost:3000
- Tin tức: http://localhost:3000/news
- Quản trị: http://localhost:3000/admin?code=1234
- Thống kê: http://localhost:3000/stats

Mã truy cập quản trị giả lập: `1234`.

## 5. Kiểm thử chương trình

| Đường dẫn | Kết quả mong đợi |
|---|---|
| `/` | HTTP 200 |
| `/news` | HTTP 200 |
| `/admin` | HTTP 403 |
| `/admin?code=1234` | HTTP 200 |
| `/stats` | HTTP 200 |
| `/abc` | HTTP 404 |

### Nhật ký truy cập

Khi người dùng truy cập website, Terminal hiển thị thời gian, phương thức HTTP và đường dẫn.

Ví dụ:

```text
[12/12/2026, 08:00:00] GET /
[12/12/2026, 08:01:00] GET /news
[12/12/2026, 08:02:00] GET /stats
```

## 6. Triển khai website lên hosting miễn phí

Sử dụng dịch vụ Render để triển khai ứng dụng Node.js.

Các bước thực hiện:

1. Đưa mã nguồn dự án lên GitHub.
2. Truy cập https://render.com/.
3. Đăng nhập bằng tài khoản GitHub.
4. Chọn tạo Web Service mới.
5. Kết nối repository chứa dự án Bt03.
6. Cấu hình:

| Thuộc tính | Giá trị |
|---|---|
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |

7. Chọn Deploy Web Service.
8. Chờ quá trình triển khai hoàn tất.
9. Truy cập đường link website được Render cung cấp.
10. Kiểm tra các trang và quan sát Server Logs trên Render.


## 7. Kết luận

Sau khi hoàn thành bài thực hành, em đã biết cách sử dụng Express.js để xây dựng hệ thống giám sát truy cập. Biết cách tạo Middleware, ghi nhật ký hoạt động, đếm số lượng yêu cầu HTTP và kiểm soát quyền truy cập trang quản trị.

Ngoài ra, em đã tìm hiểu cách triển khai ứng dụng Node.js lên hosting miễn phí và theo dõi hoạt động máy chủ.
