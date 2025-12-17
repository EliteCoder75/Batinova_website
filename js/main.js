/**
 * BATINOVA - Main JavaScript
 * Navigation, scroll effects, and interactions
 */

(function() {
    'use strict';

    // DOM Elements
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const stickyCta = document.getElementById('sticky-cta');

    /**
     * Mobile Navigation Toggle
     */
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = navToggle.contains(event.target);

            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /**
     * Header Scroll Effect
     */
    function handleScroll() {
        const scrollPosition = window.scrollY;

        // Add shadow to header on scroll
        if (header) {
            if (scrollPosition > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Show/hide sticky CTA button
        if (stickyCta) {
            if (scrollPosition > 500) {
                stickyCta.classList.add('show');
            } else {
                stickyCta.classList.remove('show');
            }
        }
    }

    // Throttle scroll event for performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(handleScroll);
    });

    /**
     * Smooth Scroll for Anchor Links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * Gallery Filter (Realisations Page)
     */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                // Filter gallery items
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        item.classList.add('fade-in');
                    } else {
                        item.style.display = 'none';
                        item.classList.remove('fade-in');
                    }
                });
            });
        });
    }

    /**
     * Character Counter for Textarea
     */
    const descriptionTextarea = document.getElementById('description');
    const charCountSpan = document.getElementById('char-count');

    if (descriptionTextarea && charCountSpan) {
        descriptionTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCountSpan.textContent = currentLength;

            // Change color if approaching limit
            if (currentLength > 450) {
                charCountSpan.style.color = 'var(--error-color)';
            } else if (currentLength > 400) {
                charCountSpan.style.color = 'var(--warning-color)';
            } else {
                charCountSpan.style.color = 'var(--text-light)';
            }
        });
    }

    /**
     * File Input Handler
     */
    const fileInput = document.getElementById('photos');
    const fileList = document.getElementById('file-list');

    if (fileInput && fileList) {
        fileInput.addEventListener('change', function() {
            fileList.innerHTML = '';
            const files = Array.from(this.files);

            if (files.length > 0) {
                const list = document.createElement('ul');
                list.style.cssText = 'list-style: disc; padding-left: 1.5rem; margin-top: 0.5rem;';

                files.slice(0, 3).forEach(file => {
                    const li = document.createElement('li');
                    li.textContent = file.name;
                    li.style.cssText = 'color: var(--text-secondary); font-size: var(--font-size-sm);';
                    list.appendChild(li);
                });

                fileList.appendChild(list);

                if (files.length > 3) {
                    const warning = document.createElement('p');
                    warning.textContent = 'Seulement les 3 premières images seront prises en compte.';
                    warning.style.cssText = 'color: var(--warning-color); font-size: var(--font-size-xs); margin-top: 0.5rem;';
                    fileList.appendChild(warning);
                }
            }
        });
    }

    /**
     * Intersection Observer for Fade-in Animations
     */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .value-card, .realisation-card');
    animatedElements.forEach(el => observer.observe(el));

    /**
     * Initialize on DOM Load
     */
    document.addEventListener('DOMContentLoaded', function() {
        // Set active nav link based on current page
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Initial scroll check
        handleScroll();
    });

    /**
     * Phone Number Formatting (French format)
     */
    const phoneInput = document.getElementById('telephone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, ''); // Remove non-digits

            // Limit to 10 digits
            if (value.length > 10) {
                value = value.substr(0, 10);
            }

            // Format: 06 12 34 56 78
            if (value.length > 0) {
                let formatted = value.match(/.{1,2}/g);
                if (formatted) {
                    e.target.value = formatted.join(' ');
                }
            }
        });
    }

    /**
     * Prevent honeypot spam
     */
    const honeypotField = document.querySelector('input[name="honeypot"]');
    if (honeypotField) {
        honeypotField.setAttribute('tabindex', '-1');
        honeypotField.setAttribute('autocomplete', 'off');
    }

})();
