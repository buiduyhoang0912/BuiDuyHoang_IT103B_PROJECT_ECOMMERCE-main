/* ==========================================================================
   1. KHỞI TẠO DỮ LIỆU VÀ BIẾN TOÀN CỤC
   ========================================================================== */
var danh_sach_sanpham = [
    { ma: 'SP001', ten: 'Iphone 12 Pro', gia: '12.000.000', soluong: 10, giamgia: '0', trangthai: 'Đang hoạt động' },
    { ma: 'SP002', ten: 'Samsung Galaxy X20', gia: '21.000.000', soluong: 100, giamgia: '5', trangthai: 'Ngừng hoạt động' },
    { ma: 'SP003', ten: 'Oppo Reno 8', gia: '8.500.000', soluong: 50, giamgia: '10', trangthai: 'Đang hoạt động' },
    { ma: 'SP004', ten: 'Xiaomi Mi 11', gia: '15.000.000', soluong: 20, giamgia: '2', trangthai: 'Ngừng hoạt động' },
    { ma: 'SP005', ten: 'Iphone 14 Pro', gia: '25.000.000', soluong: 5, giamgia: '0', trangthai: 'Đang hoạt động' },
    { ma: 'SP001', ten: 'Iphone 12 Pro', gia: '12.000.000', soluong: 10, giamgia: '0', trangthai: 'Đang hoạt động' },
    { ma: 'SP002', ten: 'Samsung Galaxy X20', gia: '21.000.000', soluong: 100, giamgia: '5', trangthai: 'Ngừng hoạt động' },
    { ma: 'SP003', ten: 'Oppo Reno 8', gia: '8.500.000', soluong: 50, giamgia: '10', trangthai: 'Đang hoạt động' },
    { ma: 'SP004', ten: 'Xiaomi Mi 11', gia: '15.000.000', soluong: 20, giamgia: '2', trangthai: 'Ngừng hoạt động' },
    { ma: 'SP005', ten: 'Iphone 14 Pro', gia: '25.000.000', soluong: 5, giamgia: '0', trangthai: 'Đang hoạt động' },

];

var trang_hien_tai = 1;
var so_dong_tren_trang = 2;

/* 2. HÀM HIỂN THỊ , PHÂN TRANG */

function renderBang() {
    var vung_du_lieu = document.querySelector("tbody");
    var bat_dau = (trang_hien_tai - 1) * so_dong_tren_trang;
    var ket_thuc = bat_dau + so_dong_tren_trang;
    var du_lieu_trang = danh_sach_sanpham.slice(bat_dau, ket_thuc);

    var chuoi_html = "";
    for (var i = 0; i < du_lieu_trang.length; i++) {
        var sp = du_lieu_trang[i];
        var class_trang_thai = (sp.trangthai === "Đang hoạt động") ? "trangthaion" : "trangthaioff";

        chuoi_html += `
            <tr>
                <td>${sp.ma}</td>
                <td>${sp.ten}</td>
                <td>${sp.gia} đ</td>
                <td>${sp.soluong}</td>
                <td>${sp.giamgia}%</td>
                <td><span class="tt ${class_trang_thai}"><i class="dot"></i> ${sp.trangthai}</span></td>
                <td>
                    <button class="nut_hanh_dong" onclick="xoa_sanpham('${sp.ma}')">
                        <img src="../img/Button.png" alt="Xóa">
                    </button>
                    <button class="nut_hanh_dong" onclick="sua_sanpham('${sp.ma}')">
                        <img src="../img/Button (1).png" alt="Sửa">
                    </button>
                </td>
            </tr>`;
    }
    vung_du_lieu.innerHTML = chuoi_html;
    renderNutPhanTrang();
}

function renderNutPhanTrang() {
    var vung_phan_trang = document.querySelector(".phantrang");
    var tong_so_trang = Math.ceil(danh_sach_sanpham.length / so_dong_tren_trang);
    var html_nut = "";

    html_nut += `<button onclick="doiTrang(${trang_hien_tai - 1})" ${trang_hien_tai === 1 ? 'disabled' : ''}><img src="../img/muitenngang.png"></button>`;

    for (var i = 1; i <= tong_so_trang; i++) {
        var lop_active = (i === trang_hien_tai) ? "trangactive" : "";
        html_nut += `<button class="${lop_active}" onclick="doiTrang(${i})">${i}</button>`;
    }

    html_nut += `<button onclick="doiTrang(${trang_hien_tai + 1})" ${trang_hien_tai === tong_so_trang ? 'disabled' : ''}><img src="../img/next.png"></button>`;

    vung_phan_trang.innerHTML = html_nut;
}

function doiTrang(so_trang) {
    trang_hien_tai = so_trang;
    renderBang();
}

/* ==========================================================================
   3. CÁC HÀM NGHIỆP VỤ (XÓA, MỞ MODAL SỬA)
   ========================================================================== */

function xoa_sanpham(maSP) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm " + maSP + " không?")) {
        var mang_moi = [];
        for (var i = 0; i < danh_sach_sanpham.length; i++) {
            if (danh_sach_sanpham[i].ma !== maSP) {
                mang_moi.push(danh_sach_sanpham[i]);
            }
        }
        danh_sach_sanpham = mang_moi;

        var tong_so_trang = Math.ceil(danh_sach_sanpham.length / so_dong_tren_trang);
        if (trang_hien_tai > tong_so_trang && trang_hien_tai > 1) {
            trang_hien_tai = tong_so_trang;
        }
        renderBang();
    }
}

