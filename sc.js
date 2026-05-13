/* ========================================
   ROYAL FURNITURE - JavaScript المتكامل
   معرض أثاث فاخر - مشروع تخرج
   ======================================== */

// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    
    /* ---------- 1. شاشة التحميل (Loading Screen) ---------- */
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    }

    /* ---------- 2. المؤشر المخصص (Custom Cursor) ---------- */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        // إخفاء المؤشر العادي
        document.body.style.cursor = 'none';
        
        // تحريك المؤشر المخصص مع الماوس
        document.addEventListener('mousemove', function(e) {
            cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
            
            setTimeout(() => {
                cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
            }, 50);
        });
        
        // تأثير عند الضغط على العناصر القابلة للنقر
        const clickables = document.querySelectorAll('a, button, .gallery-item, .filter-btn, .tag-cloud-item');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = `scale(1.5)`;
                cursorFollower.style.transform = `scale(1.3)`;
                cursorFollower.style.border = '2px solid #c9a03d';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = `scale(1)`;
                cursorFollower.style.transform = `scale(1)`;
                cursorFollower.style.border = '1.5px solid rgba(201, 160, 61, 0.6)';
            });
        });
    }

    /* ---------- 3. شريط التنقل - تأثير التمرير ---------- */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /* ---------- 4. تفعيل الروابط النشطة في شريط التنقل ---------- */
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    /* ---------- 5. قائمة الهامبرغر (للأجهزة المحمولة) ---------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', function() {
            navLinksContainer.classList.toggle('active');
            // تغيير أيقونة القائمة
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // إغلاق القائمة عند الضغط على رابط
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    /* ---------- 6. تأثير التمرير السلس (Smooth Scroll) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ---------- 7. فلترة الصور حسب الفئة ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    function filterGallery(category) {
        let visibleCount = 0;
        
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category') || '';
            
            if (category === 'all' || itemCategory.includes(category)) {
                item.style.display = 'block';
                visibleCount++;
                // إضافة تأثير تلاشي
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
        
        // عرض رسالة إذا لم تكن هناك نتائج
        const galleryGrid = document.querySelector('.gallery-grid');
        let noResultsMsg = document.querySelector('.no-results');
        
        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results';
                noResultsMsg.innerHTML = '<p style="text-align:center;color:#c9a03d;padding:2rem;">⚠️ لا توجد قطع أثاث في هذا التصنيف حالياً</p>';
                galleryGrid.parentElement.appendChild(noResultsMsg);
            }
            noResultsMsg.style.display = 'block';
        } else if (noResultsMsg) {
            noResultsMsg.style.display = 'none';
        }
    }
    
    // إضافة حدث لكل زر تصفية
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة الكلاس active من جميع الأزرار
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-filter');
            filterGallery(category);
        });
    });

    /* ---------- 8. نظام الوسوم (Tags Cloud) المتقدم ---------- */
    // جمع كل الوسوم من الصور
    const allTagsSet = new Set();
    
    galleryItems.forEach(item => {
        const tags = item.querySelectorAll('.tag-badge');
        tags.forEach(tag => {
            const tagText = tag.innerText.trim();
            allTagsSet.add(tagText);
        });
    });
    
    const tagsCloud = document.getElementById('tagsCloud');
    if (tagsCloud && allTagsSet.size > 0) {
        tagsCloud.innerHTML = '';
        
        // تحويل Set إلى Array وفرزها
        const sortedTags = Array.from(allTagsSet).sort();
        
        sortedTags.forEach(tag => {
            const tagElement = document.createElement('div');
            tagElement.className = 'tag-cloud-item';
            tagElement.innerText = tag;
            tagElement.setAttribute('data-tag', tag);
            
            // إضافة حدث النقر على الوسم
            tagElement.addEventListener('click', function() {
                // إزالة التحديد من جميع الوسوم
                document.querySelectorAll('.tag-cloud-item').forEach(t => {
                    t.classList.remove('active-tag');
                });
                this.classList.add('active-tag');
                
                const selectedTag = this.innerText;
                let hasMatch = false;
                
                // فلترة الصور بناءً على الوسم
                galleryItems.forEach(item => {
                    const itemTags = Array.from(item.querySelectorAll('.tag-badge')).map(t => t.innerText.trim());
                    if (itemTags.includes(selectedTag)) {
                        item.style.display = 'block';
                        hasMatch = true;
                    } else {
                        item.style.display = 'none';
                    }
                });
                
                // تغيير زر التصفية إلى "الكل" وإلغاء تنشيط باقي الأزرار
                filterBtns.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-filter') === 'all') {
                        btn.classList.add('active');
                    }
                });
                
                // إضافة تأثير عند عدم وجود نتائج
                const galleryGrid = document.querySelector('.gallery-grid');
                let noResultsMsg = document.querySelector('.no-results-tag');
                if (!hasMatch) {
                    if (!noResultsMsg) {
                        noResultsMsg = document.createElement('div');
                        noResultsMsg.className = 'no-results-tag';
                        noResultsMsg.innerHTML = '<p style="text-align:center;color:#c9a03d;padding:2rem;">🔍 لا توجد صور بهذا الوسم حالياً</p>';
                        galleryGrid.parentElement.appendChild(noResultsMsg);
                    }
                    noResultsMsg.style.display = 'block';
                    setTimeout(() => {
                        if (noResultsMsg) noResultsMsg.style.display = 'none';
                    }, 2000);
                } else if (noResultsMsg) {
                    noResultsMsg.style.display = 'none';
                }
            });
            
            tagsCloud.appendChild(tagElement);
        });
    }
    
    /* ---------- 9. معاينة الصور بتكبير (Lightbox) ---------- */
    // إنشاء عنصر Lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-img" src="" alt="">
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(lightbox);
    
    // إضافة أنماط الـ Lightbox ديناميكياً
    const lightboxStyles = document.createElement('style');
    lightboxStyles.textContent = `
        .lightbox {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            z-index: 10000;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }
        .lightbox.active {
            display: flex;
            animation: fadeIn 0.3s ease;
        }
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        .lightbox-img {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 8px;
            border: 2px solid #c9a03d;
        }
        .lightbox-caption {
            text-align: center;
            color: #c9a03d;
            margin-top: 15px;
            font-size: 1rem;
        }
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: -40px;
            font-size: 2rem;
            color: #c9a03d;
            cursor: pointer;
            transition: 0.3s;
        }
        .lightbox-close:hover {
            transform: scale(1.2);
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(lightboxStyles);
    
    // تفعيل Lightbox عند الضغط على الصور
    const galleryImages = document.querySelectorAll('.gallery-image img');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            lightboxImg.src = this.src;
            const parentItem = this.closest('.gallery-item');
            const title = parentItem?.querySelector('.item-info h4')?.innerText || 'قطعة أثاث فاخرة';
            lightboxCaption.innerText = title;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // إغلاق Lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) closeLightbox();
    });
    
    // إغلاق Lightbox بالضغط على ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    /* ---------- 10. تأثير التمرير (Scroll Reveal / AOS بديل) ---------- */
    const fadeElements = document.querySelectorAll('.gallery-item, .video-card, .contact-wrapper, .section-header');
    
    function checkScroll() {
        fadeElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }
    
    // تعيين الأنماط الأولية لعناصر التلاشي
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', checkScroll);
    checkScroll();

    /* ---------- 11. إحصائيات متحركة (Counter Animation) ---------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    function animateNumbers() {
        if (animated) return;
        
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            const sectionTop = statsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                animated = true;
                statNumbers.forEach(stat => {
                    const targetText = stat.innerText;
                    const target = parseInt(targetText);
                    if (!isNaN(target)) {
                        let current = 0;
                        const increment = target / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                stat.innerText = targetText;
                                clearInterval(timer);
                            } else {
                                stat.innerText = Math.floor(current) + '+';
                            }
                        }, 30);
                    }
                });
            }
        }
    }
    
    window.addEventListener('scroll', animateNumbers);
    animateNumbers();

    /* ---------- 12. زر التمرير للأعلى (Back to Top) ---------- */
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTop);
    
    // إضافة أنماط زر العودة للأعلى
    const backToTopStyles = document.createElement('style');
    backToTopStyles.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 45px;
            height: 45px;
            background: #c9a03d;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: 0.3s;
            z-index: 999;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        .back-to-top:hover {
            background: #b58c2e;
            transform: translateY(-5px);
        }
        .back-to-top i {
            color: #0a0806;
            font-size: 1.2rem;
        }
        @media (max-width: 768px) {
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 40px;
                height: 40px;
            }
        }
    `;
    document.head.appendChild(backToTopStyles);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ---------- 13. تحسين الفيديوهات (إضافة poster تلقائي) ---------- */
    const videos = document.querySelectorAll('.video-card video');
    videos.forEach(video => {
        // إضافة عناصر تحكم بالفيديو
        video.setAttribute('controls', 'controls');
        
        // منع التحميل التلقائي للفيديو
        video.preload = 'metadata';
        
        // عند انتهاء الفيديو إعادة التشغيل من البداية
        video.addEventListener('ended', function() {
            this.currentTime = 0;
        });
    });

    /* ---------- 14. منع النقر بزر الفأرة الأيمن على الصور (حماية بسيطة) ---------- */
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
    });

    /* ---------- 15. رسالة ترحيب في وحدة التحكم (للإبهار) ---------- */
    console.log('%c✨ معرض الأثاث الفاخر - مشروع تخرج 2025 ✨', 'color: #c9a03d; font-size: 16px; font-weight: bold;');
    console.log('%cتم تصميم هذا الموقع بألوان غامقة وتجربة مستخدم احترافية', 'color: #e8e2da; font-size: 12px;');
    
}); // نهاية DOMContentLoaded

/* ---------- 16. منع تحميل الصور ببطء (Lazy Loading إضافي) ---------- */
// إضافة lazy loading للصور التي لم تحدد بعد
window.addEventListener('load', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
    });
});

/* ---------- 17. معالجة الأخطاء (Error Handling) ---------- */
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.warn('فشل تحميل الصورة:', e.target.src);
        e.target.src = 'https://placehold.co/600x400/1a1612/c9a03d?text=صورة+غير+متاحة';
    }
});