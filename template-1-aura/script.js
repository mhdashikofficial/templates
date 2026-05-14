document.addEventListener('DOMContentLoaded', () => {
    
    // --- Preloader ---
    const preloader = document.querySelector('.preloader');
    const progressBar = document.querySelector('.progress');
    
    gsap.to(progressBar, {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut',
        onComplete: () => {
            gsap.to(preloader, {
                yPercent: -100,
                duration: 0.8,
                ease: 'power4.inOut',
                onComplete: () => {
                    initAnimations();
                }
            });
        }
    });

    // --- Theme Switcher ---
    const themeBtns = document.querySelectorAll('.theme-btn');
    const body = document.body;

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            themeBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            // Set theme
            const theme = btn.getAttribute('data-set-theme');
            body.className = `theme-${theme}`;
            body.setAttribute('data-theme', theme);
            
            // Trigger a small animation on change
            gsap.from('body', { opacity: 0.8, duration: 0.3 });
        });
    });

    // --- Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
        });

        const hoverElements = document.querySelectorAll('a, button, .magnetic, .portfolio-item');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
                follower.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
                follower.classList.remove('hovering');
            });
        });
    }

    // --- Magnetic Elements ---
    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(mag => {
        mag.addEventListener('mousemove', (e) => {
            const rect = mag.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(mag, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        mag.addEventListener('mouseleave', () => {
            gsap.to(mag, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // --- Portfolio Filter ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    gsap.to(item, { scale: 1, opacity: 1, duration: 0.4, display: 'block' });
                } else {
                    gsap.to(item, { scale: 0.8, opacity: 0, duration: 0.4, display: 'none' });
                }
            });
        });
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- Scroll to Top ---
    const scrollTopBtn = document.getElementById('scrollToTop');
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- GSAP Animations (Triggered after preloader) ---
    function initAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Animations
        gsap.to('.hero-title span', {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 1,
            ease: 'power4.out'
        });

        gsap.to('.fade-up', {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.to('.fade-in', {
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out'
        });

        // Parallax Elements
        const parallaxEls = document.querySelectorAll('.parallax');
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) / 100;
            const y = (e.clientY - window.innerHeight / 2) / 100;

            parallaxEls.forEach(el => {
                const speed = el.getAttribute('data-speed');
                gsap.to(el, {
                    x: x * speed * 100,
                    y: y * speed * 100,
                    duration: 1
                });
            });
        });

        // Scroll Trigger Animations
        const fadeUpElements = document.querySelectorAll('.fade-up:not(.hero .fade-up)');
        fadeUpElements.forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });

        const fadeRightEls = document.querySelectorAll('.fade-right');
        fadeRightEls.forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%'
                },
                x: -50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });

        const fadeLeftEls = document.querySelectorAll('.fade-left');
        fadeLeftEls.forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%'
                },
                x: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });

        // Number Counters
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 90%',
                onEnter: () => {
                    const target = +counter.getAttribute('data-target');
                    gsap.to(counter, {
                        innerHTML: target,
                        duration: 2,
                        snap: { innerHTML: 1 },
                        ease: 'power2.out'
                    });
                },
                once: true
            });
        });
        
        // Simple Testimonial Auto Scroll
        const track = document.querySelector('.testimonial-track');
        if(track) {
           let scrollAmount = 0;
           setInterval(()=>{
               scrollAmount += 1;
               if(scrollAmount > 50) scrollAmount = -50;
               gsap.to(track, {x: -scrollAmount, duration: 0.1, ease: 'none'});
           }, 50);
        }
    }
});
