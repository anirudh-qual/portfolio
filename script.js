// Cover Page and Sidebar Functionality
let hasScrolled = false;
let sidebarVisible = false;
let isNavigating = false;

// Initialize cover page
document.addEventListener('DOMContentLoaded', function() {
    const coverPage = document.getElementById('cover-page');
    const sidebarNav = document.getElementById('sidebar-nav');
    const mainContent = document.getElementById('main-content');
    
    // Show cover page initially
    coverPage.style.display = 'flex';
    sidebarNav.style.display = 'flex';
    mainContent.style.display = 'block';
    
    // Hide sidebar initially
    sidebarNav.classList.remove('visible');
    mainContent.classList.remove('shifted');
    
    // Check if user has already scrolled (for page refresh)
    if (window.scrollY > 100) {
        hasScrolled = true;
        sidebarVisible = true;
        coverPage.classList.add('scrolled');
        sidebarNav.classList.add('visible');
        mainContent.classList.add('shifted');
    }
});

// Cover page scroll functions
function scrollToContent() {
    const coverPage = document.getElementById('cover-page');
    const sidebarNav = document.getElementById('sidebar-nav');
    const mainContent = document.getElementById('main-content');
    
    // Animate cover page out
    coverPage.classList.add('scrolled');
    
    // Show sidebar and shift content
    setTimeout(() => {
        sidebarNav.classList.add('visible');
        mainContent.classList.add('shifted');
        hasScrolled = true;
        sidebarVisible = true;
    }, 400);
    
    // Smooth scroll to main content
    setTimeout(() => {
        document.getElementById('home').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 800);
}

function scrollToContact() {
    scrollToContent();
    setTimeout(() => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 1200);
}

// Scroll detection for automatic cover page transition
window.addEventListener('scroll', () => {
    // Don't trigger cover page changes during navigation
    if (isNavigating) return;
    
    const coverPage = document.getElementById('cover-page');
    const sidebarNav = document.getElementById('sidebar-nav');
    const mainContent = document.getElementById('main-content');
    
    if (window.scrollY > 100) {
        // Scrolled down - hide cover page
        if (!hasScrolled) {
            coverPage.classList.add('scrolled');
            sidebarNav.classList.add('visible');
            mainContent.classList.add('shifted');
            hasScrolled = true;
            sidebarVisible = true;
        }
    } else if (window.scrollY <= 10) {
        // Scrolled back to very top - show cover page
        if (hasScrolled) {
            // Reset cover page to original state
            coverPage.classList.remove('scrolled');
            sidebarNav.classList.remove('visible');
            mainContent.classList.remove('shifted');
            hasScrolled = false;
            sidebarVisible = false;
            
            // Ensure proper display after transition
            setTimeout(() => {
                if (window.scrollY <= 10) {
                    coverPage.style.display = 'flex';
                    coverPage.style.visibility = 'visible';
                    // Force main content to stay unshifted
                    mainContent.classList.remove('shifted');
                }
            }, 800);
        }
    }
});

// Sidebar navigation functionality
document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Set navigation flag to prevent cover page from showing
        isNavigating = true;
        
        // Remove active class from all links
        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Smooth scroll to section
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // For home link, scroll to a position that shows home section, not cover page
            if (targetId === '#home') {
                window.scrollTo({
                    top: 200, // Scroll to show home section, not cover page
                    behavior: 'smooth'
                });
            } else {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
        
        // Reset navigation flag after scrolling completes
        setTimeout(() => {
            isNavigating = false;
        }, 1000);
    });
});



// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});



// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate form submission (replace with actual form handling)
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Typing animation for cover page title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const coverName = document.querySelector('.cover-name');
    if (coverName && !sessionStorage.getItem('typingAnimationDone')) {
        const originalText = coverName.textContent;
        typeWriter(coverName, originalText, 80);
        sessionStorage.setItem('typingAnimationDone', 'true');
    }
});

// Project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Skill item hover effects
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    // Update sidebar links
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});



// Lazy loading for images (if you add real images later)
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// Cover page floating elements animation
function animateFloatingElements() {
    const elements = document.querySelectorAll('.floating-element');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
    });
}

// Initialize floating elements animation
document.addEventListener('DOMContentLoaded', animateFloatingElements);

// Keyboard navigation for cover page
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const coverPage = document.getElementById('cover-page');
        if (coverPage && !coverPage.classList.contains('scrolled')) {
            scrollToContent();
        }
    }
});

// Console welcome message
console.log(`
%cWelcome to Twisha's Portfolio! 👋
%cBuilt with ❤️ using HTML, CSS, and JavaScript
%cFeaturing Hydejack-style cover page and sidebar navigation
`, 
'color: #007acc; font-size: 20px; font-weight: bold;',
'color: #666; font-size: 14px;',
'color: #667eea; font-size: 12px;'
); 