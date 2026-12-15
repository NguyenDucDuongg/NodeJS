
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index', { title: 'SmartGrade - Tính điểm học tập' });
});

app.post('/calculate', (req, res, next) => {
    try {
        const { fullname, regular, midterm, final } = req.body;

        if (!fullname || !fullname.trim()) {
            return res.status(400).render('index', {
                title: 'SmartGrade',
                error: 'Vui lòng nhập họ tên!'
            });
        }

        const tx = Number(regular);
        const gk = Number(midterm);
        const ck = Number(final);

        if (
            regular === '' || midterm === '' || final === '' ||
            !Number.isFinite(tx) ||
            !Number.isFinite(gk) ||
            !Number.isFinite(ck) ||
            [tx, gk, ck].some(d => d < 0 || d > 10)
        ) {
            return res.status(400).render('index', {
                title: 'SmartGrade',
                error: 'Điểm phải là số từ 0 đến 10!'
            });
        }

        const average = tx * 0.2 + gk * 0.3 + ck * 0.5;

        let rank;

        if (average >= 8.5) rank = 'Giỏi';
        else if (average >= 7) rank = 'Khá';
        else if (average >= 5) rank = 'Trung bình';
        else if (average >= 3.5) rank = 'Yếu';
        else rank = 'Kém';

        res.render('result', {
            title: 'Kết quả học tập',
            fullname: fullname.trim(),
            tx,
            gk,
            ck,
            average: average.toFixed(2),
            rank
        });

    } catch (error) {
        next(error);
    }
});

app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang!');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Đã xảy ra lỗi máy chủ!');
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
