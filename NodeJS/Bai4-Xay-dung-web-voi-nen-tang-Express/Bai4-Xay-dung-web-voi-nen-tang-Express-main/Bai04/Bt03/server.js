
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

let totalRequests = 0;

app.use((req, res, next) => {
    totalRequests++;
    next();
});

app.use((req, res, next) => {
    const time = new Date().toLocaleString("vi-VN");

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

app.get("/news", (req, res) => {
    res.status(200).sendFile(
        path.join(__dirname, "public", "news.html")
    );
});

app.get("/admin", (req, res) => {
    const code = req.query.code;

    if (code !== "1234") {
        return res.status(403).send(`
            <h1>403 - Forbidden</h1>
            <p>Bạn không có quyền truy cập trang quản trị.</p>
            <a href="/">Quay lại trang chủ</a>
        `);
    }

    res.status(200).sendFile(
        path.join(__dirname, "public", "admin.html")
    );
});

app.get("/stats", (req, res) => {
    res.status(200).send(`
        <h1>Thống kê hệ thống</h1>
        <h2>Tổng số yêu cầu: ${totalRequests}</h2>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>Trang bạn tìm kiếm không tồn tại.</p>
        <a href="/">Quay lại trang chủ</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
