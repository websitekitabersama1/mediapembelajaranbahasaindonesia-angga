(function() {
    'use strict';

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const loadingScreen = $('#loadingScreen');
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    const backToTop = $('#backToTop');
    const refleksiForm = $('#refleksiForm');
    const toastContainer = $('#toastContainer');
    const riwayatList = $('#riwayatList');
    const tanggalRefleksi = $('#tanggalRefleksi');

    let riwayatRefleksi = [];

    function initLoading() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.classList.add('loaded');
                setTimeout(initScrollReveal, 300);
            }, 1500);
        });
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

    function initForm() {
        const today = new Date().toISOString().split('T')[0];
        tanggalRefleksi.value = today;

        refleksiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const requiredFields = refleksiForm.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                const errorEl = field.parentElement.querySelector('.error-msg');
                if (!field.value.trim()) {
                    field.classList.add('error');
                    if (errorEl) errorEl.style.display = 'block';
                    isValid = false;
                } else {
                    field.classList.remove('error');
                    if (errorEl) errorEl.style.display = 'none';
                }
            });

            if (isValid) {
                const nama = $('#namaSiswa').value;
                const tanggal = $('#tanggalRefleksi').value;
                const materi = $('#materiFav').value;

                const newRefleksi = {
                    id: Date.now(),
                    nama,
                    tanggal,
                    materi,
                    waktu: new Date().toLocaleTimeString('id-ID')
                };

                riwayatRefleksi.unshift(newRefleksi);
                updateRiwayat();
                showToast(`Terima kasih, ${nama}! Refleksi Anda telah berhasil dikirim.`);
                refleksiForm.reset();
                tanggalRefleksi.value = today;
                $$('.error-msg').forEach(el => el.style.display = 'none');
                reflectSuccessEffect();
            }
        });

        refleksiForm.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => {
                if (field.value.trim()) {
                    field.classList.remove('error');
                    const errorEl = field.parentElement.querySelector('.error-msg');
                    if (errorEl) errorEl.style.display = 'none';
                }
            });
        });
    }

    function updateRiwayat() {
        if (riwayatRefleksi.length === 0) {
            riwayatList.innerHTML = `
                <div class="empty-state">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    <p>Belum ada riwayat refleksi</p>
                </div>
            `;
            return;
        }

        riwayatList.innerHTML = riwayatRefleksi.map(r => `
            <div class="riwayat-item">
                <div class="riwayat-header">
                    <span class="riwayat-nama">${r.nama}</span>
                    <span class="riwayat-tanggal">${r.tanggal} • ${r.waktu}</span>
                </div>
                <div class="riwayat-materi">
                    <span>Materi Favorit:</span> ${r.materi}
                </div>
            </div>
        `).join('');
    }

    function reflectSuccessEffect() {
        const btn = refleksiForm.querySelector('.btn-submit');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span>✓ Berhasil Dikirim!</span>';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
        }, 2500);
    }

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

    function initActiveNav() {
        const links = $$('.nav-link');
        links.forEach(link => {
            if (window.location.href.includes(link.getAttribute('href'))) {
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
        initForm();
        initActiveNav();
        initScrollReveal();
        updateRiwayat();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();