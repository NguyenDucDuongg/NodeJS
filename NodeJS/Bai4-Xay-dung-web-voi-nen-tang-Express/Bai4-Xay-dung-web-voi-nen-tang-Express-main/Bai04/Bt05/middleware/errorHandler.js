
module.exports = (err, req, res, next) => {
    console.error('Lỗi:', err.message);

    const status = err.status || 500;

    res.status(status).send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Lỗi hệ thống</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    padding: 60px 20px;
                    background: #f0f4fa;
                }
                h1 { color: #d94343; }
                a { color: #2466bb; }
            </style>
        </head>
        <body>
            <h1>${status} - Đã xảy ra lỗi</h1>
            <p>${status === 404 ? 'Không tìm thấy nội dung yêu cầu.' : 'Có lỗi xảy ra trong hệ thống.'}</p>
            <a href="/books">Quay lại trang chủ</a>
        </body>
        </html>
    `);
};
