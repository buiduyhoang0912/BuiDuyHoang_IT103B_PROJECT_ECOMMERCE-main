function dangky() {
    // 1. Reset lỗi và viền đỏ
    var tatcaloi = document.querySelectorAll(".loi");
    for (var i = 0; i < tatcaloi.length; i++) {
        tatcaloi[i].innerText = "";
    }

    var allinput = document.querySelectorAll("input");
    for (var j = 0; j < allinput.length; j++) {
        allinput[j].classList.remove("vien_do");
    }

    // 2. Lấy giá trị từ các ô input
    var ho = document.getElementById("hotendem").value.trim();
    var ten = document.getElementById("ten").value.trim();
    var email = document.getElementById("email").value.trim();
    var pass = document.getElementById("pass").value.trim();
    var xacthuc = document.getElementById("xacthuc").value.trim();
    var dongy = document.getElementById("check_dongy").checked;

    var hople = true;

    // 3. Kiểm tra các điều kiện (Validate)
    if (ho === "") {
        document.getElementById("loihotendem").innerText = "Họ tên đệm không được để trống";
        document.getElementById("hotendem").classList.add("vien_do");
        hople = false;
    }
    if (ten === "") {
        document.getElementById("loiten").innerText = "Tên không được để trống";
        document.getElementById("ten").classList.add("vien_do");
        hople = false;
    }

    // --- KIỂM TRA EMAIL VÀ TRÙNG LẶP DÙNG FOR ---
    var mauemail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (email === "") {
        document.getElementById("loiemail").innerText = "Email không được để trống";
        document.getElementById("email").classList.add("vien_do");
        hople = false;
    } else if (!mauemail.test(email)) {
        document.getElementById("loiemail").innerText = "Email phải đúng định dạng";
        document.getElementById("email").classList.add("vien_do");
        hople = false;
    } else {
        // Lấy dữ liệu cũ về
        var duLieuCu = localStorage.getItem("nguoidung");
        if (duLieuCu) {
            var danhSachUser = JSON.parse(duLieuCu);
            // Dùng vòng lặp for để tìm xem email có tồn tại chưa
            for (var k = 0; k < danhSachUser.length; k++) {
                if (email === danhSachUser[k].email) {
                    document.getElementById("loiemail").innerText = "Email đã tồn tại, vui lòng dùng email khác";
                    document.getElementById("email").classList.add("vien_do");
                    hople = false;
                    break; // Thoát vòng lặp ngay khi tìm thấy trùng
                }
            }
        }
    }

    // Kiểm tra Mật khẩu
    if (pass === "") {
        document.getElementById("loipass").innerText = "Mật khẩu không được để trống";
        document.getElementById("pass").classList.add("vien_do");
        hople = false;
    } else if (pass.length < 8) {
        document.getElementById("loipass").innerText = "Mật khẩu phải từ 8 kí tự";
        document.getElementById("pass").classList.add("vien_do");
        hople = false;
    }

    // Xác nhận mật khẩu
    if (xacthuc === "") {
        document.getElementById("loixacthuc").innerText = "Xác nhận mật khẩu không được để trống";
        document.getElementById("xacthuc").classList.add("vien_do");
        hople = false;
    } else if (xacthuc !== pass) {
        document.getElementById("loixacthuc").innerText = "Mật khẩu không khớp";
        document.getElementById("xacthuc").classList.add("vien_do");
        hople = false;
    }

    // Điều khoản
    if (dongy == false) {
        document.getElementById("chuadongy").innerText = "Bạn chưa đồng ý điều khoản";
        hople = false;
    }

    if (hople == true) {
        var userMoi = {
            ho: ho,
            ten: ten,
            email: email,
            matkhau: pass
        };
        var danhSachUser = [];
        var duLieuHienTai = localStorage.getItem("nguoidung");
        if (duLieuHienTai) {
            danhSachUser = JSON.parse(duLieuHienTai);
        }
        danhSachUser.push(userMoi);
        localStorage.setItem("nguoidung", JSON.stringify(danhSachUser));
        window.location.href = "../codehtml/trangdangnhap.html";
    }
}