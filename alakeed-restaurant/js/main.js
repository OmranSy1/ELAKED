/* ============================================ */
/* ============ ملف JavaScript الرئيسي ======= */
/* ============ مطعم العكيد - جميع التفاعلات === */
/* ============================================ */

(function () {
    'use strict';

    /* ============================================ */
    /* ========== انتظار تحميل DOM بالكامل ======= */
    /* ============================================ */
    document.addEventListener('DOMContentLoaded', function () {
        initSplashScreen();
        initNavbar();
        initMobileMenu();
        initSmoothScroll();
        initScrollToTop();
        initActiveNavLink();
        initScrollAnimations();
        initMenuFilter();
        initTestimonialsSlider();
        initLazyLoading();
        initCurrentYear();
        initContactForm();
        initGalleryLightbox();
    });

    /* ============================================ */
    /* ========== 1. شاشة الافتتاح Splash ======== */
    /* ============================================ */
    function initSplashScreen() {
        const splash = document.getElementById('splashScreen');
        if (!splash) return;

        // منع التمرير أثناء ظهور شاشة الافتتاح
        document.body.classList.add('no-scroll');

        // إخفاء شاشة الافتتاح بعد ثانية واحدة
        setTimeout(function () {
            splash.classList.add('hide');
            document.body.classList.remove('no-scroll');

            // إزالة العنصر من DOM بعد انتهاء الأنيميشن
            setTimeout(function () {
                if (splash.parentNode) {
                    splash.style.display = 'none';
                }
            }, 800);
        }, 1000); // ثانية واحدة كما هو مطلوب
    }

    /* ============================================ */
    /* ========== 2. شريط التنقل Sticky ========== */
    /* ============================================ */
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        // متغير للأداء - تحديد هل تم التمرير أم لا
        let lastScroll = 0;
        let ticking = false;

        window.addEventListener('scroll', function () {
            const currentScroll = window.pageYOffset;

            if (!ticking) {
                window.requestAnimationFrame(function () {
                    handleNavbarScroll(navbar, currentScroll);
                    lastScroll = currentScroll;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    function handleNavbarScroll(navbar, scrollPosition) {
        // إضافة كلاس scrolled عند التمرير لأسفل أكثر من 100px
        if (scrollPosition > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    /* ============================================ */
    /* ========== 3. قائمة الجوال Mobile Menu ===== */
    /* ============================================ */
    function initMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!menuToggle || !navMenu) return;

        // تبديل حالة القائمة
        menuToggle.addEventListener('click', function () {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // إغلاق القائمة عند النقر على أي رابط
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });

        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function (e) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }

    /* ============================================ */
    /* ========== 4. التمرير السلس =============== */
    /* ============================================ */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(function (link) {
            link.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '') return;

                const target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();
                const navHeight = document.getElementById('navbar').offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            });
        });
    }

    /* ============================================ */
    /* ========== 5. زر العودة للأعلى =========== */
    /* ============================================ */
    function initScrollToTop() {
        const scrollBtn = document.getElementById('scrollTop');
        if (!scrollBtn) return;

        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 500) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });

        scrollBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ============================================ */
    /* ========== 6. الرابط النشط في القائمة ====== */
    /* ============================================ */
    function initActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (sections.length === 0 || navLinks.length === 0) return;

        function updateActiveLink() {
            const scrollPos = window.pageYOffset + 150;

            sections.forEach(function (section) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(function (link) {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        let scrollTicking = false;
        window.addEventListener('scroll', function () {
            if (!scrollTicking) {
                window.requestAnimationFrame(function () {
                    updateActiveLink();
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        });
    }

    /* ============================================ */
    /* ========== 7. أنيميشن التمرير Scroll AOS == */
    /* ============================================ */
    function initScrollAnimations() {
        // التحقق من دعم IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            // في حالة عدم الدعم، اعرض جميع العناصر مباشرة
            const animatedElements = document.querySelectorAll('[data-aos]');
            animatedElements.forEach(function (el) {
                el.classList.add('aos-animate');
            });
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.getAttribute('data-aos-delay') || 0;
                    el.style.setProperty('--aos-delay', delay + 'ms');
                    el.classList.add('aos-animate');
                    observer.unobserve(el);
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('[data-aos]');
        animatedElements.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ============================================ */
    /* ========== 8. تصفية قائمة الطعام ========== */
    /* ============================================ */
    function initMenuFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const menuCards = document.querySelectorAll('.menu-card');

        if (filterBtns.length === 0) return;

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                // إزالة الحالة النشطة من جميع الأزرار
                filterBtns.forEach(function (b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                menuCards.forEach(function (card) {
                    const category = card.getAttribute('data-category');

                    if (filter === 'all' || filter === category) {
                        card.classList.remove('hide');
                        // إعادة تشغيل الأنيميشن
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(function () {
                            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(function () {
                            card.classList.add('hide');
                            card.style.opacity = '';
                            card.style.transform = '';
                        }, 300);
                    }
                });
            });
        });
    }

    /* ============================================ */
    /* ========== 9. سلايدر آراء العملاء ========= */
    /* ============================================ */
    function initTestimonialsSlider() {
        const track = document.querySelector('.testimonial-track');
        const cards = document.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dotsContainer = document.getElementById('sliderDots');

        if (!track || cards.length === 0) return;

        let currentIndex = 0;
        let autoSlideInterval;

        // إنشاء النقاط (dots)
        if (dotsContainer) {
            cards.forEach(function (_, index) {
                const dot = document.createElement('span');
                dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
                dot.setAttribute('data-index', index);
                dot.addEventListener('click', function () {
                    goToSlide(parseInt(this.getAttribute('data-index')));
                    resetAutoSlide();
                });
                dotsContainer.appendChild(dot);
            });
        }

        function goToSlide(index) {
            if (index < 0) index = cards.length - 1;
            if (index >= cards.length) index = 0;

            currentIndex = index;
            track.style.transform = 'translateX(' + (currentIndex * 100) + '%)';

            // تحديث النقاط
            const dots = document.querySelectorAll('.slider-dot');
            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function nextSlide() {
            goToSlide(currentIndex + 1);
        }

        function prevSlide() {
            goToSlide(currentIndex - 1);
        }

        // أزرار التحكم
        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                nextSlide();
                resetAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                prevSlide();
                resetAutoSlide();
            });
        }

        // التشغيل التلقائي
        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        startAutoSlide();

        // إيقاف التشغيل التلقائي عند التحويم
        const slider = document.getElementById('testimonialsSlider');
        if (slider) {
            slider.addEventListener('mouseenter', function () {
                clearInterval(autoSlideInterval);
            });
            slider.addEventListener('mouseleave', function () {
                startAutoSlide();
            });
        }

        // دعم اللمس على الجوال
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // سحب لليسار = التالي (في RTL)
                    nextSlide();
                } else {
                    // سحب لليمين = السابق
                    prevSlide();
                }
                resetAutoSlide();
            }
        }
    }

    /* ============================================ */
    /* ========== 10. Lazy Loading للصور ========== */
    /* ============================================ */
    function initLazyLoading() {
        // التحقق من دعم loading="lazy" المدمج
        if ('loading' in HTMLImageElement.prototype) {
            // المتصفح يدعم lazy loading المدمج
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(function (img) {
                img.src = img.src; // تفعيل التحميل
            });
            return;
        }

        // Fallback باستخدام IntersectionObserver
        if (!('IntersectionObserver' in window)) return;

        const lazyImageObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    if (lazyImage.dataset.src) {
                        lazyImage.src = lazyImage.dataset.src;
                        lazyImage.classList.add('loaded');
                        lazyImageObserver.unobserve(lazyImage);
                    }
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(function (img) {
            lazyImageObserver.observe(img);
        });
    }

    /* ============================================ */
    /* ========== 11. تحديث السنة الحالية ======== */
    /* ============================================ */
    function initCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    /* ============================================ */
    /* ========== 12. نموذج التواصل ============== */
    /* ============================================ */
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // ⚠️ ملاحظة: هذا مجرد تنبيه تجريبي
            // لاستقبال الرسائل فعلياً، تحتاج إلى Backend أو خدمة مثل FormSubmit أو EmailJS
            const formData = new FormData(form);
            const name = formData.get('name');

            showNotification('شكراً لك ' + name + '! تم استلام رسالتك بنجاح. سنتواصل معك قريباً.', 'success');
            form.reset();
        });
    }

    /* ============================================ */
    /* ========== 13. Lightbox لمعرض الصور ======= */
    /* ============================================ */
    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');

        galleryItems.forEach(function (item) {
            item.addEventListener('click', function (e) {
                e.preventDefault();
                const img = this.querySelector('img');
                if (!img || !img.src || img.src.endsWith('#')) return;

                // إنشاء Lightbox ديناميكياً
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = `
                    <div class="lightbox-content">
                        <button class="lightbox-close" aria-label="إغلاق">&times;</button>
                        <img src="${img.src}" alt="${img.alt || 'Gallery'}">
                    </div>
                `;

                document.body.appendChild(lightbox);
                document.body.classList.add('no-scroll');

                // إظهار الـ lightbox
                setTimeout(function () {
                    lightbox.classList.add('active');
                }, 10);

                // إغلاق الـ lightbox
                function closeLightbox() {
                    lightbox.classList.remove('active');
                    setTimeout(function () {
                        if (lightbox.parentNode) {
                            lightbox.remove();
                        }
                        document.body.classList.remove('no-scroll');
                    }, 300);
                }

                lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
                lightbox.addEventListener('click', function (e) {
                    if (e.target === lightbox) closeLightbox();
                });

                // الإغلاق بزر ESC
                document.addEventListener('keydown', function escHandler(e) {
                    if (e.key === 'Escape') {
                        closeLightbox();
                        document.removeEventListener('keydown', escHandler);
                    }
                });
            });
        });
    }

    /* ============================================ */
    /* ========== نظام الإشعارات Toast ========== */
    /* ============================================ */
    function showNotification(message, type) {
        type = type || 'info';

        const notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;

        // إضافة الأنماط إذا لم تكن موجودة
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 30px;
                    background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%);
                    color: #0a0a0a;
                    padding: 16px 24px;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-weight: 600;
                    transform: translateX(150%);
                    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    max-width: 90vw;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification i {
                    font-size: 1.3rem;
                }
                .lightbox {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.9);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    padding: 20px;
                }
                .lightbox.active {
                    opacity: 1;
                }
                .lightbox-content {
                    position: relative;
                    max-width: 90%;
                    max-height: 90%;
                    transform: scale(0.8);
                    transition: transform 0.3s ease;
                }
                .lightbox.active .lightbox-content {
                    transform: scale(1);
                }
                .lightbox-content img {
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 12px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                }
                .lightbox-close {
                    position: absolute;
                    top: -50px;
                    left: 0;
                    background: var(--primary-gold, #d4af37);
                    color: #000;
                    border: none;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    font-size: 1.5rem;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);
        setTimeout(function () {
            notification.classList.add('show');
        }, 100);

        setTimeout(function () {
            notification.classList.remove('show');
            setTimeout(function () {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 400);
        }, 4000);
    }

    /* ============================================ */
    /* ========== تأثير Parallax للفيديو ========== */
    /* ============================================ */
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo && scrolled < window.innerHeight) {
            heroVideo.style.transform = 'translate(-50%, calc(-50% + ' + (scrolled * 0.3) + 'px))';
        }
    });

    /* ============================================ */
    /* ========== كونسول رسالة ترحيبية =========== */
    /* ============================================ */
    console.log('%cمرحباً بك في مطعم العكيد! 🍽️', 'color: #d4af37; font-size: 24px; font-weight: bold;');
    console.log('%cموقع احترافي مصمم بحب ♥', 'color: #888; font-size: 14px;');

})();
