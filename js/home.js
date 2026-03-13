// Home Page Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initCursorEffects();
    initBackgroundAnimations();
    initScrollAnimations();
    initTestimonialSlider();
    initHeroAnimations();
    initCategoryHoverEffects();
    initFloatingElements();
    initParticleSystem();
    initSearchFunctionality();
    updateCartCount();

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals or reset focus
            document.activeElement.blur();
        }
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            document.getElementById('searchBar').focus();
        }
    });
});

// Cursor Effects
function initCursorEffects() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        // Smooth cursor movement
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        followerX += (mouseX - followerX) * 0.05;
        followerY += (mouseY - followerY) * 0.05;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('button, a, .category-card, .benefit-card, .testimonial-card, .hero-btn');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-hover');
        });
    });

    // Click effects
    document.addEventListener('mousedown', () => {
        cursor.classList.add('cursor-click');
        cursorFollower.classList.add('cursor-click');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('cursor-click');
        cursorFollower.classList.remove('cursor-click');
    });
}

// Background Animations
function initBackgroundAnimations() {
    const bgShapes = document.querySelectorAll('.bg-shape');
    const floatingElements = document.querySelectorAll('.float-item');

    // Animate background shapes
    bgShapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 0.5}s`;
        shape.style.animationDuration = `${3 + index * 0.5}s`;
    });

    // Animate floating elements
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.3}s`;
        element.style.animationDuration = `${4 + index * 0.2}s`;
    });
}

// Particle System
function initParticleSystem() {
    const particles = document.querySelectorAll('.particle');

    particles.forEach((particle, index) => {
        // Random initial positions
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (3 + Math.random() * 4) + 's';
    });
}

// Floating Elements Animation
function initFloatingElements() {
    const floatItems = document.querySelectorAll('.float-item');

    floatItems.forEach((item, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            item.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }, 3000 + index * 500);
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const animateElements = document.querySelectorAll('.categories-section, .why-choose-section, .testimonials-section, .cta-section, .category-card, .benefit-card, .testimonial-card');

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');

        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Hero Section Animations
function initHeroAnimations() {
    // Staggered text animation
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroFeatures = document.querySelector('.hero-features');
    const heroActions = document.querySelector('.hero-actions');
    const heroStats = document.querySelector('.hero-stats');

    setTimeout(() => heroTitle.classList.add('animate-in'), 500);
    setTimeout(() => heroSubtitle.classList.add('animate-in'), 800);
    setTimeout(() => heroFeatures.classList.add('animate-in'), 1100);
    setTimeout(() => heroActions.classList.add('animate-in'), 1400);
    setTimeout(() => heroStats.classList.add('animate-in'), 1700);

    // Showcase items animation
    const showcaseItems = document.querySelectorAll('.showcase-item');
    showcaseItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('animate-in');
        }, 2000 + index * 200);
    });

    // Scroll indicator animation
    const scrollIndicator = document.querySelector('.scroll-indicator');
    setTimeout(() => {
        scrollIndicator.classList.add('animate-in');
    }, 2500);
}

// Category Hover Effects
function initCategoryHoverEffects() {
    const categoryCards = document.querySelectorAll('.category-card');

    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('card-hover');
        });

        card.addEventListener('mouseleave', () => {
            card.classList.remove('card-hover');
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');
    let currentIndex = 0;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.toggle('active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
    }

    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
    }

    // Event listeners
    nextBtn.addEventListener('click', nextTestimonial);
    prevBtn.addEventListener('click', prevTestimonial);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            showTestimonial(currentIndex);
        });
    });

    // Auto slide
    setInterval(nextTestimonial, 5000);
}

// Search Functionality
function initSearchFunctionality() {
    const searchBar = document.getElementById('searchBar');

    searchBar.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();

        if (query.length > 2) {
            // Redirect to products page with search query
            setTimeout(() => {
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }, 1000);
        }
    });

    searchBar.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (query) {
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

// Update Cart Count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.length;
    const navCartCount = document.getElementById('navCartCount');

    if (cartCount > 0) {
        navCartCount.textContent = cartCount;
        navCartCount.style.display = 'inline-block';
    } else {
        navCartCount.style.display = 'none';
    }
}

// Smooth scroll for anchor links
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

// Performance optimization - throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Add loading animation for page transitions
function addPageTransition() {
    const links = document.querySelectorAll('a[href]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                document.body.classList.add('page-transition');

                setTimeout(() => {
                    window.location.href = this.href;
                }, 300);
            }
        });
    });
}

// Initialize page transitions
addPageTransition();