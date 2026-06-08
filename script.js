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
    const refleksiForm = $('#refleksiForm');
    const toastContainer = $('#toastContainer');

    const materiData = {
        'teks-cerita': {
            title: 'Teks Cerita Pendek',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Teks cerita pendek (cerpen) adalah sebuah karangan prosa yang menceritakan peristiwa kehidupan seseorang atau kelompok orang dalam waktu yang singkat dan padat. Cerpen biasanya hanya mengenai satu alur cerita dan tokoh yang terbatas.</p>
                <h3>Ciri-ciri</h3>
                <ul>
                    <li>Alur cerita lebih pendek dari novel</li>
                    <li>Memiliki 1-3 tokoh utama</li>
                    <li>Tema tunggal dan fokus</li>
                    <li>Ada konflik yang harus diselesaikan</li>
                    <li>Bagian-bagian tersusun rapi</li>
                </ul>
                <h3>Unsur Intrinsik</h3>
                <ul>
                    <li><strong>Tema:</strong> Ide pokok cerita</li>
                    <li><strong>Alur:</strong> Jalannya cerita (awal, tengah, akhir)</li>
                    <li><strong>Tokoh:</strong> Peran dalam cerita (seseorang)</li>
                    <li><strong>Latar:</strong> Tempat dan waktu cerita</li>
                    <li><strong>Sudut pandang:</strong> Cerita dilihat dari mana</li>
                </ul>
                <h3>Unsur Ekstrinsik</h3>
                <ul>
                    <li>Nilai moral dan pesan</li>
                    <li>Budaya dan Latar belakang</li>
                    <li>Perasaan pembaca</li>
                </ul>
                <h3>Contoh Cerpen</h3>
                <div class="contoh-box"><p>"Aku dan kucing itu bertemu di gang sempit, tamparan hujan membasahi bulu bulunya. Ia menatapku dengan mata yang penuh rasa. Aku tahu ia lapar. Aku menyuapkan sisa roti dari tas sekolahku, tanpa ragu."</p></div>
                <h3>Kesimpulan</h3>
                <p>Teks cerita pendek memberikan nilai dan pesan dalam cerita yang singkat dan padat. Dengan mempelajari cerpen, kita dapat memahami kehidupan manusia secara lebih mendalam.</p>
                <h3>Latihan Soal</h3>
                <div class="soal-box"><p>1. Apa yang dimaksud dengan teks cerita pendek?</p><div class="soal-options"><span class="soal-opt">A. Cerita yang sangat panjang</span><span class="soal-opt correct">B. Cerita singkat dan padat</span><span class="soal-opt">C. Cerita tidak ada konflik</span><span class="soal-opt">D. Cerita tanpa tokoh</span></div></div>
                <div class="soal-box"><p>2. Unsur intrinsik yang menceritakan tempat cerita disebut?</p><div class="soal-options"><span class="soal-opt">A. Tokoh</span><span class="soal-opt">B. Tema</span><span class="soal-opt correct">C. Latar</span><span class="soal-opt">D. Alur</span></div></div>
            `
        },
        'teks-narasi': {
            title: 'Teks Narasi',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Teks narasi adalah teks yang menceritakan sebuah peristiwa atau rangkaian peristiwa dari awal sampai akhir. Narasi bertujuan untuk menghibur, menceritakan, dan memberikan ilmu pengetahuan.</p>
                <h3>Struktur Teks Narasi</h3>
                <ul>
                    <li><strong>Abstraksi:</strong> Ringkasan cerita dan tokoh</li>
                    <li><strong>Orientasi:</strong> Pengenalan latar dan tokoh</li>
                    <li><strong>Krisis:</strong> Konflik atau masalah muncul</li>
                    <li><strong>Reaksi:</strong> Tanggapan tokoh terhadap krisis</li>
                    <li><strong>Koda:</strong> Penutup cerita</li>
                </ul>
                <h3>Ciri-ciri</h3>
                <ul>
                    <li>Menggunakan kata pengantar (masih, lalu, kemudian)</li>
                    <li>Biasanya menggunakan kata ke-1 atau ke-3</li>
                    <li>Ada tokoh, latar, alur, dan konflik</li>
                    <li>Berisi aksi danEventHandler</li>
                    <li>Biasanya ada nilai moral</li>
                </ul>
                <h3>Contoh</h3>
                <div class="contoh-box"><p>"Suatu hari di sebuah desa, hiduplah seorang anak bernama Dian. Ia selalu membantu ibunya di warung. Suatu pagi, datang seorang nenek tua meminta bantuan..."</p></div>
                <h3>Kesimpulan</h3>
                <p>Teks narasi memperkenalkan kehidupan manusia lewat cerita yang menarik. Setiap struktur membuka pelajaran yang ada pada cerita.</p>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Struktur teks narasi yang menampilkan ringkasan cerita disebut?</p><div class="soal-options"><span class="soal-opt">A. Orientasi</span><span class="soal-opt correct">B. Abstraksi</span><span class="soal-opt">C. Koda</span><span class="soal-opt">D. Krisis</span></div></div>
            `
        },
        'teks-eksposisi': {
            title: 'Teks Eksposisi',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Teks eksposisi adalah teks yang mengungkapkan fakta, gagasan, atau informasi tentang suatu hal secara jelas dan logis. Tujuan utama teks eksposisi adalah menjelaskan, mendeskripsikan, dan menginformasikan.</p>
                <h3>Tujuan</h3>
                <ul>
                    <li>Memberi informasi yang jelas dan akurat</li>
                    <li>Menjelaskan suatu fenomena</li>
                    <li>Memberi knowledge yang baru</li>
                </ul>
                <h3>Struktur</h3>
                <ul>
                    <li><strong>Pernyataan umum:</strong> Latar belakang topik</li>
                    <li><strong>Pernyataan pokok:</strong> Fakta utama atau argumen</li>
                    <li><strong>Penjelasan:</strong> Detail dan contoh</li>
                    <li><strong>Interpretasi:</strong> Analisis lebih lanjut</li>
                    <li><strong>Penutup:</strong> Kesimpulan</li>
                </ul>
                <h3>Ciri-ciri</h3>
                <ul>
                    <li>Menggunakan bahasa lugas dan jelas</li>
                    <li>Bervariasi fakta atau data</li>
                    <li>Menggunakan istilah spesifik</li>
                    <li>Memiliki struktur yang teratur</li>
                </ul>
                <h3>Contoh</h3>
                <div class="contoh-box"><p>"Hutan adalah wilayah yang dipenuhi pohon dan tumbuhan lainnya. Hutan berfungsi sebagai paru-paru bumi, penyerap karbondioksida, dan tempat hidup berbagai spesies hewan."</p></div>
                <h3>Kesimpulan</h3>
                <p>Teks eksposisi berbasis fakta dan memiliki tujuan informasi yang jelas. Belajar menulis teks eksposisi melatih kita berpikir logis dan sistematis.</p>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Struktur awal teks eksposisi untuk pengenalan topik adalah?</p><div class="soal-options"><span class="soal-opt">A. Pernyataan pokok</span><span class="soal-opt correct">B. Pernyataan umum</span><span class="soal-opt">C. Penjelasan</span><span class="soal-opt">D. Interpretasi</span></div></div>
            `
        },
        'pidato': {
            title: 'Pidato',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Pidato adalah cara berbicara di hadapan orang banyak dengan tujuan menyampaikan pesan, gagasan, atau himbauan secara lisan. Pidato harus disampaikan dengan jelas, lancar, dan penuh semangat.</p>
                <h3>Tujuan</h3>
                <ul>
                    <li>Memberi informasi</li>
                    <li>Membujuk pendengar</li>
                    <li>Mengajarkan nilai-nilai luhur</li>
                    <li>Mengajak melakukan sesuatu</li>
                </ul>
                <h3>Struktur Pidato</h3>
                <ul>
                    <li><strong>Pembukaan:</strong> Salam dan pengenalan</li>
                    <li><strong>Isi:</strong> Pesan utama</li>
                    <li><strong>Penutup:</strong> Harapan dan ucapan terima kasih</li>
                </ul>
                <h3>Contoh Pidato Singkat</h3>
                <div class="contoh-box"><p>"Assalamualaikum warahmatullahi wabarakatuh. Yang terhormat Bapak Kepala Sekolah, Ibu Guru, dan teman-teman semua. Pertama-tama, marilah kita bersyukur pada Tuhan karena pada hari ini kita dapat berkumpul dengan baik. Pidato saya tentang pentingnya gotong royong di sekolah. Mari kita bersama-sama menjaga kebersihan kelas kita. Terima kasih."</p></div>
                <h3>Cara Pidato yang Baik</h3>
                <ul>
                    <li>Jangan terlalu cepat atau pelan</li>
                    <li>Tatap mata lawan bicara</li>
                    <li>Gunakan intonasi sesuai pesan</li>
                </ul>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Tujuan pidato yang mengharapkan lawan bicara melakukan sesuatu adalah?</p><div class="soal-options"><span class="soal-opt">A. Mewakili</span><span class="soal-opt">B. Mengajak</span><span class="soal-opt correct">C. Membujuk</span><span class="soal-opt">D. Memberi informasi</span></div></div>
            `
        },
        'pantun': {
            title: 'Pantun',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Pantun adalah salah satu bentuk puisi tradisional Melayu yang terdiri dari sampiran (pembuka) dan isi (ungkapan). Pantun biasanya berisi nasihat, ajakan, atau sindiran yang penuh makna.</p>
                <h3>Ciri-ciri</h3>
                <ul>
                    <li>Terdiri dari 2 bait ( sampiran + isi )</li>
                    <li>Biasanya berima a-b-a-b</li>
                    <li>Kata-kata indah dan penuh makna</li>
                    <li>Sering menggunakan simbol dan kiasan</li>
                </ul>
                <h3>Jenis Pantun</h3>
                <ul>
                    <li><strong>Pantun Jenaka:</strong> Bersifat lucu</li>
                    <li><strong>Pantun Nasihat:</strong> Memberi nasihat</li>
                    <li><strong>Pantun Agama:</strong> Berisi ajaran Islam</li>
                    <li><strong>Pantun Cinta:</strong> Ungkapan hati</li>
                </ul>
                <h3>Contoh Pantun</h3>
                <div class="contoh-box"><p>Berjalan menuju muara<br>Ikan laut terapung-apung<br>Jangan pernah berputus asa<br>Allah selalu menyertai yang berustazah</p></div>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Berikut yang merupakan ciri pantun, kecuali?</p><div class="soal-options"><span class="soal-opt">A. Ada sampiran dan isi</span><span class="soal-opt">B. Berima a-b-a-b</span><span class="soal-opt">C. Berbentuk prosa</span><span class="soal-opt correct">D. Berisi makna kiasan</span></div></div>
            `
        },
        'puisi': {
            title: 'Puisi',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Puisi adalah kumpulan kata-kata yang diatur dengan indah untuk menyampaikan perasaan, ide, atau gambaran. Puisi ditulis sebagai bentuk seni sastra dengan bahasa yang jauh lebih ekspresif dari prosa.</p>
                <h3>Unsur Puisi</h3>
                <ul>
                    <li><strong>Bait:</strong> Bagian-bagian puisi (sama seperti paragraf dalam prosa)</li>
                    <li><strong>Baris:</strong> Satu baris dalam puisi</li>
                    <li><strong>Sajak:</strong> Jumlah deretan vokal di akhir baris (contoh: 5-7-5)</li>
                    <li><strong>Irama:</strong> Nada dan ritme dalam puisi</li>
                    <li><strong>Diksi:</strong> Pemilihan kata yang baik dan artistik</li>
                </ul>
                <h3>Jenis Puisi</h3>
                <ul>
                    <li>Puisi bebas</li>
                    <li>Puisi payung</li>
                    <li>Puisi lama</li>
                </ul>
                <h3>Contoh Puisi</h3>
                <div class="contoh-box"><p>Bunga melati di depan rumah<br>Wangi menyebar di pagi hari<br>Bersyukurlah pada Tuhan<br>Datangnya kesuksesanku</p></div>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Unsur puisi yang meliputi baris dan bait disebut?</p><div class="soal-options"><span class="soal-opt">A. Irama</span><span class="soal-opt">B. Diksi</span><span class="soal-opt correct">C. Sajak</span><span class="soal-opt">D. Bentuk</span></div></div>
            `
        },
        'surat': {
            title: 'Surat Resmi dan Tidak Resmi',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Surat adalah sarana komunikasi tertulis yang bertujuan menyampaikan pesan dari pengirim kepada penerima melalui media kertas atau digital. Surat dibagi menjadi surat resmi dan surat tidak resmi.</p>
                <h3>Struktur Surat Resmi</h3>
                <ul>
                    <li><strong>Kop surat:</strong> Nama dan logo instansi</li>
                    <li><strong>Nomor surat:</strong> Nomor identifikasi</li>
                    <li><strong>Tanggal:</strong> Hari, tanggal, bulan, tahun</li>
                    <li><strong>Perihal:</strong> Uraian isi surat</li>
                    <li><strong>Salam pembuka:</strong> Contoh: Dengan hormat</li>
                    <li><strong>Isi:</strong> Pesan utama</li>
                    <li><strong>Salam penutup:</strong> Hormat saya, dll</li>
                    <li><strong>TTD:</strong> Tanda tangan dan nama</li>
                </ul>
                <h3>Struktur Surat Tidak Resmi</h3>
                <ul>
                    <li>Lokasi dan tanggal</li>
                    <li>Salam pembuka (Anak Buahku)</li>
                    <li>Isi surat</li>
                    <li>Salam penutup</li>
                    <li>Nama pengirim</li>
                </ul>
                <h3>Perbedaan</h3>
                <div class="contoh-box"><p><strong>Resmi:</strong> Menggunakan bahasa formal, struktur tetap, dan ditujukan untuk instansi. <strong>Tidak Resmi:</strong> Bahasa santai, struktur fleksibel, untuk orang akrab.</p></div>
                <h3>Contoh Surat Tidak Resmi</h3>
                <div class="contoh-box"><p>Bandung, 12 Juni 2024<br>Hai Rina,<br>Apa kabar? Aku mengharapkan balasan surat mu. Aku sedang sibuk menyiapkan lomba sekolah. Semoga kita bisa bertemu pekan ini.<br>Salam,<br>Ayu</p></div>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Bagian surat resmi yang berada di bagian paling atas adalah?</p><div class="soal-options"><span class="soal-opt">A. Isi surat</span><span class="soal-opt correct">B. Kop surat</span><span class="soal-opt">C. Tanda tangan</span><span class="soal-opt">D. Salam penutup</span></div></div>
            `
        },
        'ringkasan': {
            title: 'Ringkasan Bacaan',
            subtitle: 'Kelas 5 SD - Bahasa Indonesia',
            content: `
                <h3>Pengertian</h3>
                <p>Ringkasan bacaan adalah penyajian ulang dari teks asli dengan kata-kata sendiri yang tetap mempertahankan isi, ide-ide utama, dan pesan tulisan asli. Ringkasan membantu kita memahami suatu bacaan dengan cepat.</p>
                <h3>Cara Membuat Ringkasan</h3>
                <ul>
                    <li>Baca tulisan asli dengan teliti</li>
                    <li>Tandai kalimat utama</li>
                    <li>Tulis dengan kata-kata sendiri</li>
                    <li>Jangan sertakan contoh terlalu detail</li>
                    <li>Hindari perubahan makna</li>
                </ul>
                <h3>Contoh</h3>
                <div class="contoh-box"><p><strong>Teks Asli:</strong> "Hutan adalah harta karun bumi yang sangat berharga. Hutan menyediakan udara bersih, tempat tinggal hewan, kayu, dan obat-obatan."<br><strong>Ringkasan:</strong> Hutan menyediakan udara bersih, tempat tinggal hewan, serta sumber kayu dan obat-obatan.</p></div>
                <h3>Langkah-langkah</h3>
                <ul>
                    <li>Baca perhatikan isi tulisan</li>
                    <li>Pilih ide dan fakta utama</li>
                    <li>Gunakan bahasa sendiri</li>
                    <li>Jangan lupa awali dengan kata-kata pengantar</li>
                    <li>Periksa kembali</li>
                </ul>
                <h3>Latihan</h3>
                <div class="soal-box"><p>1. Langkah pertama dalam membuat ringkasan adalah?</p><div class="soal-options"><span class="soal-opt">A. Menyalin teks mentah</span><span class="soal-opt">B. Merubah isi dengan bahasa sendiri</span><span class="soal-opt correct">C. Membaca tulisan asli</span><span class="soal-opt">D. Menghapus contoh detail</span></div></div>
            `
        }
    };

    // ========== 1. Loading Screen ==========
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
            window.addEventListener('load', () => {
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    document.body.classList.add('loaded');
                    setTimeout(initScrollReveal, 300);
                }, 1800);
            });
        }
    }

    // FOR HALAMAN TANPA PERCENTAGE (fallback)
    function initLoadingFallback() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            document.body.classList.add('loaded');
        }, 1800);
    }

    // ========== 3. Navbar Scroll Effect ==========
    function initNavbar() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ========== 4. Mobile Menu ==========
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

    // ========== 5. Active Navigation ==========
    function initActiveNav() {
        const sections = $$('section[id]');

        function updateActive() {
            const scrollPos = window.scrollY + 120;
            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');
                const link = $(`.nav-link[href="#${id}"]`);
                if (link) {
                    if (scrollPos >= top && scrollPos < top + height) {
                        $$('.nav-link').forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                }
            });
        }

        window.addEventListener('scroll', updateActive);
        updateActive();
    }

    // ========== 6. Smooth Scroll ==========
    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = $(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ========== 7. Counter Animation ==========
    function animateCounters() {
        const counters = $$('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const start = 0;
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

    // ========== 8. Scroll Reveal ==========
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

    // ========== 9. Modal Materi ==========
    function initModal() {
        $$('.materi-card').forEach(card => {
            card.addEventListener('click', () => {
                const key = card.getAttribute('data-materi');
                const data = materiData[key];
                if (data) {
                    openModal(data.title, data.subtitle, data.content);
                }
            });
        });

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    function openModal(title, subtitle, content) {
        modalTitle.textContent = title;
        modalSubtitle.textContent = subtitle;
        modalBody.innerHTML = content;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        $('#materiModal').scrollTop = 0;
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ========== 10. Back To Top ==========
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

    // ========== 11. Toast Notification ==========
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

    // ========== 12. Form Validation ==========
    function initForm() {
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
                showToast(`Terima kasih, ${nama}! Refleksi Anda telah berhasil dikirim.`);
                refleksiForm.reset();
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

    function reflectSuccessEffect() {
        const btn = refleksiForm.querySelector('.btn-submit');
        btn.innerHTML = '<span>✓ Berhasil Dikirim!</span>';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => {
            btn.innerHTML = '<span>Kirim Refleksi</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
            btn.style.background = '';
        }, 2500);
    }

    // ========== 13. Hover Effects ==========
    function initHoverEffects() {
        $$('.materi-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.setProperty('--glow', '1');
            });
            card.addEventListener('mouseleave', function() {
                this.style.setProperty('--glow', '0');
            });
        });

        $$('.video-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.setProperty('--glow', '1');
            });
            card.addEventListener('mouseleave', function() {
                this.style.setProperty('--glow', '0');
            });
        });
    }

    // ========== 14. Gold Glow Animation ==========
    function initGoldGlow() {
        const glowElements = $$('.hero-badge, .btn-primary');
        glowElements.forEach(el => {
            el.classList.add('gold-glow');
        });

        setInterval(() => {
            const pulse = Math.sin(Date.now() / 500) * 0.3 + 0.7;
            const heroTitle = $('.line2');
            if (heroTitle) {
                heroTitle.style.opacity = pulse;
                setTimeout(() => {
                    heroTitle.style.opacity = '1';
                }, 200);
            }
        }, 100);
    }

    // ========== 15. Fade In Section ==========
    function initFadeIn() {
        const sections = $$('section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.05 });

        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = `opacity 0.8s ease ${(index * 0.1)}s, transform 0.8s ease ${(index * 0.1)}s`;
            observer.observe(section);
        });
    }

    // ========== 16. Responsive Interactions ==========
    function initResponsive() {
        const navLinks = $$('.nav-link');
        const sections = $$('section[id]');

        function computeActive() {
            let current = '';
            const scrollPos = window.scrollY + 150;
            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    current = section.getAttribute('id');
                }
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }
        window.addEventListener('scroll', computeActive);
        computeActive();
    }

    // Initialize all
    function init() {
        initLoading();
        initNavbar();
        initMobileMenu();
        initActiveNav();
        initSmoothScroll();
        initScrollReveal();
        initModal();
        initBackToTop();
        initForm();
        initHoverEffects();
        initGoldGlow();
        initFadeIn();
        initResponsive();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();