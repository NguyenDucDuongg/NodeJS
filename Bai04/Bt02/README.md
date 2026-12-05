# Bài 02: Xây dựng website tra cứu sản phẩm

**Sinh viên:** Nguyễn Đức Dưỡng  
**Môn học:** Bài 4 – Xây dựng web với nền tảng Express

## 1. Giới thiệu

Xây dựng website tra cứu sản phẩm công nghệ bằng Node.js và Express.

Website có các chức năng:
- Hiển thị danh sách 10 sản phẩm.
- Xem thông tin chi tiết từng sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá tối đa.
- Hiển thị thông báo khi không tìm thấy sản phẩm.
- Xử lý đường dẫn không tồn tại bằng trang lỗi 404.
- Giao diện có hình ảnh sản phẩm và hỗ trợ màn hình điện thoại.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- HTML
- CSS
- JavaScript

## 3. Cấu trúc thư mục

```text
Bt02/
├── app.js
├── package.json
├── package-lock.json
├── Readme.md
└── public/
    └── style.css
```

## 4. Các bước cài đặt và chạy chương trình

### Bước 1: Mở thư mục dự án

Mở thư mục `Bt02` bằng Visual Studio Code.

### Bước 2: Cài đặt thư viện

Mở Terminal và chạy:

```bash
npm install
```

### Bước 3: Khởi động chương trình

```bash
npm start
```

Khi chạy thành công, Terminal hiển thị địa chỉ:

```text
http://localhost:3000
```

### Bước 4: Truy cập website

Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

## 5. Các chức năng và đường dẫn kiểm tra

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | `/` |
| Danh sách sản phẩm | `/products` |
| Chi tiết sản phẩm | `/products/1` |
| Tìm kiếm theo tên | `/search?name=laptop` |
| Lọc theo giá | `/filter?maxPrice=5000000` |
| Sản phẩm không tồn tại | `/products/99` |
| Trang lỗi 404 | `/abc` |

## 6. Hình ảnh kết quả chạy trên localhost

Sau khi chạy chương trình, chụp ảnh màn hình các chức năng và lưu vào thư mục `images`.

```text
images/
├── trangchu.png
├── danhsach.png
├── chitiet.png
├── timkiem.png
├── locgia.png
└── error404.png
```

Chèn ảnh minh chứng:

### 6.1. Trang chủ

<img width="1361" height="866" alt="Screenshot 2026-12-05 094943" src="https://github.com/user-attachments/assets/ab880200-02ce-445f-a671-c0ec1163bf72" />


### 6.2. Danh sách sản phẩm

<img width="1321" height="837" alt="Screenshot 2026-12-05 095000" src="https://github.com/user-attachments/assets/c5926ef3-0e50-4f02-8b66-cc385c80ce75" />


### 6.3. Chi tiết sản phẩm

<img width="1249" height="506" alt="Screenshot 2026-12-05 095013" src="https://github.com/user-attachments/assets/59be1849-9af4-41a1-a916-56b663f5284c" />


### 6.4. Tìm kiếm sản phẩm

<img width="993" height="673" alt="Screenshot 2026-12-05 095040" src="https://github.com/user-attachments/assets/e7845917-e1b0-4334-aa3c-5d56b6e8f5cc" />


### 6.5. Lọc sản phẩm theo giá

<img width="1185" height="792" alt="Screenshot 2026-12-05 095159" src="https://github.com/user-attachments/assets/976b709c-1b2a-4986-89ca-4764f7604be2" />


### 6.6. Trang lỗi 404

<img width="1202" height="677" alt="image" src="https://github.com/user-attachments/assets/7d1d4254-1dfd-45ae-a0c0-46a01256fb66" />


## 7. Nghiên cứu các dịch vụ hosting miễn phí

| Dịch vụ | Đặc điểm |
|---|---|
| Render | Hỗ trợ triển khai ứng dụng Node.js và Express. Có gói miễn phí với giới hạn tài nguyên. |
| Railway | Có gói Free với hạn mức sử dụng tài nguyên hàng tháng. |
| Vercel | Hỗ trợ triển khai ứng dụng Express và cung cấp gói sử dụng miễn phí theo giới hạn của nền tảng. |

### Lựa chọn nền tảng triển khai

Em lựa chọn Render để triển khai website vì nền tảng hỗ trợ trực tiếp ứng dụng Node.js và có thể kết nối với GitHub để tự động cập nhật khi có thay đổi mã nguồn.

## 8. Các bước triển khai trên Render

1. Đưa mã nguồn dự án lên GitHub.
2. Truy cập https://render.com và đăng ký tài khoản.
3. Kết nối tài khoản GitHub với Render.
4. Chọn **New → Web Service**.
5. Chọn repository `NodeJS`.
6. Cấu hình dự án:
   - Root Directory: `Bai04/Bt02`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: chọn gói Free nếu còn được cung cấp.
7. Chọn **Deploy Web Service**.
8. Chờ Render cài đặt thư viện và triển khai ứng dụng.
9. Mở đường dẫn website do Render cung cấp để kiểm tra.

**Lưu ý:** Gói miễn phí Render có thể tự động ngừng hoạt động khi không có truy cập trong một khoảng thời gian. Lần truy cập tiếp theo có thể phải chờ ứng dụng khởi động lại.

## 9. Đường link website đã triển khai

**GitHub:** [Dán đường dẫn repository NodeJS tại đây]

**Website:** Chưa triển khai. Sẽ cập nhật đường dẫn Render sau khi triển khai thành công.

## 10. Kết luận

Qua bài thực hành, em đã làm quen với Express Framework, biết cách tạo các route, xử lý tham số URL, tìm kiếm và lọc dữ liệu sản phẩm. Đồng thời, em hiểu thêm quy trình đưa một ứng dụng Node.js lên nền tảng hosting.
