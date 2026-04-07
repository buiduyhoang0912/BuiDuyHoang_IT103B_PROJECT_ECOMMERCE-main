document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("modal-dangxuat");
    const nutLogout = document.getElementById("nut-logout");
    const nutHuy = document.getElementById("nut-huy");
    const nutXacNhan = document.getElementById("nut-xac-nhan-logout");
    nutLogout.addEventListener("click", function () {
        modal.style.display = "flex";
    });
    nutHuy.addEventListener("click", function () {
        modal.style.display = "none";
    });
    nutXacNhan.addEventListener("click", function () {
        window.location.href = "trangdangnhap.html";
    });
    window.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});