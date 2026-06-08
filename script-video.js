(function() {
    'use strict';

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const loadingScreen = $('#loadingScreen');
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    const backToTop = $('#backToTop');
    const toastContainer = $('#toastContainer');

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

    function initCounterAnimation() {
        const counters = $$('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);
                counter.textContent = current;
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    function init() {
        initLoading();
        initNavbar();
        initMobileMenu();
        initBackToTop();
        initActiveNav();
        initScrollReveal();
        initCounterAnimation();
    }

    window.openVideoModal = function(btn, title, src) {
        showToast(`Video "${title}" siap diputar! (${src})`, 'success');
    };

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✓' : '⚡'}</span>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 50);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toastContainer.removeChild(toast), 400);
        }, 4000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();