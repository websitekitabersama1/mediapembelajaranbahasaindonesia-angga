(function() {
    'use strict';

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const loadingScreen = $('#loadingScreen');
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    const backToTop = $('#backToTop');

    function initLoading() {
        const percentageEl = $('.loader-percentage');
        
        if (percentageEl) {
            let percent = 0;
            const duration = 1800;
            const interval = 50;
            const increment = 100 / (duration / interval);
            
            const timer = setInterval(() => {
                percent = Math.min(percent + increment, 100);
                percentageEl.textContent = Math.round(percent) + '%';
                
                if (percent >= 100) {
                    clearInterval(timer);
                    
                    setTimeout(() => {
                        loadingScreen.classList.add('hidden');
                        document.body.classList.add('loaded');
                        setTimeout(initScrollReveal, 300);
                    }, 300);
                }
            }, interval);
        } else {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.classList.add('loaded');
                setTimeout(initScrollReveal, 300);
            }, 1800);
        }
    }

    function initNavbar() {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        });
    }

    function initMobileMenu() {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        $$('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    function initBackToTop() {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function initScrollReveal() {
        const reveals = $$('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        reveals.forEach(el => observer.observe(el));
    }

    function initActiveNav() {
        const links = $$('.nav-link');
        links.forEach(link => {
            const page = link.getAttribute('href');
            if (window.location.href.includes(page)) {
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    }

    function init() {
        initLoading();
        initNavbar();
        initMobileMenu();
        initBackToTop();
        initActiveNav();
        initScrollReveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();