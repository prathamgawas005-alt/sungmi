/**
 * SUNGMI INDIA PRIVATE LIMITED — MAIN JAVASCRIPT
 * Module 1 Foundation & Reusable Utilities
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Scroll Reveal Animations
    initScrollReveal();

    // 2. Initialize Navbar Scroll Behavior
    initNavbarScroll();

    // 3. Initialize Back to Top Button
    initBackToTop();

    // 4. Initialize Contact Form Validation & Demo Handler
    initContactForm();

    // 5. Log initialization confirmation for developer tools
    console.log('Sungmi India Corporate Website — Initialized.');
});

/**
 * Scroll Reveal Animation System
 * Uses IntersectionObserver to reveal elements as they enter the viewport.
 */
function initScrollReveal() {
    // Respect user preferred reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal, .reveal-up, .reveal-fade').forEach(el => {
            el.classList.add('is-visible');
        });
        return;
    }

    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-fade');
    if (!revealElements.length) return;

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Unobserve once revealed to keep observer lightweight
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.15
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for legacy browsers without IntersectionObserver
        revealElements.forEach(el => el.classList.add('is-visible'));
    }
}

/**
 * Navbar Scroll Behavior
 * Transforms transparent navbar into a solid white navbar on scroll.
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };

    // Initial check on load
    handleScroll();

    // Throttle scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Floating Back-to-Top Button Handler
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) return;

    const toggleBtnVisibility = () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('is-visible');
        } else {
            backToTopBtn.classList.remove('is-visible');
        }
    };

    window.addEventListener('scroll', () => {
        toggleBtnVisibility();
    }, { passive: true });

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Client-Side Contact Form Validation & Frontend Success Demo Handler
 */
function initContactForm() {
    const enquiryForm = document.getElementById('enquiryForm');
    const enquiryFormContainer = document.getElementById('enquiryFormContainer');
    const enquirySuccessState = document.getElementById('enquirySuccessState');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (!enquiryForm) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Fields
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const enquiryType = document.getElementById('enquiryType');
        const message = document.getElementById('message');

        // Validation - Full Name
        if (!fullName.value.trim() || fullName.value.trim().length < 2) {
            fullName.classList.add('is-invalid');
            fullName.classList.remove('is-valid');
            isValid = false;
        } else {
            fullName.classList.remove('is-invalid');
            fullName.classList.add('is-valid');
        }

        // Validation - Email
        if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
            email.classList.add('is-invalid');
            email.classList.remove('is-valid');
            isValid = false;
        } else {
            email.classList.remove('is-invalid');
            email.classList.add('is-valid');
        }

        // Validation - Enquiry Type
        if (!enquiryType.value || enquiryType.value === '') {
            enquiryType.classList.add('is-invalid');
            enquiryType.classList.remove('is-valid');
            isValid = false;
        } else {
            enquiryType.classList.remove('is-invalid');
            enquiryType.classList.add('is-valid');
        }

        // Validation - Message
        if (!message.value.trim() || message.value.trim().length < 5) {
            message.classList.add('is-invalid');
            message.classList.remove('is-valid');
            isValid = false;
        } else {
            message.classList.remove('is-invalid');
            message.classList.add('is-valid');
        }

        // If all valid, trigger frontend demo success state
        if (isValid) {
            if (enquiryFormContainer) enquiryFormContainer.style.display = 'none';
            if (enquirySuccessState) enquirySuccessState.style.display = 'block';
            
            // Scroll to success notification
            enquirySuccessState.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });

    // Reset button handler
    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', (e) => {
            e.preventDefault();
            enquiryForm.reset();

            // Clear validation classes
            enquiryForm.querySelectorAll('.form-control-custom, .form-select-custom').forEach(input => {
                input.classList.remove('is-invalid', 'is-valid');
            });

            if (enquirySuccessState) enquirySuccessState.style.display = 'none';
            if (enquiryFormContainer) enquiryFormContainer.style.display = 'block';
        });
    }
}


