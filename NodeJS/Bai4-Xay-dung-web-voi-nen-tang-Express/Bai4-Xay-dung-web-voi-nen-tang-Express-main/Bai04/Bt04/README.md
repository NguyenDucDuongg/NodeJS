# BÀI 04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP
  
**Sinh viên:** Nguyễn Đức Dưỡng

**Môn học:** NodeJS – Express Framework

## 1. Giới thiệu

Xây dựng website SmartGrade giúp tính điểm trung bình học tập của sinh viên bằng Express và Pug.

Các chức năng chính:
- Nhập họ tên sinh viên.
- Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- Tính điểm trung bình theo trọng số.
- Tự động xếp loại học tập.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi khi truy cập trang không tồn tại.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- Pug
- HTML, CSS
- Nodemon

## 3. Cấu trúc thư mục

```text
Bt04/
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
│
├── views/
│   ├── layout.pug
│   ├── index.pug
│   └── result.pug
│
└── public/
    └── style.css
```

## 4. Các bước thực hiện trên localhost

### Bước 1: Khởi tạo dự án

```bash
npm init -y
```

### Bước 2: Cài đặt thư viện

```bash
npm install express pug
npm install --save-dev nodemon
```

### Bước 3: Chạy ứng dụng

```bash
npm run dev
```

### Bước 4: Truy cập website

Đường dẫn:

http://localhost:3000

### Bước 5: Công thức tính điểm

Điểm trung bình được tính theo công thức:

ĐTB = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%

### Bước 6: Kết quả kiểm tra

Dữ liệu thử nghiệm:

| Nội dung | Điểm |
|---|---:|
| Thường xuyên | 8 |
| Giữa kỳ | 7 |
| Cuối kỳ | 9 |

Kết quả:

- Điểm trung bình: 8.20
- Xếp loại: Khá

## 5. Hình ảnh kết quả trên localhost

### Ảnh 1: Giao diện nhập điểm
<img width="332" height="394" alt="Ảnh chụp màn hình 2026-12-12 135852" src="https://github.com/user-attachments/assets/9f530ab9-4ea7-4d7e-a701-1070854262db" />

### Ảnh 2: Kết quả tính điểm
<img width="343" height="410" alt="Ảnh chụp màn hình 2026-12-12 135815" src="https://github.com/user-attachments/assets/92dfaed5-f153-4587-adb2-98781ff84d36" />

## 6. Triển khai ứng dụng trên hosting miễn phí

Sử dụng Render để triển khai ứng dụng.

Các bước thực hiện:

1. Đưa mã nguồn lên GitHub.
2. Chọn New → Web Service.
3. Kết nối repository chứa bài tập Bt04.
4. Cấu hình ứng dụng:

| Nội dung | Giá trị |
|---|---|
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment | Node |

6. Chọn Deploy Web Service.
7. Chờ hosting cài đặt và triển khai ứng dụng.
8. Truy cập đường link được Render cung cấp để kiểm tra.

### Link ứng dụng đã triển khai

**Hosting:** Render

**Đường dẫn:** Chưa triển khai.

## 7. Cập nhật ứng dụng trên hosting thông qua GitHub

Sau khi thay đổi mã nguồn, thực hiện:

```bash
git add .
git commit -m "Cap nhat ung dung SmartGrade"
git push
```

Render sẽ tự động triển khai lại ứng dụng khi nhận được cập nhật từ GitHub (nếu đã bật tự động deploy).

## 8. Kết luận

Qua bài thực hành, em đã xây dựng được ứng dụng tính điểm học tập sử dụng Express và Pug. Ứng dụng có thể tiếp nhận dữ liệu bằng phương thức POST, tính điểm trung bình, xếp loại học tập và kiểm tra dữ liệu đầu vào. Đồng thời, em đã tìm hiểu cách đưa ứng dụng lên hosting thông qua GitHub.
