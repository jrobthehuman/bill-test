/**
 * Right Fit Section Parallax Scroll Effects
 * Creates smooth slide-to-center effects for tablet and desktop versions
 */

(function() {
    'use strict';

    let slideElements = [];
    let ticking = false;

    // Initialize parallax scroll effects
    function initParallaxEffects() {
        // Respect user's motion preferences
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        
        slideElements = document.querySelectorAll('[data-scroll-trigger]');
        
        if (slideElements.length === 0) {
            return;
        }

        // Initial positioning - start elements off-screen
        slideElements.forEach(element => {
            const isRightSlide = element.classList.contains('cs-slide-from-right');
            const isLeftSlide = element.classList.contains('cs-slide-from-left');
            
            if (isRightSlide || isLeftSlide) {
                const isMobile = window.innerWidth < 768;
                const maxOffset = isMobile ? (isRightSlide ? 200 : 300) : (isRightSlide ? 400 : 600);
                const direction = isRightSlide ? 1 : -1;
                element.style.transform = `translate3d(${maxOffset * direction}px, 0, 0)`;
            }
        });

        setupParallaxScrollListener();
        updateParallaxPositions();
    }    // Parallax scroll listener with requestAnimationFrame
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
        
        // Use passive listeners for better mobile performance
        window.addEventListener('scroll', requestTick, { passive: true });
        window.addEventListener('resize', requestTick, { passive: true });
        
        // Additional event for mobile Safari
        document.addEventListener('touchmove', requestTick, { passive: true });
    }
    
    // Update parallax positions based on scroll
    function updateParallaxPositions() {
        const windowHeight = window.innerHeight;
        
        slideElements.forEach(element => {
            const isRightSlide = element.classList.contains('cs-slide-from-right');
            const isLeftSlide = element.classList.contains('cs-slide-from-left');
            
            if (!isRightSlide && !isLeftSlide) return;
            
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
                // Use smaller offsets on mobile screens
                const isMobile = window.innerWidth < 768;
                const maxOffset = isMobile ? (isRightSlide ? 200 : 300) : (isRightSlide ? 400 : 600);
                const direction = isRightSlide ? 1 : -1;
                const xOffset = maxOffset * direction * (1 - easedProgress);
                
                // Use transform3d for better mobile performance
                element.style.transform = `translate3d(${xOffset}px, 0, 0)`;
            } else if (elementTop > startPoint) {
                // Reset position when element is out of view
                const isMobile = window.innerWidth < 768;
                const resetMaxOffset = isMobile ? (isRightSlide ? 200 : 300) : (isRightSlide ? 400 : 600);
                const resetDirection = isRightSlide ? 1 : -1;
                element.style.transform = `translate3d(${resetMaxOffset * resetDirection}px, 0, 0)`;
            }
        });
    }

    // Easing function for smooth animation
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    // Handle window resize
    function handleResize() {
        initParallaxEffects();
    }

    // Initialize when DOM is ready
    function init() {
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

    // Start the script
    init();

})();
