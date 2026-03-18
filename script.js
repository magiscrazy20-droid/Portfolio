/**
 * High-Fidelity Claymorphism Portfolio
 * JavaScript for interactions, animations, and functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initSmoothScroll();
    initTypewriter();
});

/**
 * Navigation functionality - Tubelight style
 */
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mainNav = document.getElementById('mainNav');
    
    // Hamburger menu toggle (mobile only)
    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
        
        // Close nav when clicking a nav item on mobile
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 767) {
                    hamburgerBtn.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            });
        });
    }
    
    // Click handler for nav items
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');
        });
    });
    
    // Throttled scroll handler for active state
    let ticking = false;
    
    const updateActiveNav = () => {
        const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
        const scrollPos = window.pageYOffset + window.innerHeight / 3;
        
        for (let i = sections.length - 1; i >= 0; i--) {
            const section = document.getElementById(sections[i]);
            if (section && section.offsetTop <= scrollPos) {
                navItems.forEach(nav => {
                    nav.classList.remove('active');
                    if (nav.dataset.section === sections[i]) {
                        nav.classList.add('active');
                    }
                });
                break;
            }
        }
        
        ticking = false;
    };
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateActiveNav);
            ticking = true;
        }
    });
    
    // Initial call
    updateActiveNav();
}

/**
 * Scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    // Check if Intersection Observer is supported
    if (!('IntersectionObserver' in window)) {
        return;
    }
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class for animation
                entry.target.classList.add('animate-visible');
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll(
        '.about-card, .experience-card, .skill-category, .project-card, .education-card, .certification-card, .contact-card'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add CSS for visible state
    const style = document.createElement('style');
    style.textContent = `
        .animate-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Mobile menu functionality
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuBtn || !navLinks) return;
    
    menuBtn.addEventListener('click', () => {
        // Toggle menu visibility
        if (navLinks.style.display === 'flex') {
            closeMobileMenu();
        } else {
            // Open mobile menu
            navLinks.style.display = 'flex';
            navLinks.style.position = 'fixed';
            navLinks.style.top = '0';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.height = '100vh';
            navLinks.style.background = 'rgba(244, 241, 250, 0.98)';
            navLinks.style.flexDirection = 'column';
            navLinks.style.alignItems = 'center';
            navLinks.style.justifyContent = 'center';
            navLinks.style.gap = '2rem';
            navLinks.style.zIndex = '999';
            navLinks.style.padding = '2rem';
            navLinks.style.opacity = '0';
            navLinks.style.transition = 'opacity 0.3s ease';
            
            // Add close button
            addCloseButton();
            
            // Fade in
            requestAnimationFrame(() => {
                navLinks.style.opacity = '1';
            });
            
            menuBtn.style.display = 'none';
        }
    });
}

function addCloseButton() {
    const existingBtn = document.querySelector('.close-menu-btn');
    if (existingBtn) return;
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-menu-btn';
    closeBtn.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>';
    closeBtn.style.position = 'fixed';
    closeBtn.style.top = '1.5rem';
    closeBtn.style.right = '1.5rem';
    closeBtn.style.zIndex = '1001';
    closeBtn.style.padding = '0.5rem';
    closeBtn.style.background = 'white';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.border = 'none';
    closeBtn.style.opacity = '0';
    closeBtn.style.transition = 'opacity 0.3s ease';
    
    closeBtn.addEventListener('click', closeMobileMenu);
    
    document.body.appendChild(closeBtn);
    
    // Fade in close button
    requestAnimationFrame(() => {
        closeBtn.style.opacity = '1';
    });
}

function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    
    if (navLinks) {
        navLinks.style.opacity = '0';
        setTimeout(() => {
            navLinks.style.display = '';
            navLinks.style.position = '';
            navLinks.style.top = '';
            navLinks.style.left = '';
            navLinks.style.width = '';
            navLinks.style.height = '';
            navLinks.style.background = '';
            navLinks.style.flexDirection = '';
            navLinks.style.alignItems = '';
            navLinks.style.justifyContent = '';
            navLinks.style.gap = '';
            navLinks.style.zIndex = '';
            navLinks.style.padding = '';
            navLinks.style.opacity = '';
            navLinks.style.transition = '';
        }, 300);
    }
    
    if (closeBtn) {
        closeBtn.style.opacity = '0';
        setTimeout(() => closeBtn.remove(), 300);
    }
    
    if (menuBtn) {
        setTimeout(() => {
            menuBtn.style.display = 'flex';
        }, 300);
    }
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#' || !href) return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            
            if (target) {
                const nav = document.querySelector('.tubelight-nav');
                const navHeight = nav ? nav.offsetHeight : 60;
                const targetPosition = target.offsetTop - navHeight - 15;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Add parallax effect to blobs on mouse move (desktop only)
 */
function initParallax() {
    if (window.innerWidth < 992) return;
    
    const blobs = document.querySelectorAll('.clay-blob');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            blob.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// Initialize parallax on desktop
if (window.innerWidth >= 992) {
    initParallax();
}

// Re-init on resize
window.addEventListener('resize', () => {
    if (window.innerWidth >= 992) {
        initParallax();
    }
});

/**
 * Typing effect for hero text - cycles through titles
 */
function initTypewriter() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;
    
    const titles = [
        'Python Developer',
        'AI Automation Developer',
    ];
    
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentTitle.length) {
            // Finished typing, wait then delete
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next title
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing after initial animation
    setTimeout(type, 1500);
}

/**
 * Intersection Observer for section reveal animations
 */
function initSectionReveal() {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.8s ease';
        sectionObserver.observe(section);
    });
    
    // Add CSS for section visibility
    const sectionStyle = document.createElement('style');
    sectionStyle.textContent = `
        .section-visible {
            opacity: 1 !important;
        }
    `;
    document.head.appendChild(sectionStyle);
}

// Initialize section reveal
initSectionReveal();

/**
 * Contact card hover effects enhancement
 */
function initContactCards() {
    const cards = document.querySelectorAll('.contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
        });
    });
}

// Initialize contact cards
initContactCards();

/**
 * Button ripple effect
 */
function initButtonRipple() {
    const buttons = document.querySelectorAll('.clay-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            // Animate ripple
            ripple.animate([
                {
                    width: '0px',
                    height: '0px',
                    opacity: 1
                },
                {
                    width: '300px',
                    height: '300px',
                    opacity: 0
                }
            ], {
                duration: 600,
                easing: 'ease-out'
            });
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize button ripple
initButtonRipple();

/**
 * Floating shapes random movement
 */
function initFloatingShapes() {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        // Add random initial positions
        const randomX = Math.random() * 30 - 15;
        const randomY = Math.random() * 30 - 15;
        const randomDelay = Math.random() * 2;
        
        shape.style.animationDelay = `${randomDelay}s`;
        shape.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });
}

// Initialize floating shapes
initFloatingShapes();
