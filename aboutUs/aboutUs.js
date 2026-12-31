document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const revealElements = document.querySelectorAll('.container1, .about-card');
    if (revealElements.length === 0) return;

    if (!('IntersectionObserver' in window)) return;

    const reveal = (el, delay = 0) => {
        if (delay > 0) el.style.transitionDelay = `${delay}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-visible')));
        setTimeout(() => {
            el.classList.remove('reveal', 'is-visible');
            el.style.transitionDelay = '';
        }, 700 + delay);
    };

    let cardIndex = 0;
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = entry.target.classList.contains('about-card') ? (cardIndex++ % 4) * 80 : 0;
            reveal(entry.target, delay);
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach((el) => {
        el.classList.add('reveal');
        if (el.classList.contains('container1')) {
            reveal(el, 40);
        } else {
            observer.observe(el);
        }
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