document.addEventListener('DOMContentLoaded', () => {
    // Simple fade up animation for elements
    const fadeElements = document.querySelectorAll('.fade-up, .title-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Handle delays for staggered animations
    const delayElements = document.querySelectorAll('.delay-1, .delay-2, .delay-3');
    delayElements.forEach(el => {
        if(el.classList.contains('delay-1')) el.style.transitionDelay = '0.1s';
        if(el.classList.contains('delay-2')) el.style.transitionDelay = '0.2s';
        if(el.classList.contains('delay-3')) el.style.transitionDelay = '0.3s';
    });
});
