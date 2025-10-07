/**
 * Right Fit Section Parallax Scroll Effects
 * Creates smooth slide-to-center effects for tablet and desktop versions
 */

(function() {
    'use strict';

    // Configuration
    const TABLET_BREAKPOINT = 768; // 48rem
    
    let slideElements = [];
    let isTabletOrDesktop = false;
    let ticking = false;

    // Initialize parallax scroll effects
    function initParallaxEffects() {
        updateBreakpoint();
        slideElements = document.querySelectorAll('[data-scroll-trigger]');
        
        if (slideElements.length === 0 || !isTabletOrDesktop) {
            // Reset transforms on mobile or if no elements found
            slideElements.forEach(element => {
                element.style.transform = '';
            });
            return;
        }

        setupParallaxScrollListener();
        updateParallaxPositions();
    }

    // Parallax scroll listener with requestAnimationFrame
    function setupParallaxScrollListener() {
        function update() {
            updateParallaxPositions();
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick, { passive: true });
        window.addEventListener('resize', requestTick);
    }
    
    // Update parallax positions based on scroll
    function updateParallaxPositions() {
        if (!isTabletOrDesktop) return;
        
        const windowHeight = window.innerHeight;
        
        slideElements.forEach(element => {
            const isRightSlide = element.classList.contains('cs-slide-from-right');
            const isLeftSlide = element.classList.contains('cs-slide-from-left');
            
            // Get each element's position individually
            const elementRect = element.getBoundingClientRect();
            const elementTop = elementRect.top;
            const elementBottom = elementRect.bottom;
            const elementHeight = elementRect.height;
            
            // Animation starts when element enters viewport, completes when centered
            const startPoint = windowHeight;
            const endPoint = windowHeight * 0.5 - elementHeight * 0.5;
            
            if (elementTop <= startPoint && elementBottom >= endPoint) {
                // Calculate progress (0 to 1) based on individual element position
                let progress = elementTop <= endPoint ? 1 : 
                    (startPoint - elementTop) / (startPoint - endPoint);
                progress = Math.max(0, Math.min(1, progress));
                
                // Apply easing and calculate transforms
                const easedProgress = easeOutCubic(progress);
                const maxOffset = isRightSlide ? 400 : 600;
                const direction = isRightSlide ? 1 : -1;
                const xOffset = maxOffset * direction * (1 - easedProgress);
                
                element.style.transform = `translateX(${xOffset}px)`;
            }
        });
    }

    // Easing function for smooth animation
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    // Update breakpoint check
    function updateBreakpoint() {
        isTabletOrDesktop = window.innerWidth >= TABLET_BREAKPOINT;
    }

    // Handle window resize
    function handleResize() {
        updateBreakpoint();
        initParallaxEffects();
    }

    // Respect user's motion preferences
    function shouldEnableAnimations() {
        return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Initialize when DOM is ready
    function init() {
        if (shouldEnableAnimations()) {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initParallaxEffects);
            } else {
                initParallaxEffects();
            }

            // Handle window resize
            let resizeTimeout;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(handleResize, 250);
            });
        }
    }

    // Start the script
    init();

})();
