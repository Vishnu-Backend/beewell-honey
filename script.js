// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Product Benefits Modal
function showBenefitsModal(icon, productName, price, description, benefits, buyLink) {
    const modal = document.getElementById('benefitsModal');
    document.getElementById('modalProductIcon').textContent = icon;
    document.getElementById('modalProductName').textContent = productName;
    document.getElementById('modalProductPrice').textContent = price;
    document.getElementById('modalProductDesc').textContent = description;
    document.getElementById('modalBuyBtn').href = buyLink;
    
    const benefitsList = document.getElementById('modalBenefitsList');
    benefitsList.innerHTML = '';
    benefits.forEach(benefit => {
        const li = document.createElement('li');
        li.textContent = benefit;
        benefitsList.appendChild(li);
    });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBenefitsModal() {
    const modal = document.getElementById('benefitsModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('benefitsModal');
    if (e.target === modal) {
        closeBenefitsModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBenefitsModal();
    }
});

// Scroll Progress Indicator
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Mobile menu toggle with scroll lock
let menuToggle, mobileMenu, menuOverlay;

// Initialize menu elements when DOM is ready
function initMobileMenu() {
    menuToggle = document.getElementById('menuToggle');
    mobileMenu = document.getElementById('mobileMenu');
    menuOverlay = document.getElementById('menuOverlay');
    
    if (!menuToggle || !mobileMenu || !menuOverlay) {
        console.warn('Mobile menu elements not found');
        return;
    }
}

// Make toggleMenu globally accessible
window.toggleMenu = function() {
    if (!mobileMenu || !menuToggle || !menuOverlay) {
        initMobileMenu();
        if (!mobileMenu || !menuToggle || !menuOverlay) return;
    }
    
    const isActive = mobileMenu.classList.toggle('active');
    menuToggle.classList.toggle('active', isActive);
    menuOverlay.classList.toggle('active', isActive);
    document.body.classList.toggle('menu-open', isActive);
};

// Close menu function
function closeMobileMenu() {
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (menuToggle) menuToggle.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('active');
    document.body.classList.remove('menu-open');
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    
    // Close menu when link clicked
    document.querySelectorAll('.mobile-nav-links a, .nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu when overlay clicked
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close menu when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768 && mobileMenu && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        }, 250);
    });
});

// Active menu highlighting on scroll
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinksAll.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Hero Slider - Auto-slide with manual controls
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;
let isPaused = false;

function showSlide(n) {
    if (slides.length === 0) return;
    
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Update current slide index
    currentSlide = (n + slides.length) % slides.length;
    
    // Add active class to current slide and dot
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }
}

// Make changeSlide globally accessible with direction support
window.changeSlide = function(n) {
    if (typeof n === 'number') {
        if (n === -1) {
            // Previous slide
            showSlide(currentSlide - 1);
        } else if (n === 1) {
            // Next slide
            showSlide(currentSlide + 1);
        } else {
            // Direct slide index
            showSlide(n);
        }
    } else {
        // Direct slide index
        showSlide(n);
    }
    resetAutoSlide();
};

function startAutoSlide() {
    if (!isPaused && slides.length > 0) {
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4500); // 4.5 seconds
    }
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Initialize slider
if (slides.length > 0) {
    showSlide(0);
    startAutoSlide();
}

// Pause slider on hover
const heroSlider = document.querySelector('.hero-slider');
if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => {
        isPaused = true;
        clearInterval(slideInterval);
    });
    
    heroSlider.addEventListener('mouseleave', () => {
        isPaused = false;
        startAutoSlide();
    });
}

// Trust Counter Animation
function animateTrustCounter() {
    const trustCounter = document.getElementById('trustCounter');
    if (!trustCounter) return;
    
    const target = 1500;
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            trustCounter.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            trustCounter.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const hasPlus = target >= 100; // Add + for numbers >= 100
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = hasPlus ? Math.floor(target).toLocaleString() + '+' : Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = hasPlus ? Math.floor(start).toLocaleString() + '+' : Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for Trust Counter (triggers once)
const trustSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateTrustCounter();
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '0px'
});

// Observe trust section
const trustSection = document.querySelector('.trust-section');
if (trustSection) {
    trustSectionObserver.observe(trustSection);
}

// Intersection Observer for Counter Animation (triggers once)
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px'
});

// Observe all stat numbers
document.querySelectorAll('.stat-number').forEach(stat => {
    counterObserver.observe(stat);
});

// Section Reveal Animation
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

// Stat Cards Animation
const statCardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);
        }
    });
}, {
    threshold: 0.3
});

document.querySelectorAll('.stat-card').forEach(card => {
    statCardObserver.observe(card);
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Testimonial Slider
let testimonialPosition = 0;
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
let autoTestimonialInterval;

// Make moveTestimonials globally accessible
window.moveTestimonials = function(direction) {
    if (!testimonialTrack || !testimonialCards.length) return;
    
    const cardWidth = testimonialCards[0].offsetWidth;
    const gap = window.innerWidth <= 768 ? 12 : window.innerWidth <= 1024 ? 20 : 32;
    const cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const maxPosition = -(testimonialCards.length - cardsPerView) * (cardWidth + gap);
    
    // Move by one card width + gap for smooth one-by-one sliding
    testimonialPosition += direction * (cardWidth + gap);
    
    if (testimonialPosition > 0) {
        testimonialPosition = maxPosition;
    } else if (testimonialPosition < maxPosition) {
        testimonialPosition = 0;
    }
    
    testimonialTrack.style.transform = `translateX(${testimonialPosition}px)`;
    resetTestimonialAutoSlide();
};

function startTestimonialAutoSlide() {
    autoTestimonialInterval = setInterval(() => {
        moveTestimonials(-1);
    }, 4000);
}

function resetTestimonialAutoSlide() {
    clearInterval(autoTestimonialInterval);
    startTestimonialAutoSlide();
}

if (testimonialTrack) {
    startTestimonialAutoSlide();
    
    // Pause auto-slide on hover
    testimonialTrack.addEventListener('mouseenter', () => {
        clearInterval(autoTestimonialInterval);
    });
    
    testimonialTrack.addEventListener('mouseleave', () => {
        startTestimonialAutoSlide();
    });
}

// Responsive testimonial adjustment
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (testimonialTrack) {
            testimonialPosition = 0;
            testimonialTrack.style.transform = 'translateX(0)';
        }
    }, 250);
});

// Product and Benefit Cards Animation
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.product-card, .benefit-card, .testimonial-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    cardObserver.observe(el);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active section
    highlightActiveSection();
    
    // Ensure first slide is visible
    if (slides.length > 0) {
        showSlide(0);
    }
});
