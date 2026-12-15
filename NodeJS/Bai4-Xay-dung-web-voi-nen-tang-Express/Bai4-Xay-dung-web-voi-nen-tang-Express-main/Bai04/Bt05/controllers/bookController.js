
const Book = require('../models/bookModel');

function validateBook(body) {
    const { code, name, author, category, year, quantity } = body;

    if (!code?.trim() || !name?.trim() ||
        !author?.trim() || !category?.trim()) {
        return 'Vui lòng nhập đầy đủ thông tin sách!';
    }

    const y = Number(year);
    const q = Number(quantity);

    if (year === '' || !Number.isInteger(y) ||
        y < 1000 || y > Book.currentYear) {
        return 'Năm xuất bản không hợp lệ!';
    }

    if (quantity === '' || !Number.isInteger(q) || q < 0) {
        return 'Số lượng phải là số nguyên không âm!';
    }

    return null;
}

function getBookData(body) {
    return {
        code: body.code.trim(),
        name: body.name.trim(),
        author: body.author.trim(),
        category: body.category.trim(),
        year: Number(body.year),
        quantity: Number(body.quantity)
    };
}

exports.index = (req, res) => {
    const books = Book.getAll();

    res.render('books', {
        title: 'Quản lý thư viện',
        books,
        keyword: '',
        total: books.length
    });
};

exports.detail = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error('Không tìm thấy sách!');
        error.status = 404;
        return next(error);
    }

    res.render('detail', {
        title: 'Chi tiết sách',
        book
    });
};

exports.addForm = (req, res) => {
    res.render('form', {
        title: 'Thêm sách mới',
        heading: 'Thêm sách mới',
        action: '/books/add',
        book: {},
        error: null,
        currentYear: Book.currentYear
    });
};

exports.add = (req, res, next) => {
    const error = validateBook(req.body);

    if (error) {
        return res.status(400).render('form', {
            title: 'Thêm sách mới',
            heading: 'Thêm sách mới',
            action: '/books/add',
            book: req.body,
            error,
            currentYear: Book.currentYear
        });
    }

    const data = getBookData(req.body);

    if (Book.codeExists(data.code)) {
        return res.status(400).render('form', {
            title: 'Thêm sách mới',
            heading: 'Thêm sách mới',
            action: '/books/add',
            book: req.body,
            error: 'Mã sách đã tồn tại!',
            currentYear: Book.currentYear
        });
    }

    try {
        Book.add(data);
        res.redirect('/books');
    } catch (err) {
        next(err);
    }
};

exports.editForm = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error('Không tìm thấy sách!');
        error.status = 404;
        return next(error);
    }

    res.render('form', {
        title: 'Sửa thông tin sách',
        heading: 'Cập nhật sách',
        action: `/books/edit/${book.id}`,
        book,
        error: null,
        currentYear: Book.currentYear
    });
};

exports.update = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error('Không tìm thấy sách!');
        error.status = 404;
        return next(error);
    }

    const error = validateBook(req.body);

    if (error) {
        return res.status(400).render('form', {
            title: 'Sửa thông tin sách',
            heading: 'Cập nhật sách',
            action: `/books/edit/${book.id}`,
            book: { ...req.body, id: book.id },
            error,
            currentYear: Book.currentYear
        });
    }

    const data = getBookData(req.body);

    if (Book.codeExists(data.code, book.id)) {
        return res.status(400).render('form', {
            title: 'Sửa thông tin sách',
            heading: 'Cập nhật sách',
            action: `/books/edit/${book.id}`,
            book: { ...req.body, id: book.id },
            error: 'Mã sách đã được sử dụng!',
            currentYear: Book.currentYear
        });
    }

    try {
        Book.update(book.id, data);
        res.redirect('/books');
    } catch (err) {
        next(err);
    }
};

exports.delete = (req, res, next) => {
    try {
        const deleted = Book.remove(req.params.id);

        if (!deleted) {
            const error = new Error('Không tìm thấy sách cần xóa!');
            error.status = 404;
            return next(error);
        }

        res.redirect('/books');
    } catch (err) {
        next(err);
    }
};

exports.search = (req, res) => {
    const keyword = (req.query.keyword || '').trim();
    const books = Book.search(keyword);

    res.render('books', {
        title: 'Tìm kiếm sách',
        books,
        keyword,
        total: books.length
    });
};
