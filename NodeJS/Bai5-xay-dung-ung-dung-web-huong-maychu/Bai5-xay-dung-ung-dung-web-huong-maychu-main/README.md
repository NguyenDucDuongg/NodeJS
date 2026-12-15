# Bài 5: Xây dựng ứng dụng quản lý công việc

**Sinh viên:** Nguyễn Đức Dưỡng

## 1. Giới thiệu

Xây dựng API quản lý công việc hằng ngày bằng Node.js, Express và MongoDB. Ứng dụng hỗ trợ thêm, xem, cập nhật, xóa và lọc công việc.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## 3. Cấu trúc thư mục

```text
QuanlyCV/
├── config/
│   └── db.js
├── models/
│   └── Task.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── Readme.md
```

## 4. Cài đặt và chạy chương trình

**Bước 1:** Cài đặt các thư viện:

```bash
npm install
```

**Bước 2:** Tạo file `.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/quanlycongviec
PORT=3000
```

**Bước 3:** Khởi động MongoDB.

**Bước 4:** Chạy chương trình:

```bash
npm run dev
```

Địa chỉ API:

```text
http://localhost:3000
```

## 5. Danh sách API

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc theo trạng thái |
| GET | `/api/tasks?priority=high` | Lọc theo độ ưu tiên |

## 6. Kiểm thử bằng Postman

Các API được kiểm thử bằng Postman.

- GET: Lấy danh sách công việc.
- POST: Thêm công việc mới.
- GET theo ID: Xem chi tiết.
- PUT: Cập nhật công việc.
- DELETE: Xóa công việc.
- Kiểm tra các trường hợp dữ liệu không hợp lệ.


## 7. Triển khai Hosting

Có thể tham khảo các nền tảng triển khai miễn phí như Render và MongoDB Atlas.

Các bước cơ bản:
1. Đưa mã nguồn lên GitHub.
2. Tạo cơ sở dữ liệu MongoDB Atlas.
3. Kết nối repository GitHub với Render.
4. Cấu hình biến môi trường `MONGO_URI` và `PORT`.
5. Triển khai và kiểm tra API.


## 8. Kết luận

Qua bài thực hành, em đã xây dựng được API quản lý công việc sử dụng Express và MongoDB. Em hiểu thêm về cách xây dựng REST API, thao tác dữ liệu và kiểm thử bằng Postman.
