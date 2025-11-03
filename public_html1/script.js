// Simple JavaScript for essential interactions

// Update current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

function handleNavbarScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
}

// Add scroll event listener
window.addEventListener('scroll', handleNavbarScroll);

// Smooth scroll for navigation links
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Add click handlers to all scroll links
document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get target from href or data-target
        let target = this.getAttribute('href');
        if (!target || target === '#') {
            target = this.getAttribute('data-target');
        }
        
        // Remove # if present
        target = target ? target.replace('#', '') : 'hero';
        
        smoothScrollTo(target);
    });
});

// Initialize on page load
window.addEventListener('load', function() {
    // Check initial scroll position
    handleNavbarScroll();
});
