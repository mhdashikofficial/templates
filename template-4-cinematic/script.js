document.addEventListener('DOMContentLoaded', () => {
    
    gsap.registerPlugin(ScrollTrigger);

    // Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const overlayMenu = document.querySelector('.overlay-menu');
    const body = document.body;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        overlayMenu.classList.toggle('active');
        
        if(overlayMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    });

    // Parallax Images
    const parallaxImages = document.querySelectorAll('.parallax img, .parallax-img img');
    parallaxImages.forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            yPercent: -20,
            ease: 'none'
        });
    });

    // Fade Up
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Simulated Split Text for Hero
    const splitText = document.querySelector('.split-text');
    if(splitText) {
        gsap.from(splitText, {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: 'power4.out',
            delay: 0.2
        });
    }

    // Horizontal Gallery Scroll
    const galleryScroll = document.querySelector('.gallery-scroll');
    const galleryTrack = document.querySelector('.gallery-track');
    
    if(galleryScroll && window.innerWidth > 768) {
        // Calculate how far to move left
        function getScrollAmount() {
            let trackWidth = galleryTrack.scrollWidth;
            return -(trackWidth - window.innerWidth + 200); // 200 padding adjustment
        }

        const tween = gsap.to(galleryTrack, {
            x: getScrollAmount,
            ease: "none"
        });

        ScrollTrigger.create({
            trigger: galleryScroll,
            start: "top top",
            end: () => `+=${getScrollAmount() * -1}`,
            pin: true,
            animation: tween,
            scrub: 1,
            invalidateOnRefresh: true
        });
    }
});
