// --- HÀM KHỞI TẠO HỆ THỐNG (CẢI TIẾN) ---
function khoiTaoHeThong() {
    // 1. Lấy dữ liệu hiện có
    let du_lieu = localStorage.getItem("nguoidung");
    let danhSachNguoiDung = [];

    try {
        // Kiểm tra nếu có dữ liệu và đúng định dạng mảng
        if (du_lieu) {
            danhSachNguoiDung = JSON.parse(du_lieu);
            if (!Array.isArray(danhSachNguoiDung)) danhSachNguoiDung = [];
        }
    } catch (e) {
        danhSachNguoiDung = []; // Nếu lỗi parse JSON thì reset
    }

    // 2. Định nghĩa danh sách Admin chuẩn
    const adminsMacDinh = [
        { email: "admin@gmail.com", matkhau: "123456", role: "admin" },
        { email: "admin2@gmail.com", matkhau: "123456", role: "admin" }
    ];

    // 3. Kiểm tra xem Admin đã tồn tại chưa, nếu chưa thì thêm vào
    let coThayDoi = false;
    adminsMacDinh.forEach(admin => {
        let tonTai = danhSachNguoiDung.some(user => user.email === admin.email);
        if (!tonTai) {
            danhSachNguoiDung.push(admin);
            coThayDoi = true;
        }
    });

    // 4. Chỉ lưu lại khi có sự thay đổi (tiết kiệm tài nguyên)
    if (coThayDoi) {
        localStorage.setItem("nguoidung", JSON.stringify(danhSachNguoiDung));
        console.log("Hệ thống: Đã cập nhật danh sách Admin mới nhất.");
    }
}

// Chạy ngay khi load trang
khoiTaoHeThong();

// --- CÁC HÀM GIAO DIỆN ---
function hienloi(input, span, mess) {
    span.innerText = mess;
    input.style.border = "2px solid #ff4d4d"; // Màu đỏ rõ ràng hơn
    input.classList.add("rung-canh-bao"); // Có thể thêm hiệu ứng rung nếu muốn
}

function anloi(input, span) {
    span.innerText = "";
    input.style.border = "1px solid #ccc";
}

// --- HÀM XỬ LÝ ĐĂNG NHẬP ---
function xuly() {
    // Lấy các element
    const email_nhap = document.getElementById("email");
    const matkhau_nhap = document.getElementById("matkhau");
    const loi_email = document.getElementById("loiemail");
    const loi_matkhau = document.getElementById("loimatkhau");

    // Lấy giá trị
    const val_email = email_nhap.value.trim();
    const val_matkhau = matkhau_nhap.value.trim();

    // Reset lỗi
    anloi(email_nhap, loi_email);
    anloi(matkhau_nhap, loi_matkhau);

    // 1. Kiểm tra bỏ trống
    let hopLe = true;
    if (val_email === "") {
        hienloi(email_nhap, loi_email, "Vui lòng nhập Email");
        hopLe = false;
    }
    if (val_matkhau === "") {
        hienloi(matkhau_nhap, loi_matkhau, "Vui lòng nhập mật khẩu");
        hopLe = false;
    }
    if (!hopLe) return;

    // 2. Lấy dữ liệu mới nhất từ LocalStorage
    const ds = JSON.parse(localStorage.getItem("nguoidung")) || [];

    // 3. Tìm tài khoản khớp
    const taiKhoanKhop = ds.find(user => 
        user.email.toLowerCase() === val_email.toLowerCase() && 
        user.matkhau === val_matkhau
    );

    if (taiKhoanKhop) {
        // Lưu thông tin người dùng đang đăng nhập (Session) nếu cần dùng ở trang sau
        sessionStorage.setItem("current_user", JSON.stringify(taiKhoanKhop));

        if (taiKhoanKhop.role === "admin") {
            window.location.href = "../codehtml/quanlydanhmucsanpham.html";
        } else {
            window.location.href = "../codehtml/trangchu.html";
        }
    } else {
        // Sai thông tin
        hienloi(matkhau_nhap, loi_matkhau, "Email hoặc mật khẩu không chính xác!");
    }
}