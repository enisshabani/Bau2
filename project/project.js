
document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const revealElements = document.querySelectorAll('.container1, .section-title, .section-paragraph, .image-gallery');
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

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            reveal(entry.target);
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

// Project Details Lightbox Modal
const projectItems = [
    { src: "../img/1img.jpg", keyPrefix: "project_1" },
    { src: "../img/2img.jpg", keyPrefix: "project_2" },
    { src: "../img/3img.jpg", keyPrefix: "project_3" }
];

const galleryButtons = document.querySelectorAll(".gallery-item-btn[data-project]");
const projectModal = document.getElementById("project-modal");
const modalCard = document.querySelector(".project-modal-card");
const modalImg = document.getElementById("project-modal-img");
const modalTag = document.getElementById("project-modal-tag");
const modalLocation = document.getElementById("project-modal-location");
const modalTitle = document.getElementById("project-modal-title");
const modalDesc = document.getElementById("project-modal-desc");
const modalCloseBtn = document.querySelector(".project-modal-close");
const modalBackdrop = document.querySelector(".project-modal-backdrop");
const modalPrevBtn = document.querySelector(".project-modal-prev");
const modalNextBtn = document.querySelector(".project-modal-next");
const backgroundLandmarks = document.querySelectorAll("header, main, footer");

let activeProjectIndex = null;
let lastFocusedElement = null;

function getProjectTranslation(key) {
    const lang = localStorage.getItem("lang") || "de";
    if (typeof translations !== "undefined") {
        const dict = translations[lang] || translations.de;
        if (dict && dict[key]) {
            return dict[key];
        }
    }
    return "";
}

function updateGalleryLabels() {
    galleryButtons.forEach((btn) => {
        const idx = Number(btn.getAttribute("data-project"));
        const item = projectItems[idx];
        if (!item) return;
        const title = getProjectTranslation(`${item.keyPrefix}_title`);
        if (title) {
            btn.setAttribute("aria-label", title);
            const img = btn.querySelector("img");
            if (img) img.alt = title;
        }
    });
}

function renderProjectModal(index) {
    const item = projectItems[index];
    if (!item || !projectModal) return;

    const title = getProjectTranslation(`${item.keyPrefix}_title`);
    modalImg.src = item.src;
    modalImg.alt = title;
    modalTag.textContent = getProjectTranslation(`${item.keyPrefix}_tag`);
    modalLocation.textContent = getProjectTranslation(`${item.keyPrefix}_location`);
    modalTitle.textContent = title;
    modalDesc.textContent = getProjectTranslation(`${item.keyPrefix}_desc`);
}

function getModalFocusableElements() {
    if (!modalCard) return [];
    return Array.from(
        modalCard.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
    );
}

function setBackgroundInert(isInert) {
    backgroundLandmarks.forEach((el) => {
        el.inert = isInert;
    });
}

function openProjectModal(index, triggerEl = null) {
    if (!projectModal) return;
    const wasOpen = projectModal.classList.contains("active");
    if (!wasOpen) {
        lastFocusedElement = triggerEl || document.activeElement;
    }
    activeProjectIndex = ((index % projectItems.length) + projectItems.length) % projectItems.length;
    renderProjectModal(activeProjectIndex);
    if (!wasOpen) {
        projectModal.classList.add("active");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (modalCloseBtn) {
            void projectModal.offsetWidth;
            modalCloseBtn.focus();
        }
        setBackgroundInert(true);
        if (modalCloseBtn) {
            requestAnimationFrame(() => {
                if (projectModal.classList.contains("active") && !projectModal.contains(document.activeElement)) {
                    modalCloseBtn.focus();
                }
            });
        }
    }
}

function closeProjectModal() {
    if (!projectModal || !projectModal.classList.contains("active")) return;
    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setBackgroundInert(false);
    activeProjectIndex = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
    lastFocusedElement = null;
}

if (projectModal && galleryButtons.length > 0) {
    updateGalleryLabels();

    galleryButtons.forEach((btn) => {
        const idx = Number(btn.getAttribute("data-project"));
        btn.addEventListener("click", () => openProjectModal(idx, btn));
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
    if (modalPrevBtn) {
        modalPrevBtn.addEventListener("click", () => {
            if (activeProjectIndex !== null) openProjectModal(activeProjectIndex - 1);
        });
    }
    if (modalNextBtn) {
        modalNextBtn.addEventListener("click", () => {
            if (activeProjectIndex !== null) openProjectModal(activeProjectIndex + 1);
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!projectModal.classList.contains("active")) return;
        if (e.key === "Escape") {
            closeProjectModal();
            return;
        }
        if (e.key === "ArrowLeft" && activeProjectIndex !== null) {
            openProjectModal(activeProjectIndex - 1);
            return;
        }
        if (e.key === "ArrowRight" && activeProjectIndex !== null) {
            openProjectModal(activeProjectIndex + 1);
            return;
        }
        if (e.key === "Tab") {
            const focusables = getModalFocusableElements();
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    window.addEventListener("languageChanged", () => {
        updateGalleryLabels();
        if (activeProjectIndex !== null && projectModal.classList.contains("active")) {
            renderProjectModal(activeProjectIndex);
        }
    });
}