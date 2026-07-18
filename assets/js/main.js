/* ==========================================
   main.js
   Tharun Teja Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Initialize AOS
    ========================================== */

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    /* ==========================================
       Loader
    ========================================== */

    window.addEventListener("load", () => {

        const loader = document.getElementById("loader");

        if (loader) {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);

        }

    });

    /* ==========================================
       Mobile Menu
    ========================================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (navLinks.classList.contains("active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

    }

    /* ==========================================
       Close Menu After Click
    ========================================== */

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            if (navLinks) {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

    });

    /* ==========================================
       Sticky Navbar
    ========================================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("sticky");

        } else {

            navbar.classList.remove("sticky");

        }

    });

    /* ==========================================
       Scroll Progress Bar
    ========================================== */

    const progressBar = document.getElementById("progress-bar");

    window.addEventListener("scroll", () => {

        if (!progressBar) return;

        const scrollTop = window.scrollY;

        const docHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = (scrollTop / docHeight) * 100;

        progressBar.style.width = progress + "%";

    });

    /* ==========================================
       Active Navigation
    ========================================== */

    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    /* ==========================================
       Smooth Scroll
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /* ==========================================
       Reveal Elements
    ========================================== */

    const revealElements = document.querySelectorAll(".card");

    const reveal = () => {

        revealElements.forEach(card => {

            const windowHeight = window.innerHeight;
            const revealTop = card.getBoundingClientRect().top;
            const revealPoint = 120;

            if (revealTop < windowHeight - revealPoint) {

                card.classList.add("fade-up");

            }

        });

    };

    window.addEventListener("scroll", reveal);

    reveal();

    /* ==========================================
       Back To Top Button
    ========================================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    topBtn.id = "backToTop";

    document.body.appendChild(topBtn);

    topBtn.style.cssText = `
        position:fixed;
        right:25px;
        bottom:25px;
        width:50px;
        height:50px;
        border:none;
        border-radius:50%;
        cursor:pointer;
        display:none;
        z-index:999;
        background:#38BDF8;
        color:#fff;
        font-size:18px;
        box-shadow:0 10px 25px rgba(0,0,0,.25);
        transition:.3s;
    `;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

});