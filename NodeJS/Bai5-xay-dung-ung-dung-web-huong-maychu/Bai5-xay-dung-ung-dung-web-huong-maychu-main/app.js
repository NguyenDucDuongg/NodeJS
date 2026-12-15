
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());

// Trang chủ API
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API quản lý công việc đang hoạt động!',
        endpoints: '/api/tasks'
    });
});

// Đăng ký routes
app.use('/api/tasks', taskRoutes);

// Không tìm thấy API
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Không tìm thấy API'
    });
});

// Xử lý lỗi máy chủ
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: 'Lỗi máy chủ nội bộ'
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server chạy tại http://localhost:${PORT}`);
    });
};

startServer();
