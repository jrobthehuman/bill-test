/**
 * Path Drawing Animation on Scroll
 * Animates SVG paths to create a "drawing" effect as they come into view
 */

(function() {
    'use strict';

    // Configuration
    const config = {
        threshold: 0.4, // Trigger when 40% visible
        rootMargin: '0px'
    };

    /**
     * Initialize path animations
     */
    function initPathAnimations() {
        const pathDecorations = document.querySelectorAll('.path-decoration');
        
        if (!pathDecorations.length) {
            console.log('No path decorations found');
            return;
        }

        console.log('Found', pathDecorations.length, 'path decorations');

        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) {
            // Fallback: just show the paths
            pathDecorations.forEach(decoration => {
                decoration.classList.add('path-visible');
            });
            return;
        }

        // Create intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('path-visible')) {
                    console.log('Path coming into view');
                    entry.target.classList.add('path-visible');
                }
            });
        }, config);

        // Observe each path decoration
        pathDecorations.forEach(decoration => {
            observer.observe(decoration);
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPathAnimations);
    } else {
        initPathAnimations();
    }
})();
