/**
 * Calendar Lazy Loader
 * Loads Google Calendar iframe with early loading and loading state
 */
document.addEventListener('DOMContentLoaded', function() {
    const placeholder = document.getElementById('calendar-placeholder');
    
    // Early return if placeholder doesn't exist on this page
    if (!placeholder) {
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                loadCalendar();
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Load when element is 1000px away from viewport
        rootMargin: '1000px'
    });
    
    observer.observe(placeholder);
    
    function loadCalendar() {
        console.log('Loading calendar...'); // Debug log
        const iframe = document.createElement('iframe');
        iframe.src = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0IZvaW63T0reFQBGGq3WIdWOPpapuXmAlxTMCP2aJsaGWVC5ohlF0nUwvx8-vGJOnQz8RaAzCW?gv=true';
        iframe.style.border = '0';
        iframe.title = 'Google Calendar Booking';
        iframe.className = 'calendar-iframe';
        // Remove lazy loading since we're controlling the loading timing
        
        iframe.onload = function() {
            console.log('Calendar loaded!'); // Debug log
            placeholder.style.display = 'none';
        };
        
        placeholder.parentNode.appendChild(iframe);
    }
});
