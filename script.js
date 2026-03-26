document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Functionality
    const stickyHeader = document.getElementById('stickyHeader');
    const firstFold = window.innerHeight * 0.8;
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > firstFold) {
            if (currentScroll > lastScrollY) {
                // Scrolling down -> Header appears
                if (stickyHeader) stickyHeader.classList.add('visible');
            } else {
                // Scrolling up -> Header disappears
                if (stickyHeader) stickyHeader.classList.remove('visible');
            }
        } else {
            // Above first fold -> Always hide the sticky header
            if (stickyHeader) stickyHeader.classList.remove('visible');
        }
        
        lastScrollY = currentScroll;
    });

    // 2. Interactive Image Carousel with Zoom (Hero Section)
    const mainImageContainer = document.getElementById('mainImageContainer');
    const mainImage = document.getElementById('mainCarouselImage');
    const zoomLens = document.getElementById('zoomLens');
    const zoomResult = document.getElementById('zoomResult');
    const thumbnails = document.querySelectorAll('.thumb');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    let currentIndex = 0;

    const updateCarousel = (index) => {
        thumbnails.forEach(t => t.classList.remove('active'));
        if (thumbnails[index]) {
            thumbnails[index].classList.add('active');
            const newSrc = thumbnails[index].src;
            if (mainImage) mainImage.src = newSrc;
            if (zoomResult) zoomResult.style.backgroundImage = `url('${newSrc}')`;
        }
    };

    if (btnPrev && btnNext) {
        btnPrev.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : thumbnails.length - 1;
            updateCarousel(currentIndex);
        });
        
        btnNext.addEventListener('click', () => {
            currentIndex = (currentIndex < thumbnails.length - 1) ? currentIndex + 1 : 0;
            updateCarousel(currentIndex);
        });
    }

    if (thumbnails.length > 0) {
        thumbnails.forEach((thumb, idx) => {
            thumb.addEventListener('mouseenter', function() {
                currentIndex = idx;
                updateCarousel(currentIndex);
            });
            thumb.addEventListener('click', function() {
                currentIndex = idx;
                updateCarousel(currentIndex);
            });
        });
        if (zoomResult) zoomResult.style.backgroundImage = `url('${thumbnails[0].src}')`;
    }

    // Zoom Functionality Core Logic
    if (mainImageContainer && zoomLens && zoomResult) {
        mainImageContainer.addEventListener('mouseenter', () => {
            zoomLens.style.display = 'block';
            zoomResult.style.display = 'block';
            zoomResult.style.backgroundSize = `${mainImageContainer.offsetWidth * 2.5}px ${mainImageContainer.offsetHeight * 2.5}px`;
        });

        mainImageContainer.addEventListener('mouseleave', () => {
            zoomLens.style.display = 'none';
            zoomResult.style.display = 'none';
        });

        mainImageContainer.addEventListener('mousemove', moveLens);
        
        // Touch support
        mainImageContainer.addEventListener('touchmove', (e) => {
            e.preventDefault();
            moveLens(e.touches[0]);
        }, { passive: false });

        function moveLens(e) {
            const bounds = mainImageContainer.getBoundingClientRect();
            let x = e.clientX - bounds.left;
            let y = e.clientY - bounds.top;

            const lensWidth = zoomLens.offsetWidth;
            const lensHeight = zoomLens.offsetHeight;

            x = x - (lensWidth / 2);
            y = y - (lensHeight / 2);

            if (x > bounds.width - lensWidth) { x = bounds.width - lensWidth; }
            if (x < 0) { x = 0; }
            if (y > bounds.height - lensHeight) { y = bounds.height - lensHeight; }
            if (y < 0) { y = 0; }

            zoomLens.style.left = x + 'px';
            zoomLens.style.top = y + 'px';

            const cx = zoomResult.offsetWidth / lensWidth;
            const cy = zoomResult.offsetHeight / lensHeight;
            
            zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
        }
    }

    // 3. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const p = faq.querySelector('.faq-answer p');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Open if wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 4. Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 5. Modal Logic
    const catalogModal = document.getElementById('catalogModal');
    const callbackModal = document.getElementById('callbackModal');
    
    // open bindings
    document.querySelectorAll('.trigger-catalog').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (catalogModal) catalogModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    document.querySelectorAll('.trigger-call-back').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (callbackModal) callbackModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // close bindings
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetModal = document.getElementById(btn.getAttribute('data-close'));
            if (targetModal) targetModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // clicking outside modal handles
    [catalogModal, callbackModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });

    // 6. Form Submission Logic
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Trigger feedback
            if (form.id === 'brochureForm') {
                alert('Catalogue sent!');
            } else if (form.id === 'callbackForm') {
                alert('Call back requested!');
            } else {
                alert('Submitted successfully!');
            }

            // Close any active modal
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
            form.reset();
        });
    });

    // 7. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const desktopNav = document.querySelector('.desktop-nav');
    
    if (menuToggle && desktopNav) {
        menuToggle.addEventListener('click', () => {
            desktopNav.classList.toggle('active');
            if (desktopNav.classList.contains('active')) {
                desktopNav.style.display = 'block';
                desktopNav.style.position = 'absolute';
                desktopNav.style.top = '100%';
                desktopNav.style.left = '0';
                desktopNav.style.width = '100%';
                desktopNav.style.background = '#fff';
                desktopNav.style.padding = '20px';
                desktopNav.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
                desktopNav.style.zIndex = '999';
            } else {
                desktopNav.style.display = 'none';
            }
        });
    }

});
