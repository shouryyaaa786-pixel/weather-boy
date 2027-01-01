let themeBtn = document.querySelectorAll(".theme-btn");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;

    localStorage.setItem("stheme", theme);
    themeBtn.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.theme === theme);
    });
}

let savedTheme = localStorage.getItem("stheme");
setTheme(savedTheme || "minimal");

themeBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        setTheme(btn.dataset.theme);
    });
});