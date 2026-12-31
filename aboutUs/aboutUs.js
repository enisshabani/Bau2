document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof ScrollReveal === 'undefined') {
        return;
    }

    ScrollReveal().reveal('.container1', {
        origin: 'bottom',
        distance: '20px',
        duration: 700,
        easing: 'ease-out',
        reset: false
    });

    ScrollReveal().reveal('.about-card', {
        origin: 'bottom',
        distance: '20px',
        duration: 700,
        interval: 80,
        easing: 'ease-out',
        reset: false
    });
});

const navbar = document.querySelector(".navbar");
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const menuIcon = document.querySelector("#menu-icon");

function closeMobileMenu({ restoreFocus = false } = {}) {
    if (!hamburger || !navLinks || !menuIcon) return;
    if (!navLinks.classList.contains("active")) return;
    navLinks.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    menuIcon.textContent = "menu";
    if (restoreFocus) hamburger.focus();
}

if (hamburger && navLinks && menuIcon) {
    hamburger.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        hamburger.setAttribute("aria-expanded", String(isOpen));
        menuIcon.textContent = isOpen ? "close" : "menu";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closeMobileMenu());
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navLinks.classList.contains("active")) {
            closeMobileMenu({ restoreFocus: true });
        }
    });

    document.addEventListener("click", (e) => {
        if (navbar && navLinks.classList.contains("active") && !navbar.contains(e.target)) {
            closeMobileMenu();
        }
    });
}