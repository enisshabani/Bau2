
document.addEventListener('DOMContentLoaded', function () {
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

    ScrollReveal().reveal('#paragraph', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal('h1', {
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 100,
        reset: false
    });

});

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const menuIcon = document.querySelector("#menu-icon");

if (hamburger && navLinks && menuIcon) {
    hamburger.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        hamburger.setAttribute("aria-expanded", String(isOpen));
        menuIcon.textContent = isOpen ? "close" : "menu";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
            menuIcon.textContent = "menu";
        });
    });
}