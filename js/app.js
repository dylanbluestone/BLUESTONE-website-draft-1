/* ================================
   BLUESTONE AI - MAIN JAVASCRIPT
   ================================ */

// ================================
// GLOBAL VARIABLES
// ================================

let currentTestimonial = 0;
let isScrolled = false;
let supabase = null;

// ================================
// UTILITY FUNCTIONS
// ================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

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

// ================================
// SUPABASE INITIALIZATION
// ================================

function initializeSupabase() {
    try {
        // Initialize Supabase client
        // Replace with your actual Supabase URL and anon key
        const supabaseUrl = 'https://your-project.supabase.co';
        const supabaseKey = 'your-anon-key';

        if (typeof window.supabase !== 'undefined') {
            supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
            console.log('Supabase initialized successfully');
        } else {
            console.warn('Supabase not loaded. Waitlist form will show demo behavior.');
        }
    } catch (error) {
        console.error('Failed to initialize Supabase:', error);
    }
}

// ================================
// NAVIGATION FUNCTIONALITY
// ================================

function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Handle mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Handle scroll effects
    const handleScroll = throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 50 && !isScrolled) {
            navbar.classList.add('scrolled');
            isScrolled = true;
        } else if (scrollTop <= 50 && isScrolled) {
            navbar.classList.remove('scrolled');
            isScrolled = false;
        }
    }, 16);

    window.addEventListener('scroll', handleScroll);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// HERO ANIMATIONS
// ================================

function initializeHeroAnimations() {
    const particles = document.getElementById('particles');

    if (particles) {
        // Create floating particles
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particles.appendChild(particle);
        }
    }

    // Animate brain SVG nodes and connections
    const nodes = document.querySelectorAll('.neural-network .node');
    const connections = document.querySelectorAll('.neural-network .connection');

    // Add random delays to node animations
    nodes.forEach((node, index) => {
        node.style.animationDelay = `${index * 0.3}s`;
    });

    // Add random delays to connection animations
    connections.forEach((connection, index) => {
        connection.style.animationDelay = `${index * 0.5}s`;
    });
}

// ================================
// TESTIMONIALS CAROUSEL
// ================================

function initializeTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const totalTestimonials = testimonialCards.length;

    if (totalTestimonials === 0) return;

    function showTestimonial(index) {
        // Hide all testimonials
        testimonialCards.forEach((card, i) => {
            card.classList.remove('active');
            if (dots[i]) dots[i].classList.remove('active');
        });

        // Show current testimonial
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }

        currentTestimonial = index;
    }

    // Auto-rotate testimonials
    function autoRotate() {
        const nextIndex = (currentTestimonial + 1) % totalTestimonials;
        showTestimonial(nextIndex);
    }

    // Set up auto-rotation
    let testimonialInterval = setInterval(autoRotate, 5000);

    // Pause auto-rotation when user interacts
    function pauseAutoRotation() {
        clearInterval(testimonialInterval);
        setTimeout(() => {
            testimonialInterval = setInterval(autoRotate, 5000);
        }, 10000); // Resume after 10 seconds
    }

    // Add click handlers to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
            pauseAutoRotation();
        });
    });

    // Initialize first testimonial
    showTestimonial(0);
}

// Global functions for carousel controls
function nextTestimonial() {
    const totalTestimonials = document.querySelectorAll('.testimonial-card').length;
    const nextIndex = (currentTestimonial + 1) % totalTestimonials;
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (dots[i]) dots[i].classList.remove('active');
    });

    if (testimonialCards[nextIndex]) {
        testimonialCards[nextIndex].classList.add('active');
    }
    if (dots[nextIndex]) {
        dots[nextIndex].classList.add('active');
    }

    currentTestimonial = nextIndex;
}

function prevTestimonial() {
    const totalTestimonials = document.querySelectorAll('.testimonial-card').length;
    const prevIndex = currentTestimonial === 0 ? totalTestimonials - 1 : currentTestimonial - 1;
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (dots[i]) dots[i].classList.remove('active');
    });

    if (testimonialCards[prevIndex]) {
        testimonialCards[prevIndex].classList.add('active');
    }
    if (dots[prevIndex]) {
        dots[prevIndex].classList.add('active');
    }

    currentTestimonial = prevIndex;
}

function currentTestimonialIndex(index) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (dots[i]) dots[i].classList.remove('active');
    });

    if (testimonialCards[index - 1]) {
        testimonialCards[index - 1].classList.add('active');
    }
    if (dots[index - 1]) {
        dots[index - 1].classList.add('active');
    }

    currentTestimonial = index - 1;
}

// ================================
// WAITLIST FORM
// ================================

