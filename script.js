// =========================================================================
// Everything inside this block runs only after the entire HTML is loaded
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
    
    // --- Utility Function (Typed.js Safety Check) ---
    if (typeof Typed !== 'undefined') {
        new Typed(".role", {
            strings: [
                "Explore my collection of projects that blend creativity with technology.",
                "Each piece represents a unique journey in design and development.",
                "Gamer",
                "Mobile Developer",
                "Web Developer",
                "Freelancer",
                "Coder",
            ],
            loop: true,
            typeSpeed: 100,
            backSpeed: 80,
            backDelay: 1000,
        });
    } else {
        console.warn('Typed.js not loaded—check CDN.');
    }

    // --- 1. Enter Button Functionality ---
    const enterBtn = document.getElementById('enter-btn');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');

    if (enterBtn && introScreen && mainContent) {
        enterBtn.addEventListener('click', function() {
            introScreen.classList.add('hidden');
            setTimeout(() => {
                mainContent.classList.add('visible');
            }, 500);
        });
    }

    // --- 2. Hamburger Menu Toggle & Close Logic ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        // Toggle menu and hamburger state
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // --- 3. Smooth Scrolling for Anchor Links (FIXED) ---
    // The previous smooth scroll was blocking links to external files (like Resume.pdf).
    document.querySelectorAll('a[href^="#"], a[href]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            
            const href = this.getAttribute('href');
            const targetAttr = this.getAttribute('target');

            // CRITICAL FIX: If the link opens in a new tab OR is a file link (contains a '.'),
            // we stop here and let the browser perform its default action (open new tab/download).
            if (targetAttr === '_blank' || (href && !href.startsWith('#'))) {
                return; 
            }
            
            // Only execute smooth scroll if it's an internal section anchor
            if (href && href.startsWith('#')) {
                e.preventDefault(); 
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // --- 4. Form Submission Handler ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            e.target.reset();
        });
    }
    
    // --- 5. Clickable Portfolio Cards and Modal ---
    const cards = document.querySelectorAll('.portfolio-card');
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTags = document.getElementById('modal-tags');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            try {
                const projectData = JSON.parse(this.dataset.project);
                if (modal && modalImage && modalTitle && modalDescription && modalTags) {
                    modalImage.src = projectData.image;
                    modalImage.alt = projectData.title;
                    modalTitle.textContent = projectData.title;
                    modalDescription.textContent = projectData.description;
                    
                    modalTags.innerHTML = '';
                    projectData.tags.forEach(tag => {
                        const span = document.createElement('span');
                        span.className = 'portfolio-tag';
                        span.textContent = tag;
                        modalTags.appendChild(span);
                    });
                    
                    modal.style.display = 'block';
                }
            } catch (e) {
                console.error("Error parsing project data:", e);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', () => { if (modal) modal.style.display = 'none'; });

    window.addEventListener('click', (event) => {
        if (event.target === modal) modal.style.display = 'none';
    });
    
    // --- 6. Skills Entrance Animation ---
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150); // 150ms stagger per icon
    });

    // --- 7. Skills Grid Scroll Animation ---
    const gridContainer = document.querySelector('.grid-container');
    if (gridContainer) {
        const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const cards = entry.target.querySelectorAll('.skill-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => card.classList.add('animate'), index * 150);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        observer.observe(gridContainer);
    }
}); 
// =========================================================================
// END DOMContentLoaded BLOCK
// =========================================================================


// =========================================================================
// Stars Animation (Placed outside DOMContentLoaded for immediate start)
// =========================================================================
const shootingStarsContainer = document.getElementById('shooting-stars');

// Create static twinkling stars
function createStaticStars() {
    if (!shootingStarsContainer) return;
    const numberOfStars = 100; 
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        const size = 1 + Math.random() * 2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        const duration = 2 + Math.random() * 3;
        star.style.animationDuration = duration + 's';
        star.style.animationDelay = Math.random() * 3 + 's';
        shootingStarsContainer.appendChild(star);
    }
}

// Create shooting stars
function createShootingStar() {
    if (!shootingStarsContainer) return;
    const star = document.createElement('div');
    star.className = 'shooting-star';
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight / 3);
    star.style.left = startX + 'px';
    star.style.top = startY + 'px';
    const duration = 1 + Math.random() * 2;
    star.style.animationDuration = duration + 's';
    
    shootingStarsContainer.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}

function startShootingStars() {
    createShootingStar();
    const nextInterval = 800 + Math.random() * 2200;
    setTimeout(startShootingStars, nextInterval);
}

// Initialize stars and shooting stars
createStaticStars();
startShootingStars();


// =========================================================================
// Easing and Waypoint Functions (Not directly used by current animations, 
// but kept as helper functions in case future animations require them)
// =========================================================================

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function generateWaypoints(numPoints = 8) {
    const waypoints = [{ left: -10, top: Math.random() * 60 + 15 }];
    for (let i = 1; i < numPoints; i++) {
        const progress = (i / (numPoints - 1)) * 110;
        const jitter = (Math.random() - 0.5) * 50;
        waypoints.push({
            left: progress,
            top: Math.random() * 60 + 15 + jitter
        });
    }
    waypoints.push({ left: 110, top: Math.random() * 60 + 15 });
    return waypoints;
}