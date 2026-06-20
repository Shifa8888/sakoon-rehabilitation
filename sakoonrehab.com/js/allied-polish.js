(function () {
    'use strict';

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Navbar shrink on scroll */
    var navbar = document.querySelector('.custom-navbar');
    if (navbar) {
        var onScroll = function () {
            navbar.classList.toggle('navbar-scrolled', window.scrollY > 40);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* Enhanced AOS */
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 900,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60,
            delay: 0,
            disable: reducedMotion ? 'all' : false
        });
    }

    /* Smooth anchor scrolling */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var id = this.getAttribute('href');
            if (!id || id === '#') return;
            var target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    if (reducedMotion) return;

    /* Scroll reveal for custom elements */
    var revealEls = document.querySelectorAll('.reveal-on-scroll, .reveal-scale, .stagger-children');
    if (revealEls.length && 'IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(function (el) { revealObserver.observe(el); });
    }

    /* Auto stagger life gallery cards */
    var lifeRow = document.querySelector('.life-at-sukoon-section .row');
    if (lifeRow && !lifeRow.classList.contains('stagger-children')) {
        lifeRow.classList.add('stagger-children', 'reveal-on-scroll');
        if (revealEls.length === 0 || !('IntersectionObserver' in window)) {
            lifeRow.classList.add('is-visible');
        } else {
            var lifeObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        lifeObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            lifeObserver.observe(lifeRow);
        }
    }

    /* Auto stagger drug rows on mobile */
    document.querySelectorAll('.drugs-row').forEach(function (row) {
        row.classList.add('reveal-on-scroll');
        if ('IntersectionObserver' in window) {
            var drugObs = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        drugObs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08 });
            drugObs.observe(row);
        }
    });

    /* Parallax-lite on hero orbs — optional subtle shift */
    var hero = document.querySelector('.hero-section');
    if (hero && 'IntersectionObserver' in window) {
        window.addEventListener('scroll', function () {
            if (window.scrollY < window.innerHeight) {
                hero.style.backgroundPosition = 'center ' + (window.scrollY * 0.05) + 'px';
            }
        }, { passive: true });
    }
})();
