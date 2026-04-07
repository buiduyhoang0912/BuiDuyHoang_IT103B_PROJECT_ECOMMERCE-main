/* ==========================================================================
   1. KHỞI TẠO DỮ LIỆU & BIẾN TOÀN CỤC
   ========================================================================== */
var du_lieu_mac_dinh = [
    { ma: 'DM001', ten: 'Quần áo', trangthai: 'Đang hoạt động' },
    { ma: 'DM002', ten: 'Kính mắt', trangthai: 'Ngừng hoạt động' },
    { ma: 'DM003', ten: 'Giày dép', trangthai: 'Đang hoạt động' },
    { ma: 'DM004', ten: 'Thời trang nam', trangthai: 'Ngừng hoạt động' },
    { ma: 'DM005', ten: 'Thời trang nữ', trangthai: 'Ngừng hoạt động' },
    { ma: 'DM006', ten: 'Hoa quả', trangthai: 'Ngừng hoạt động' },
    { ma: 'DM007', ten: 'Rau', trangthai: 'Đang hoạt động' },
    { ma: 'DM008', ten: 'Điện thoại', trangthai: 'Ngừng hoạt động' }
];

var danh_sach_danhmuc = JSON.parse(localStorage.getItem("danh_sach_danhmuc")) || du_lieu_mac_dinh;
var trang_hien_tai = 1;
var so_dong_tren_trang = 2; 
var ma_cho_xoa = "";

function luuVaoLC() {
    localStorage.setItem("danh_sach_danhmuc", JSON.stringify(danh_sach_danhmuc));
}

/* ==========================================================================
   2. HÀM HIỂN THỊ CHÍNH (RENDER) - ĐÃ FIX LỌC & TÌM KIẾM
   ========================================================================== */
function renderBang() {
    var tbody = document.querySelector("tbody");
    var o_tim_kiem = document.querySelector(".timkiem input");
    var tu_khoa = o_tim_kiem ? o_tim_kiem.value.toLowerCase().trim() : "";
    var loc_tt = document.getElementById("loc_trang_thai").value;
    var kieu_sx = document.getElementById("sap_xep").value;

    var du_lieu_sau_loc = [];
    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        var item = danh_sach_danhmuc[i];
        var hop_le_tt = (loc_tt === "Tất cả" || item.trangthai === loc_tt);
        var hop_le_tk = (item.ten.toLowerCase().includes(tu_khoa));
        
        if (hop_le_tt && hop_le_tk) {
            du_lieu_sau_loc.push(item);
        }
    }

    if (kieu_sx === "ten_az") {
        du_lieu_sau_loc.sort((a, b) => a.ten.localeCompare(b.ten));
    } else if (kieu_sx === "ten_za") {
        du_lieu_sau_loc.sort((a, b) => b.ten.localeCompare(a.ten));
    }

    var du_lieu_hien_thi = [];
    var vung_phan_trang = document.querySelector(".phantrang");

    if (loc_tt !== "Tất cả") {
        du_lieu_hien_thi = du_lieu_sau_loc;
        vung_phan_trang.style.display = "none";
    } else {
        vung_phan_trang.style.display = "flex";
        var tong_so_trang = Math.ceil(du_lieu_sau_loc.length / so_dong_tren_trang) || 1;
        if (trang_hien_tai > tong_so_trang) trang_hien_tai = 1;

        var bat_dau = (trang_hien_tai - 1) * so_dong_tren_trang;
        for (var k = bat_dau; k < bat_dau + so_dong_tren_trang; k++) {
            if (du_lieu_sau_loc[k]) {
                du_lieu_hien_thi.push(du_lieu_sau_loc[k]);
            }
        }
        renderPhanTrang(du_lieu_sau_loc.length);
    }

    var html = "";
    for (var j = 0; j < du_lieu_hien_thi.length; j++) {
        var dm = du_lieu_hien_thi[j];
        var class_tt = (dm.trangthai === "Đang hoạt động") ? "trangthaion" : "trangthaioff";
        
        html += `<tr>
            <td>${dm.ma}</td>
            <td>${dm.ten}</td>
            <td><span class="tt ${class_tt}"><i class="dot"></i> ${dm.trangthai}</span></td>
            <td>
                <button class="nut_hanh_dong nut_xoa" onclick="xoa_danhmuc('${dm.ma}')"><img src="../img/Button.png"></button>
                <button class="nut_hanh_dong nut_sua" onclick="sua_danhmuc('${dm.ma}')"><img src="../img/Button (1).png"></button>
            </td>
        </tr>`;
    }

    tbody.innerHTML = html || '<tr><td colspan="4" style="text-align:center">Không có dữ liệu phù hợp</td></tr>';
}


function renderPhanTrang(tong) {
    var vung = document.querySelector(".phantrang");
    var tong_trang = Math.ceil(tong / so_dong_tren_trang) || 1;
    var html = `<button onclick="doiTrang(${trang_hien_tai - 1})" ${trang_hien_tai <= 1 ? 'disabled' : ''}><img src="../img/muitenngang.png"></button>`;
    
    for (var i = 1; i <= tong_trang; i++) {
        html += `<button class="${i === trang_hien_tai ? 'trangactive' : ''}" onclick="doiTrang(${i})">${i}</button>`;
    }
    
    html += `<button onclick="doiTrang(${trang_hien_tai + 1})" ${trang_hien_tai >= tong_trang ? 'disabled' : ''}><img src="../img/next.png"></button>`;
    vung.innerHTML = html;
}

function doiTrang(so) {
    trang_hien_tai = so;
    renderBang();
}

/* ==========================================================================
   3. CHỨC NĂNG THÊM MỚI (FIX BÁO ĐỎ & RADIO)
   ========================================================================== */
