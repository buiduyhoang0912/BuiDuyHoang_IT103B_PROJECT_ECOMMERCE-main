const allHearts = document.querySelectorAll(".heart");
for (let i = 0; i < allHearts.length; i++) {
    allHearts[i].addEventListener("click", (e) => {
        const currentIcon = e.currentTarget; 
        if (currentIcon.getAttribute("src").includes("../icon/like1.png")) {
            currentIcon.src = "../icon/like2.png";
        } else {
            currentIcon.src = "../icon/like1.png";
        }
    });
}
