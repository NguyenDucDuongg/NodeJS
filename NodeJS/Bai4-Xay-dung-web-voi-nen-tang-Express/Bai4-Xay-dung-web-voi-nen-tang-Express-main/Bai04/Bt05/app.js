
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(logger);

app.get('/', (req, res) => {
    res.redirect('/books');
});

app.use('/books', bookRoutes);

app.use((req, res, next) => {
    const error = new Error('Không tìm thấy trang!');
    error.status = 404;
    next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`BookManager đang chạy tại http://localhost:${PORT}`);
});
