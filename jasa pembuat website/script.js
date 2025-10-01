// File: script.js (Revisi Penuh)

// !!! PENTING: Tambahkan ini di luar event listener mana pun, di bagian atas script.js
const startTime = Date.now();
// ---------------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Inisialisasi Typed.js untuk Typing Animation ---
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ["Website Profesional", "Landing Page Modern", "E-Commerce Elegan", "Portofolio Kreatif"],
            typeSpeed: 70,
            backSpeed: 40,
            loop: true,
            smartBackspace: true,
            showCursor: true,
            cursorChar: '|',
        });
    }

    // --- 2. Inisialisasi ScrollReveal.js untuk Animasi Scroll ---
    if (typeof ScrollReveal !== 'undefined') {
        // Opsi default untuk reveal effect
        ScrollReveal({
            distance: '60px',
            duration: 1200,
            easing: 'ease-in-out',
            origin: 'bottom',
            reset: false,
            mobile: true
        });

        // Terapkan reveal effect ke elemen yang relevan
        ScrollReveal().reveal('.reveal-effect', { interval: 150 });
        ScrollReveal().reveal('.hero-content h1', { origin: 'top', distance: '100px', duration: 1500 });
        ScrollReveal().reveal('.hero-typed-text', { origin: 'top', distance: '80px', delay: 300, duration: 1500 });
        ScrollReveal().reveal('.btn-cta', { origin: 'top', distance: '60px', delay: 600, duration: 1500 });
        ScrollReveal().reveal('.section-title', { origin: 'top', distance: '50px' });
        ScrollReveal().reveal('.about-content p', { interval: 200 });
        ScrollReveal().reveal('.service-card', { interval: 100 });
        ScrollReveal().reveal('.portfolio-item', { interval: 100 });
        ScrollReveal().reveal('.contact-cta', { origin: 'left', distance: '50px' });
        ScrollReveal().reveal('.contact-form-wrapper', { origin: 'right', distance: '50px' });
    }

    // --- 3. Hamburger Menu & Logika Dropdown Mobile (FIX: NAVIGASI DIPERBAIKI) ---
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const closeBtn = document.querySelector('.mobile-nav-overlay .close-btn');
    
    // Logika Open/Close Hamburger
    hamburgerMenu.addEventListener('click', () => {
        mobileNavOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; 
    });

    closeBtn.addEventListener('click', () => {
        mobileNavOverlay.classList.remove('open');
        document.body.style.overflow = '';
    });

    // Logika Dropdown Portofolio Mobile (Toggle class 'show' di dropdown content)
    const dropbtnMobile = document.querySelector('.dropdown-mobile .dropbtn-mobile');
    const dropdownContentMobile = document.querySelector('.dropdown-content-mobile');
    
    if (dropbtnMobile && dropdownContentMobile) {
        dropbtnMobile.addEventListener('click', (e) => {
            e.preventDefault(); 
            e.stopPropagation(); 
            
            dropdownContentMobile.classList.toggle('show');
            
            // Toggle ikon panah
            const icon = dropbtnMobile.querySelector('.fa-caret-down');
            if (icon) {
                icon.classList.toggle('fa-rotate-180');
            }
        });
    }

    // --- 4. Smooth Scrolling & Menutup Navigasi Mobile Setelah Klik ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            
            if (this.classList.contains('dropbtn-mobile')) {
                return; 
            }
            
            if (this.getAttribute('href').length > 1) { 
                e.preventDefault();
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            }

            if (mobileNavOverlay.classList.contains('open')) {
                mobileNavOverlay.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });

    // --- 5. Update Tahun di Footer ---
    const currentYear = new Date().getFullYear();
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = currentYear;
    }

    // ====================================================================
    // --- 6. Penanganan Formulir Kontak dengan Formspree (AJAX) ---
    // Pastikan 'action' di HTML Anda berisi URL Formspree yang unik
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault(); // Mencegah form pindah halaman
            
            const submitButton = contactForm.querySelector('.btn-submit');
            const originalText = submitButton.textContent;

            // Mengubah tampilan tombol saat mengirim
            submitButton.textContent = 'Mengirim...';
            submitButton.disabled = true;

            try {
                const formData = new FormData(this);
                const response = await fetch(this.action, {
                    method: this.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json' // PENTING untuk Formspree AJAX
                    }
                });

                if (response.ok) {
                    // Sukses
                    alert('✅ Pesan berhasil terkirim! Kami akan segera menghubungi Anda.');
                    contactForm.reset(); 
                } else {
                    // Gagal (termasuk validasi Formspree)
                    alert('❌ Gagal mengirim pesan. Pastikan semua kolom terisi dengan benar.');
                }
            } catch (error) {
                // Gagal (kesalahan jaringan)
                console.error('Network Error:', error);
                alert('❌ Terjadi kesalahan jaringan. Silakan coba lagi nanti.');
            }

            // Kembalikan tombol ke kondisi semula
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        });
    } 
    // ====================================================================


    // --- PRELOADER LOGIC (Dijalankan saat seluruh halaman dan aset SANGAT SIAP) ---
// Progress Counter Animation
let progress = 0;
const duration = 2000; // 2 detik untuk sampai 100%
const increment = 100 / (duration / 16); // Update setiap 16ms (60fps)

const percentageElement = document.querySelector('.progress-percentage');
const circleElement = document.querySelector('.progress-ring-circle');
const radius = circleElement.r.baseVal.value;
const circumference = 2 * Math.PI * radius;

// Set initial state
circleElement.style.strokeDasharray = circumference;
circleElement.style.strokeDashoffset = circumference;

function updateProgress() {
    if (progress < 100) {
        progress += increment;
        if (progress > 100) progress = 100;
        
        // Update percentage text
        percentageElement.textContent = Math.floor(progress) + '%';
        
        // Update circle progress
        const offset = circumference - (progress / 100) * circumference;
        circleElement.style.strokeDashoffset = offset;
        
        requestAnimationFrame(updateProgress);
    } else {
        // Setelah selesai, fade out preloader
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            preloader.classList.add('fade-out');
            
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }, 300);
    }
}

// Mulai animasi saat DOM loaded
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        updateProgress();
    }, 200); // Delay sedikit untuk smooth start
});
});