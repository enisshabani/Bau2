
document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof ScrollReveal === 'undefined') {
        return;
    }

    ScrollReveal().reveal('.text', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal('.container1', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal('.banner2', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal('.section-paragraph', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal('.section-title', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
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