function sua_sanpham(ma) {
    const modalEdit = document.getElementById("modalCapNhat");
    var sp = null;
    for (var i = 0; i < danh_sach_sanpham.length; i++) {
        if (danh_sach_sanpham[i].ma === ma) {
            sp = danh_sach_sanpham[i];
            break;
        }
    }

    if (sp) {
        // Đổ dữ liệu vào modal
        const inputs = modalEdit.querySelectorAll("input[type='text']");
        inputs[0].value = sp.ma;
        inputs[1].value = sp.ten;
        inputs[2].value = sp.soluong;
        inputs[3].value = sp.gia;
        inputs[4].value = sp.giamgia;

        if (sp.trangthai === "Đang hoạt động") {
            document.getElementById("sua_on").checked = true;
        } else {
            document.getElementById("sua_off").checked = true;
        }

        // Reset lỗi cũ nếu có
        modalEdit.querySelectorAll(".chu_loi").forEach(l => l.style.display = "none");
        modalEdit.querySelectorAll("input").forEach(i => i.classList.remove("vien_do"));

        modalEdit.style.display = "flex";
    }
}

/* 4. KHỞI TẠO VÀ XỬ LÝ SỰ KIỆN TRONG DOM*/

document.addEventListener("DOMContentLoaded", function () {
    const modalThem = document.getElementById("modalThem");
    const modalCapNhat = document.getElementById("modalCapNhat");
    const nutMoThem = document.querySelector(".nutthem");

    // --- MỞ MODAL THÊM ---
    if (nutMoThem) {
        nutMoThem.onclick = function () {
            modalThem.querySelectorAll("input[type='text'], textarea").forEach(i => {
                i.value = "";
                i.classList.remove("vien_do");
            });
            modalThem.querySelectorAll(".chu_loi").forEach(l => l.style.display = "none");
            modalThem.style.display = "flex";
        };
    }

    // --- XỬ LÝ NÚT XÁC NHẬN THÊM (CHỈ HIỆN LỖI KHI SAI) ---
    const nutXacNhanThem = modalThem.querySelector(".nut_them");
    if (nutXacNhanThem) {
        nutXacNhanThem.onclick = function () {
            const inputs = modalThem.querySelectorAll("input[type='text']");
            let hopLe = true;

            // Kiểm tra Mã SP
            if (inputs[0].value.trim() === "") {
                inputs[0].classList.add("vien_do");
                modalThem.querySelectorAll(".chu_loi")[0].style.display = "block";
                hopLe = false;
            } else {
                inputs[0].classList.remove("vien_do");
                modalThem.querySelectorAll(".chu_loi")[0].style.display = "none";
            }

            // Kiểm tra Tên SP
            if (inputs[1].value.trim() === "") {
                inputs[1].classList.add("vien_do");
                modalThem.querySelectorAll(".chu_loi")[1].style.display = "block";
                hopLe = false;
            } else {
                inputs[1].classList.remove("vien_do");
                modalThem.querySelectorAll(".chu_loi")[1].style.display = "none";
            }

            if (hopLe) {
                const trangThai = modalThem.querySelector("input[name='status']:checked").parentElement.innerText.trim();
                danh_sach_sanpham.push({
                    ma: inputs[0].value.trim(),
                    ten: inputs[1].value.trim(),
                    gia: inputs[3].value || "0",
                    soluong: inputs[2].value || "0",
                    giamgia: inputs[4].value || "0",
                    trangthai: (trangThai.includes("Đang")) ? "Đang hoạt động" : "Ngừng hoạt động"
                });
                modalThem.style.display = "none";
                renderBang();
            }
        };
    }

    // --- XỬ LÝ NÚT XÁC NHẬN CẬP NHẬT ---
    const nutXacNhanSua = modalCapNhat.querySelector(".nut_them");
    if (nutXacNhanSua) {
        nutXacNhanSua.onclick = function () {
            const inputs = modalCapNhat.querySelectorAll("input[type='text']");
            const maSua = inputs[0].value;
            const tenMoi = inputs[1].value.trim();

            if (tenMoi === "") {
                inputs[1].classList.add("vien_do");
                modalCapNhat.querySelectorAll(".chu_loi")[1].style.display = "block";
                return;
            }

            for (let i = 0; i < danh_sach_sanpham.length; i++) {
                if (danh_sach_sanpham[i].ma === maSua) {
                    danh_sach_sanpham[i].ten = tenMoi;
                    danh_sach_sanpham[i].soluong = inputs[2].value;
                    danh_sach_sanpham[i].gia = inputs[3].value;
                    danh_sach_sanpham[i].giamgia = inputs[4].value;
                    danh_sach_sanpham[i].trangthai = document.getElementById("sua_on").checked ? "Đang hoạt động" : "Ngừng hoạt động";
                    break;
                }
            }
            modalCapNhat.style.display = "none";
            renderBang();
        };
    }

    // --- ĐÓNG MODAL ---
    document.querySelectorAll(".nut_tat, .nut_huy").forEach(nut => {
        nut.onclick = function () {
            this.closest(".khung_ngoai_modal").style.display = "none";
        };
    });

    // --- LOGIC TĂNG GIẢM SỐ ---
    document.querySelectorAll(".nhap_so_tuy_chinh").forEach(nhom => {
        const input = nhom.querySelector("input");
        nhom.querySelector(".nut_len").onclick = () => {
            let v = parseInt(input.value.replace(/\./g, '')) || 0;
            v++;
            input.value = (v > 1000) ? v.toLocaleString('vi-VN') : v;
        };
        nhom.querySelector(".nut_xuong").onclick = () => {
            let v = parseInt(input.value.replace(/\./g, '')) || 0;
            if (v > 0) {
                v--;
                input.value = (v > 1000) ? v.toLocaleString('vi-VN') : v;
            }
        };
    });

    // Click ra ngoài để đóng
    window.onclick = function (event) {
        if (event.target.classList.contains("khung_ngoai_modal")) {
            event.target.style.display = "none";
        }
    };

    renderBang();
});