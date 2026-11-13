/* =========================================================
   THEME TOGGLE
   Saves the selected theme in localStorage so it persists
   when the visitor opens the website again.
========================================================= */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const rootElement = document.documentElement;
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
    const isDark = theme === 'dark';

    rootElement.dataset.theme = isDark ? 'dark' : 'light';

    if (themeIcon) {
        themeIcon.classList.toggle('fa-moon', !isDark);
        themeIcon.classList.toggle('fa-sun', isDark);
    }

    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute(
            'aria-label',
            isDark ? 'Switch to light mode' : 'Switch to dark mode'
        );
        themeToggle.setAttribute(
            'title',
            isDark ? 'Switch to light mode' : 'Switch to dark mode'
        );
    }

    if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#191b1e' : '#ffffff');
    }
}

applyTheme(rootElement.dataset.theme || 'light');

themeToggle?.addEventListener('click', () => {
    const nextTheme = rootElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);

    try {
        localStorage.setItem('portfolio-theme', nextTheme);
    } catch (error) {
        // Theme switching still works for this visit if storage is unavailable.
    }
});

/* =========================================================
   EXPERIENCE MODALS
   Click a role title with data-modal="modal-id" to open a modal.
   The matching modal must use that same ID.
========================================================= */
const modalOpenButtons = document.querySelectorAll('.timeline-title-trigger[data-modal]');
const modalOverlays = document.querySelectorAll('.modal-overlay');
let lastFocusedElement = null;

function openModal(modal, trigger) {
    if (!modal) return;

    lastFocusedElement = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeButton = modal.querySelector('.modal-close');
    closeButton?.focus();
}

function closeModal(modal) {
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');

    const anotherModalIsOpen = document.querySelector('.modal-overlay.is-open');
    if (!anotherModalIsOpen) {
        document.body.style.overflow = '';
        lastFocusedElement?.focus();
        lastFocusedElement = null;
    }
}

modalOpenButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const modalId = button.dataset.modal;
        openModal(document.getElementById(modalId), button);
    });
});

modalOverlays.forEach((modal) => {
    const closeButton = modal.querySelector('.modal-close');

    closeButton?.addEventListener('click', () => closeModal(modal));

    // Clicking the dimmed area outside the dialog closes the modal.
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
});

// Escape closes the currently open modal.
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const activeModal = document.querySelector('.modal-overlay.is-open');
    if (activeModal) closeModal(activeModal);
});

/* =========================================================
   FOOTER YEAR
   Keeps the copyright year current automatically.
========================================================= */
const currentYear = document.getElementById('current-year');
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