function moModal() {
    var modal = document.getElementById("myModal");
    var inputs = modal.querySelectorAll("input[type='text']");
    var logs = modal.querySelectorAll(".thong_bao_loi");

    // Reset sạch sẽ
    inputs[0].value = ""; inputs[1].value = "";
    inputs[0].style.borderColor = ""; inputs[1].style.borderColor = "";
    logs[0].style.display = "none"; logs[1].style.display = "none";
    
    // Mặc định radio "Đang hoạt động"
    document.getElementsByName("status")[0].checked = true;
    modal.style.display = "flex";
}

function themDanhMucMoi() {
    var modal = document.getElementById("myModal");
    var inputs = modal.querySelectorAll(".than_modal input[type='text']");
    var logs = modal.querySelectorAll(".thong_bao_loi");

    var ma = inputs[0].value.trim();
    var ten = inputs[1].value.trim();
    var check = true;

    // Kiểm tra trống Mã
    if (ma === "") {
        logs[0].style.display = "block";
        inputs[0].style.borderColor = "red";
        check = false;
    } else {
        logs[0].style.display = "none";
        inputs[0].style.borderColor = "";
    }

    // Kiểm tra trống Tên
    if (ten === "") {
        logs[1].style.display = "block";
        inputs[1].style.borderColor = "red";
        check = false;
    } else {
        logs[1].style.display = "none";
        inputs[1].style.borderColor = "";
    }

    if (!check) return;

    // Kiểm tra trùng mã
    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        if (danh_sach_danhmuc[i].ma === ma) {
            alert("Mã danh mục đã tồn tại!");
            return;
        }
    }

    // Lấy trạng thái từ Radio
    var tt = document.getElementsByName("status")[0].checked ? "Đang hoạt động" : "Ngừng hoạt động";

    danh_sach_danhmuc.push({ ma: ma, ten: ten, trangthai: tt });
    luuVaoLC();
    modal.style.display = "none";
    renderBang();
    hienToast("Thêm mới danh mục thành công!");
}

/* ==========================================================================
   4. CHỨC NĂNG SỬA & CẬP NHẬT
   ========================================================================== */
function sua_danhmuc(ma) {
    var dm = null;
    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        if (danh_sach_danhmuc[i].ma === ma) {
            dm = danh_sach_danhmuc[i];
            break;
        }
    }

    if (dm) {
        document.getElementById("sua_ma").value = dm.ma;
        document.getElementById("sua_ten").value = dm.ten;
        
        if (dm.trangthai === "Đang hoạt động") {
            document.getElementById("sua_on").checked = true;
        } else {
            document.getElementById("sua_off").checked = true;
        }
        
        document.getElementById("modal_cap_nhat").style.display = "flex";
    }
}

function luuThayDoi() {
    var ma = document.getElementById("sua_ma").value;
    var ten = document.getElementById("sua_ten").value.trim();
    var tt = document.getElementById("sua_on").checked ? "Đang hoạt động" : "Ngừng hoạt động";

    if (ten === "") {
        alert("Tên danh mục không được để trống!");
        return;
    }

    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        if (danh_sach_danhmuc[i].ma === ma) {
            danh_sach_danhmuc[i].ten = ten;
            danh_sach_danhmuc[i].trangthai = tt;
            break;
        }
    }

    luuVaoLC();
    document.getElementById("modal_cap_nhat").style.display = "none";
    renderBang();
    hienToast("Cập nhật thành công!");
}

/* ==========================================================================
   5. CHỨC NĂNG XÓA
   ========================================================================== */
function xoa_danhmuc(ma) {
    ma_cho_xoa = ma;
    var dm = null;
    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        if (danh_sach_danhmuc[i].ma === ma) {
            dm = danh_sach_danhmuc[i];
            break;
        }
    }
    document.getElementById("ten_sp_xoa").innerText = dm.ten;
    document.getElementById("modal_xac_nhan_xoa").style.display = "flex";
}

document.getElementById("nut_chot_xoa").onclick = function() {
    var mang_moi = [];
    for (var i = 0; i < danh_sach_danhmuc.length; i++) {
        if (danh_sach_danhmuc[i].ma !== ma_cho_xoa) {
            mang_moi.push(danh_sach_danhmuc[i]);
        }
    }
    danh_sach_danhmuc = mang_moi;
    luuVaoLC();
    renderBang();
    document.getElementById("modal_xac_nhan_xoa").style.display = "none";
    hienToast("Đã xóa danh mục thành công!");
};

/* ==========================================================================
   6. TIỆN ÍCH (TOAST, ĐÓNG MODAL) & KHỞI TẠO
   ========================================================================== */
function hienToast(msg) {
    var t = document.getElementById("toast_thanh_cong");
    t.querySelector(".mo_ta_toast").innerText = msg;
    t.classList.add("hien_thi");
    setTimeout(function() {
        t.classList.remove("hien_thi");
    }, 3000);
}

function dongModal() { document.getElementById("myModal").style.display = "none"; }
function dongModalCapNhat() { document.getElementById("modal_cap_nhat").style.display = "none"; }
function dongModalXoa() { document.getElementById("modal_xac_nhan_xoa").style.display = "none"; }
function dongToast() { document.getElementById("toast_thanh_cong").classList.remove("hien_thi"); }

// Lắng nghe sự kiện khi trang load xong
document.addEventListener("DOMContentLoaded", function () {
    renderBang();

    // Sự kiện Tìm kiếm
    document.querySelector(".timkiem input").oninput = renderBang;
    
    // Sự kiện Lọc & Sắp xếp
    document.getElementById("loc_trang_thai").onchange = renderBang;
    document.getElementById("sap_xep").onchange = renderBang;

    // Gán nút Thêm mới
    document.getElementById("nut_xac_nhan_them").onclick = themDanhMucMoi;
});