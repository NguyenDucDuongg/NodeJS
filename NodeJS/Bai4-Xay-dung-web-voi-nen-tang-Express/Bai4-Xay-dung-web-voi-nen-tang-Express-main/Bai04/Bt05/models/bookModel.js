
const currentYear = new Date().getFullYear();

let books = [
    { id: 1, code: 'S001', name: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng', year: 1936, quantity: 12 },
    { id: 2, code: 'S002', name: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 1988, quantity: 8 },
    { id: 3, code: 'S003', name: 'Tuổi Trẻ Đáng Giá Bao Nhiêu', author: 'Rosie Nguyễn', category: 'Kỹ năng', year: 2016, quantity: 15 },
    { id: 4, code: 'S004', name: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 1941, quantity: 10 },
    { id: 5, code: 'S005', name: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ', author: 'Nguyễn Nhật Ánh', category: 'Văn học', year: 2008, quantity: 6 },
    { id: 6, code: 'S006', name: 'Harry Potter', author: 'J.K. Rowling', category: 'Giả tưởng', year: 1997, quantity: 9 },
    { id: 7, code: 'S007', name: 'Tôi Tài Giỏi, Bạn Cũng Thế', author: 'Adam Khoo', category: 'Kỹ năng', year: 2005, quantity: 7 },
    { id: 8, code: 'S008', name: 'Mắt Biếc', author: 'Nguyễn Nhật Ánh', category: 'Tiểu thuyết', year: 1990, quantity: 11 },
    { id: 9, code: 'S009', name: 'Lập Trình JavaScript', author: 'David Flanagan', category: 'Công nghệ', year: 2020, quantity: 5 },
    { id: 10, code: 'S010', name: 'Clean Code', author: 'Robert C. Martin', category: 'Công nghệ', year: 2008, quantity: 4 }
];

function getAll() {
    return books;
}

function getById(id) {
    return books.find(book => book.id === Number(id));
}

function add(data) {
    const newId = books.length
        ? Math.max(...books.map(book => book.id)) + 1
        : 1;

    const newBook = {
        id: newId,
        ...data
    };

    books.push(newBook);
    return newBook;
}

function update(id, data) {
    const index = books.findIndex(book => book.id === Number(id));

    if (index === -1) return false;

    books[index] = {
        ...books[index],
        ...data
    };

    return true;
}

function remove(id) {
    const oldLength = books.length;
    books = books.filter(book => book.id !== Number(id));
    return books.length < oldLength;
}

function search(keyword) {
    const key = keyword.toLowerCase().trim();

    if (!key) return books;

    return books.filter(book =>
        book.name.toLowerCase().includes(key) ||
        book.author.toLowerCase().includes(key) ||
        book.category.toLowerCase().includes(key) ||
        book.code.toLowerCase().includes(key)
    );
}

function codeExists(code, exceptId = null) {
    return books.some(book =>
        book.code.toLowerCase() === code.toLowerCase() &&
        book.id !== Number(exceptId)
    );
}

module.exports = {
    currentYear,
    getAll,
    getById,
    add,
    update,
    remove,
    search,
    codeExists
};