function initializeWaitlistForm() {
    const form = document.getElementById('waitlist-form');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const email = formData.get('email');
        const name = formData.get('name');
        const role = formData.get('role');

        // Validate form
        if (!email || !role) {
            showError('Please fill in all required fields.');
            return;
        }

        if (!isValidEmail(email)) {
            showError('Please enter a valid email address.');
            return;
        }

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Joining...';
        submitButton.disabled = true;

        try {
            // Try to submit to Supabase
            if (supabase) {
                const { data, error } = await supabase
                    .from('waitlist')
                    .insert([
                        {
                            email: email,
                            name: name || null,
                            role: role,
                            created_at: new Date().toISOString(),
                            source: 'website'
                        }
                    ]);

                if (error) {
                    throw error;
                }

                // Track conversion with Rewardful
                if (typeof rewardful !== 'undefined') {
                    rewardful('convert', {
                        email: email,
                        amount: 0,
                        currency: 'USD'
                    });
                }

                // Save email for future checkout (if Stripe integration is loaded)
                if (typeof saveWaitlistEmail === 'function') {
                    saveWaitlistEmail(email);
                }

                // Log referral attribution for debugging
                if (window.Rewardful && window.Rewardful.referral) {
                    console.log('Waitlist signup attributed to affiliate:', window.Rewardful.referral);
                }

                showSuccess();
            } else {
                // Demo mode - simulate success after delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                showSuccess();
                console.log('Demo mode: Form submission simulated', { email, name, role });
            }

        } catch (error) {
            console.error('Waitlist submission error:', error);
            showError('Something went wrong. Please try again or contact us at hello@bluestoneai.com');
        } finally {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });

    function showSuccess() {
        form.style.display = 'none';
        errorMessage.style.display = 'none';
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function showError(message) {
        const errorP = errorMessage.querySelector('p');
        if (errorP) {
            errorP.textContent = message;
        }
        successMessage.style.display = 'none';
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// ================================
// SCROLL ANIMATIONS
// ================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .feature-card, .step, .testimonial-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Stagger animation for feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Stagger animation for steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.animationDelay = `${index * 0.2}s`;
    });
}

// ================================
// SCROLL TO TOP BUTTON
// ================================

function initializeScrollToTop() {
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollToTopBtn);

    const handleScroll = throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }, 16);

    window.addEventListener('scroll', handleScroll);

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ================================
// DEMO FUNCTIONALITY
// ================================

function showDemo() {
    // This function can be expanded to show a demo modal or redirect to a demo page
    alert('Demo functionality coming soon! Join our waitlist to be notified when the demo is available.');
}

function scrollToWaitlist() {
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection) {
        const offsetTop = waitlistSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ================================
// FORM ENHANCEMENTS
// ================================

function initializeFormEnhancements() {
    // Add floating label animation
    const inputs = document.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });

        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });

    // Real-time email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('input', debounce(() => {
            const isValid = input.value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
            input.classList.toggle('error-input', !isValid && input.value !== '');
        }, 300));
    });
}

// ================================
// ACCESSIBILITY ENHANCEMENTS
// ================================

function initializeAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only';
    skipLink.style.position = 'absolute';
    skipLink.style.top = '-40px';
    skipLink.style.left = '6px';
    skipLink.style.padding = '8px';
    skipLink.style.background = 'var(--primary-green)';
    skipLink.style.color = 'white';
    skipLink.style.textDecoration = 'none';
    skipLink.style.borderRadius = '4px';
    skipLink.style.zIndex = '10000';

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Keyboard navigation for carousel
    document.addEventListener('keydown', (e) => {
        if (e.target.closest('.testimonials-carousel')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevTestimonial();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextTestimonial();
            }
        }
    });

    // Focus management for mobile menu
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            setTimeout(() => {
                if (navMenu.classList.contains('active')) {
                    const firstLink = navMenu.querySelector('.nav-link');
                    if (firstLink) firstLink.focus();
                }
            }, 100);
        });
    }
}

// ================================
// PERFORMANCE MONITORING
// ================================

function initializePerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        if ('performance' in window) {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
        }
    });

    // Monitor scroll performance
    let scrollCount = 0;
    const scrollHandler = () => {
        scrollCount++;
        if (scrollCount % 100 === 0) {
            console.log('Scroll events processed:', scrollCount);
        }
    };

    window.addEventListener('scroll', throttle(scrollHandler, 16));
}

// ================================
// INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Bluestone AI website initializing...');

    // Initialize all modules
    initializeSupabase();
    initializeNavigation();
    initializeHeroAnimations();
    initializeTestimonials();
    initializeWaitlistForm();
    initializeScrollAnimations();
    initializeScrollToTop();
    initializeFormEnhancements();
    initializeAccessibility();

    // Initialize performance monitoring in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        initializePerformanceMonitoring();
    }

    console.log('Bluestone AI website initialized successfully!');
});

// ================================
// ERROR HANDLING
// ================================

window.addEventListener('error', (event) => {
    console.error('JavaScript error:', event.error);
    // In production, you might want to send this to an error tracking service
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // In production, you might want to send this to an error tracking service
});

// ================================
// EXPORT FOR TESTING
// ================================

// Export functions for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        nextTestimonial,
        prevTestimonial,
        showDemo,
        scrollToWaitlist
    };
}