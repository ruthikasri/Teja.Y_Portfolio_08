/* ==========================================
   theme.js
   Dark / Light Theme Toggle
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const themeBtn = document.getElementById("theme-toggle");
    const body = document.body;

    // ==========================
    // Load Saved Theme
    // ==========================

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {

        body.classList.add("light-theme");
        updateIcon(true);

    } else {

        body.classList.remove("light-theme");
        updateIcon(false);

    }

    // ==========================
    // Toggle Theme
    // ==========================

    themeBtn.addEventListener("click", () => {

        body.classList.toggle("light-theme");

        const isLight = body.classList.contains("light-theme");

        if (isLight) {

            localStorage.setItem("theme", "light");

        } else {

            localStorage.setItem("theme", "dark");

        }

        updateIcon(isLight);

    });

    // ==========================
    // Update Theme Icon
    // ==========================

    function updateIcon(isLight) {

        const icon = themeBtn.querySelector("i");

        if (!icon) return;

        if (isLight) {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        } else {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    }

});