/**
 * Level Up Section Parallax Effect
 * Creates scroll-based parallax movement for the background plus decorations
 * iOS Safari compatible version using CSS-based approach
 */

(function() {
    'use strict';

    let plusGroups = [];
    let isIOS = false;
    let observer = null;

    // Detect iOS devices
    function detectIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
               (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
               /iPhone|iPad|iPod|iOS/.test(navigator.userAgent);
    }

    // Check if device has limited parallax support
    function hasLimitedParallaxSupport() {
        return isIOS || /Android/.test(navigator.userAgent);
    }

    // Initialize parallax effect
    function initParallax() {
        isIOS = detectIOS();
        
        // Find all plus group elements
        plusGroups = document.querySelectorAll('.cs-plus-group');
        
        if (plusGroups.length === 0) {
            console.log('No .cs-plus-group elements found');
            return;
        }

        console.log(`Found ${plusGroups.length} plus groups, iOS: ${isIOS}`);

        // For iOS and other limited devices, use a simpler CSS-based approach
        if (hasLimitedParallaxSupport()) {
            initCSSParallax();
        } else {
            initJSParallax();
        }
    }

    // CSS-based parallax for iOS and limited devices
    function initCSSParallax() {
        const section = document.querySelector('.level-up-section');
        if (!section) return;

        // Add a special class to enable CSS transforms
        section.classList.add('css-parallax-enabled');
        
        // Use Intersection Observer to trigger animations when section is visible
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });

            observer.observe(section);
        }

        // Set initial position
        plusGroups.forEach((group, index) => {
            group.style.transform = 'translate3d(0, 0, 0)';
            group.style.transition = 'none';
            // Add a slight delay for each group
            group.style.animationDelay = `${index * 0.2}s`;
        });
    }

    // JavaScript-based parallax for desktop
    function initJSParallax() {
        let ticking = false;

        // Set initial position
        plusGroups.forEach(group => {
            group.style.transform = 'translate3d(0, 0, 0)';
        });

        // Throttled scroll handler
        function throttledScrollHandler() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }

        // Update parallax transforms
        function updateParallax() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const section = document.querySelector('.level-up-section');
            
            if (!section) {
                ticking = false;
                return;
            }
            
            const sectionRect = section.getBoundingClientRect();
            const sectionTop = sectionRect.top + scrollTop;
            const sectionHeight = section.offsetHeight;
            const windowHeight = window.innerHeight;
            
            const sectionBottom = sectionTop + sectionHeight;
            const relativeScroll = scrollTop - sectionTop;
            
            // Apply parallax when section is in viewport
            if (scrollTop + windowHeight > sectionTop - 200 && scrollTop < sectionBottom + 200) {
                plusGroups.forEach((group, index) => {
                    const speed = index === 0 ? 1.5 : 1.2;
                    const maxMovement = 150;
                    const movement = Math.min(Math.max(relativeScroll * speed * -0.08, -maxMovement), maxMovement);
                    
                    group.style.transform = `translate3d(0, ${movement}px, 0)`;
                });
            }
            
            ticking = false;
        }

        // Bind scroll event
        window.addEventListener('scroll', throttledScrollHandler, { passive: true });
        updateParallax();
    }

    // Respect user's motion preferences
    function shouldEnableParallax() {
        return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Clean up function
    function cleanup() {
        if (observer) {
            observer.disconnect();
        }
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
        
        // Clean up on page unload
        window.addEventListener('beforeunload', cleanup);
    }

    // Start the script
    init();

})();
