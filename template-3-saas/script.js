document.addEventListener('DOMContentLoaded', () => {
    
    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Fade Up Elements
    const fadeElements = document.querySelectorAll('.fade-up:not(.hero .fade-up)');
    fadeElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Hero Animations (Immediate)
    gsap.from('.hero .fade-up', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out'
    });

    // Navbar Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Pricing Toggle
    const toggleSwitch = document.querySelector('.toggle-switch');
    const toggleContainer = document.querySelector('.billing-toggle');
    const prices = document.querySelectorAll('.price span:first-child');
    
    // Default monthly prices
    const monthlyPrices = ['0', '49', 'Custom'];
    // Annual prices (approx 20% off)
    const annualPrices = ['0', '39', 'Custom'];
    
    let isAnnual = false;

    toggleContainer.addEventListener('click', () => {
        isAnnual = !isAnnual;
        
        const spans = toggleContainer.querySelectorAll('span:not(.discount)');
        spans.forEach(span => span.classList.remove('active'));
        
        if(isAnnual) {
            toggleSwitch.style.background = '#10b981'; // Green for savings
            toggleSwitch.style.setProperty('--pseudo-transform', 'translateX(24px)');
            spans[1].classList.add('active');
            
            // Animate price change
            updatePrices(annualPrices);
        } else {
            toggleSwitch.style.background = 'var(--primary)';
            toggleSwitch.style.setProperty('--pseudo-transform', 'translateX(0)');
            spans[0].classList.add('active');
            
            // Animate price change
            updatePrices(monthlyPrices);
        }
    });

    // Inject dynamic CSS for toggle switch pseudo element
    const style = document.createElement('style');
    style.innerHTML = `
        .toggle-switch::after {
            transform: var(--pseudo-transform, translateX(0));
        }
    `;
    document.head.appendChild(style);

    function updatePrices(newPrices) {
        prices.forEach((priceEl, index) => {
            if(index < 2) { // Skip custom
                gsap.to(priceEl, {
                    opacity: 0,
                    y: -10,
                    duration: 0.2,
                    onComplete: () => {
                        priceEl.textContent = newPrices[index];
                        gsap.to(priceEl, {
                            opacity: 1,
                            y: 0,
                            duration: 0.2
                        });
                    }
                });
            }
        });
    }
});
