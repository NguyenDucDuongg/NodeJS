
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Sử dụng thư mục public để lưu CSS
app.use(express.static(path.join(__dirname, "public")));

// Menu điều hướng
const menu = [
    { name: "Trang chủ", url: "/" },
    { name: "Giới thiệu", url: "/about" },
    { name: "Kỹ năng", url: "/skills" },
    { name: "Sở thích", url: "/hobbies" },
    { name: "Liên hệ", url: "/contact" }
];

// Hàm tạo giao diện chung
function renderPage(title, content, currentUrl) {
    const navigation = menu.map(item => `
        <a href="${item.url}"
           class="${item.url === currentUrl ? "active" : ""}">
           ${item.name}
        </a>
    `).join("");

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | Website cá nhân</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <header>
            <div class="logo">DUONG<span>.</span></div>
            <nav>${navigation}</nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            <p>© 2026 Nguyễn Đức Dưỡng | Website giới thiệu cá nhân</p>
        </footer>
    </body>
    </html>
    `;
}

// Route trang chủ
app.get("/", (req, res) => {
    res.send(renderPage("Trang chủ", `
        <section class="hero">
            <div class="hero-content">
                <p class="tag">XIN CHÀO, MÌNH LÀ</p>
                <h1>Nguyễn Đức <span>Dưỡng</span></h1>
                <h2>Sinh viên Công nghệ thông tin</h2>
                <p>
                    Chào mừng bạn đến với website cá nhân của mình.
                    Đây là nơi chia sẻ thông tin, kỹ năng và sở thích.
                </p>
                <a href="/about" class="btn">Tìm hiểu về mình</a>
            </div>
            <div class="avatar">DD</div>
        </section>
    `, "/"));
});

// Route giới thiệu
app.get("/about", (req, res) => {
    res.send(renderPage("Giới thiệu", `
        <section class="section">
            <p class="tag">ABOUT ME</p>
            <h1>Giới thiệu <span>bản thân</span></h1>
            <div class="content-card">
                <h2>Xin chào!</h2>
                <p>
                    Mình là Nguyễn Đức Dưỡng, hiện đang là sinh viên
                    ngành Công nghệ thông tin.
                </p>
                <p>
                    Mình yêu thích công nghệ, lập trình và luôn muốn
                    học hỏi những kiến thức mới để phát triển bản thân.
                </p>
                <p><strong>Định hướng:</strong> Trở thành lập trình viên
                có kiến thức chuyên môn và kỹ năng thực tế.</p>
            </div>
        </section>
    `, "/about"));
});

// Route kỹ năng
app.get("/skills", (req, res) => {
    res.send(renderPage("Kỹ năng", `
        <section class="section">
            <p class="tag">MY SKILLS</p>
            <h1>Kỹ năng <span>của mình</span></h1>

            <div class="card-grid">
                <div class="content-card">
                    <h2>HTML & CSS</h2>
                    <p>Xây dựng cấu trúc và thiết kế giao diện website.</p>
                </div>
                <div class="content-card">
                    <h2>JavaScript</h2>
                    <p>Xử lý sự kiện và xây dựng chức năng cho website.</p>
                </div>
                <div class="content-card">
                    <h2>Node.js</h2>
                    <p>Xây dựng ứng dụng phía máy chủ bằng JavaScript.</p>
                </div>
                <div class="content-card">
                    <h2>MongoDB</h2>
                    <p>Làm quen với quản lý và lưu trữ dữ liệu.</p>
                </div>
            </div>
        </section>
    `, "/skills"));
});

// Route sở thích
app.get("/hobbies", (req, res) => {
    res.send(renderPage("Sở thích", `
        <section class="section">
            <p class="tag">MY HOBBIES</p>
            <h1>Sở thích <span>cá nhân</span></h1>

            <div class="card-grid">
                <div class="content-card">
                    <div class="emoji">💻</div>
                    <h2>Lập trình</h2>
                    <p>Tìm hiểu công nghệ và thực hành xây dựng ứng dụng.</p>
                </div>
                <div class="content-card">
                    <div class="emoji">🎮</div>
                    <h2>Chơi game</h2>
                    <p>Giải trí và thư giãn sau những giờ học tập.</p>
                </div>
                <div class="content-card">
                    <div class="emoji">🎵</div>
                    <h2>Nghe nhạc</h2>
                    <p>Nghe nhạc để thư giãn và tạo cảm hứng.</p>
                </div>
            </div>
        </section>
    `, "/hobbies"));
});

// Route liên hệ
app.get("/contact", (req, res) => {
    res.send(renderPage("Liên hệ", `
        <section class="section">
            <p class="tag">CONTACT ME</p>
            <h1>Liên hệ <span>với mình</span></h1>

            <div class="content-card contact-card">
                <h2>Rất vui khi được kết nối!</h2>
                <p>Họ tên: Nguyễn Đức Dưỡng</p>
                <p>Nghề nghiệp: Sinh viên</p>
                <p>Ngành học: Công nghệ thông tin</p>
                <p>Email: Bạn có thể bổ sung email của mình tại đây.</p>
            </div>
        </section>
    `, "/contact"));
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send(renderPage("404", `
        <section class="section error-page">
            <h1>404</h1>
            <h2>Không tìm thấy trang!</h2>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a href="/" class="btn">Quay về trang chủ</a>
        </section>
    `, ""));
});

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
