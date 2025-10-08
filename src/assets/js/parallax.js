/**
 * Parallax scrolling effect for welcome section stars background
 */

document.addEventListener('DOMContentLoaded', function() {
    const welcomeSection = document.querySelector('#about-bill');
    
    if (!welcomeSection) return;
    
    // Parallax effect on scroll
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const sectionTop = welcomeSection.offsetTop;
        const sectionHeight = welcomeSection.offsetHeight;
        
        // Only apply parallax when section is in view
        if (scrolled + window.innerHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
            const yPos = (scrolled - sectionTop) * 0.5; // 0.5 = parallax speed (slower than normal scroll)
            welcomeSection.style.setProperty('--parallax-offset', `${yPos}px`);
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Initial call
    updateParallax();
});
