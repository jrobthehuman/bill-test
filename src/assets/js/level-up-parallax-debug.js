/**
 * Debug version of Level Up Section Parallax Effect
 * This version includes console logging to help diagnose iOS Safari issues
 */

(function() {
    'use strict';

    console.log('Parallax script loaded');

    // Simple test function
    function testBasicFunctionality() {
        console.log('Testing basic functionality...');
        
        // Test if elements exist
        const section = document.querySelector('.level-up-section');
        const plusGroups = document.querySelectorAll('.cs-plus-group');
        
        console.log('Section found:', !!section);
        console.log('Plus groups found:', plusGroups.length);
        
        if (plusGroups.length > 0) {
            plusGroups.forEach((group, index) => {
                console.log(`Plus group ${index}:`, group);
                group.style.backgroundColor = 'rgba(255, 0, 0, 0.3)'; // Red background for testing
                group.style.border = '2px solid red';
            });
        }
        
        // Test scroll detection
        let scrollCount = 0;
        function testScroll() {
            scrollCount++;
            if (scrollCount <= 5) { // Only log first 5 scroll events
                console.log('Scroll detected:', window.pageYOffset);
            }
        }
        
        window.addEventListener('scroll', testScroll, { passive: true });
        
        // Test device detection
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                     (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        
        console.log('Device info:', {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            maxTouchPoints: navigator.maxTouchPoints,
            isIOS: isIOS
        });
    }

    // Initialize when DOM is ready
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', testBasicFunctionality);
        } else {
            testBasicFunctionality();
        }
    }

    init();

})();
