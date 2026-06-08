(function() {
    'use strict';

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const loadingScreen = $('#loadingScreen');
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    const backToTop = $('#backToTop');
    const modalOverlay = $('#modalOverlay');
    const modalClose = $('#modalClose');
    const modalTitle = $('#modalTitle');
    const modalSubtitle = $('#modalSubtitle');
    const modalBody = $('#modalBody');
    const toastContainer = $('#toastContainer');
    const searchInput = $('#searchMateri');
    const filterBtns = $$('.filter-btn');
    const materiCards = $$('.materi-card');
    const materiList = $('#materiList');
    const materiDetail = $('#materiDetail');
    const detailContent = $('#detailContent');
    const backToList = $('#backToList');
    const noResults = $('#noResults');

    let currentFilter = 'all';
    let currentSearch = '';

    // ========== Loading Screen ==========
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

    // ========== Navbar Scroll Effect ==========
    function initNavbar() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ========== Mobile Menu ==========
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

    // ========== Back To Top ==========
    function initBackToTop() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== Search Materi ==========
    function initSearch() {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            filterMateri();
        });
    }

    // ========== Filter Kategori ==========
    function initFilter() {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-filter');
                filterMateri();
            });
        });
    }

    function filterMateri() {
        let hasResults = false;
        materiCards.forEach(card => {
            const title = card.querySelector('.materi-title').textContent.toLowerCase();
            const preview = card.querySelector('.materi-preview').textContent.toLowerCase();
            const category = card.getAttribute('data-category');
            const matchesSearch = title.includes(currentSearch) || preview.includes(currentSearch);
            const matchesFilter = currentFilter === 'all' || category === currentFilter;
            
            if (matchesSearch && matchesFilter) {
                card.style.display = '';
                hasResults = true;
            } else {
                card.style.display = 'none';
            }
        });

        if (hasResults) {
            materiList.style.display = '';
            noResults.style.display = 'none';
        } else {
            materiList.style.display = 'none';
            noResults.style.display = '';
        }
    }

    // ========== Detail Materi ==========
    function initDetail() {
        materiCards.forEach(card => {
            card.addEventListener('click', () => {
                const key = card.getAttribute('data-materi');
                const data = materiData[key];
                if (data) {
                    showDetail(data);
                }
            });
        });

        backToList.addEventListener('click', (e) => {
            e.preventDefault();
            hideDetail();
        });
    }

    function showDetail(data) {
        materiList.style.display = 'none';
        materiDetail.style.display = '';
        detailContent.innerHTML = `
            <h2>${data.title}</h2>
            <p class="detail-subtitle">${data.subtitle}</p>
            ${data.content}
        `;
        window.scrollTo({ top: materiDetail.offsetTop - 100, behavior: 'smooth' });
    }

    function hideDetail() {
        materiDetail.style.display = 'none';
        materiList.style.display = '';
        window.scrollTo({ top: materiList.offsetTop - 100, behavior: 'smooth' });
    }

    // ========== Scroll Reveal ==========
    function initScrollReveal() {
        const reveals = $$('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // ========== Toast Notification ==========
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✓' : '⚡'}</span>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('show');
        }, 50);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toastContainer.removeChild(toast);
            }, 400);
        }, 4000);
    }

    // ========== Active Navigation ==========
    function initActiveNav() {
        const links = $$('.nav-link');
        links.forEach(link => {
            if (link.href === window.location.href || link.href === window.location.href.split('?')[0]) {
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    }

    // ========== Initialize ==========
    function init() {
        initLoading();
        initNavbar();
        initMobileMenu();
        initBackToTop();
        initSearch();
        initFilter();
        initDetail();
        initActiveNav();
        initScrollReveal();

        // Handle URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const materiParam = urlParams.get('materi');
        if (materiParam && materiData[materiParam]) {
            setTimeout(() => {
                showDetail(materiData[materiParam]);
            }, 500);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();