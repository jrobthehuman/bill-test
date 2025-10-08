/**
 * Level Up Section Parallax Effect
 * Creates scroll-based parallax movement for the background plus decorations
 */

(function() {
    'use strict';

    // Parallax configuration
    const PARALLAX_SPEED = 3; // Reduced speed for more controlled movement
    const THROTTLE_DELAY = 16; // ~60fps throttling

    let ticking = false;
    let plusGroups = [];

    // Initialize parallax effect
    function initParallax() {
        // Find all plus group elements
        plusGroups = document.querySelectorAll('.cs-plus-group');
        
        if (plusGroups.length === 0) {
            return; // No elements found, exit
        }

        // Set initial position
        plusGroups.forEach(group => {
            group.style.transform = 'translate3d(0, 0, 0)';
        });

        // Bind scroll event with throttling
        window.addEventListener('scroll', throttledScrollHandler, { passive: true });
        
        // Initial calculation
        updateParallax();
    }

    // Throttled scroll handler for performance
    function throttledScrollHandler() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // Update parallax transforms based on scroll position
    function updateParallax() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Find the level-up section to calculate relative position
        const section = document.querySelector('.level-up-section');
        if (!section) return;
        
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the section is in view - extended range
        const sectionBottom = sectionTop + sectionHeight;
        const relativeScroll = scrollTop - sectionTop;
        
        // Apply parallax when section is approaching, in view, or leaving
        if (scrollTop + windowHeight > sectionTop - 200 && scrollTop < sectionBottom + 200) {
            plusGroups.forEach((group, index) => {
                // Calculate parallax offset relative to section
                const speed = index === 0 ? PARALLAX_SPEED : PARALLAX_SPEED * 0.8;
                
                // Negative movement = shapes move up as you scroll down (classic parallax)
                const maxMovement = 200; // Increased range for more movement
                const movement = Math.min(Math.max(relativeScroll * speed * -0.1, -maxMovement), maxMovement);
                
                // Apply transform
                group.style.transform = `translate3d(0, ${movement}px, 0)`;
            });
        }
        
        ticking = false;
    }

    // Respect user's motion preferences
    function shouldEnableParallax() {
        return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Initialize when DOM is ready
    function init() {
        if (shouldEnableParallax()) {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initParallax);
            } else {
                initParallax();
            }
        }
    }

    // Start the script
    init();

})();
