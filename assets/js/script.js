// ================================
// NAVIGATION & HAMBURGER MENU
// ================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ================================
// NAVBAR BACKGROUND ON SCROLL
// ================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
    }
});

// ================================
// SMOOTH SCROLL FOR NAV LINKS
// ================================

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

// ================================
// SCROLL ANIMATIONS
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill tags
document.querySelectorAll('.skill-tag').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.5s ease';
    observer.observe(element);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

// Observe timeline items
document.querySelectorAll('.timeline-content').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

// ================================
// ACTIVE NAV LINK ON SCROLL
// ================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#2563eb';
        } else {
            link.style.color = '#1e293b';
        }
    });
});

// ================================
// FORM HANDLING (IF NEEDED)
// ================================

// Contact form handler (if a form is added)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        
        // Here you can add your form submission logic
        console.log('Form submitted:', Object.fromEntries(formData));
        
        // Show success message
        alert('Thank you for your message! I\'ll get back to you soon.');
        this.reset();
    });
}

// ================================
// TYPING ANIMATION (OPTIONAL)
// ================================

const titles = [
    'Full Stack Developer',
    'Web Enthusiast',
    'Problem Solver'
];

let currentTitleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (!heroSubtitle) return;

    const currentTitle = titles[currentTitleIndex];
    
    if (!isDeleting) {
        // Typing forward
        if (currentCharIndex < currentTitle.length) {
            heroSubtitle.textContent = currentTitle.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            setTimeout(typeAnimation, 100);
        } else {
            // Wait before deleting
            isDeleting = true;
            setTimeout(typeAnimation, 2000);
        }
    } else {
        // Typing backward
        if (currentCharIndex > 0) {
            heroSubtitle.textContent = currentTitle.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            setTimeout(typeAnimation, 50);
        } else {
            // Move to next title
            isDeleting = false;
            currentTitleIndex = (currentTitleIndex + 1) % titles.length;
            setTimeout(typeAnimation, 500);
        }
    }
}

// Uncomment the line below to enable typing animation
// typeAnimation();

// ================================
// PARALLAX EFFECT (OPTIONAL)
// ================================

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero && window.scrollY < window.innerHeight) {
        hero.style.backgroundPosition = `center ${window.scrollY * 0.5}px`;
    }
});

// ================================
// SKILLS COUNTER ANIMATION
// ================================

const skills = document.querySelectorAll('.skill-tag');
let skillsAnimated = false;

const skillsSection = document.querySelector('#skills');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            skillsAnimated = true;
            animateSkills();
        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

function animateSkills() {
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach((tag, index) => {
        setTimeout(() => {
            tag.style.animation = 'slideIn 0.5s ease forwards';
        }, index * 50);
    });
}

// ================================
// COPY TO CLIPBOARD
// ================================

const email = 'rasamsanketh126@gmail.com';
const emailLinks = document.querySelectorAll('a[href^="mailto:"]');

emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Allow default mailto behavior
        // Or uncomment below to copy email to clipboard instead
        /*
        e.preventDefault();
        navigator.clipboard.writeText(email).then(() => {
            alert('Email copied to clipboard: ' + email);
        }).catch(err => {
            console.log('Could not copy email:', err);
        });
        */
    });
});

// ================================
// STATS COUNTER ANIMATION
// ================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ================================
// SCROLL TO TOP BUTTON
// ================================

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #2563eb, #1e40af);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    z-index: 999;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
    scrollTopBtn.style.boxShadow = '0 15px 35px rgba(37, 99, 235, 0.4)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
    scrollTopBtn.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
});

// ================================
// INITIALIZE ANIMATIONS ON LOAD
// ================================

window.addEventListener('load', () => {
    // Fade in all sections
    document.querySelectorAll('section').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.animation = `fadeIn 0.8s ease forwards`;
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

// Define fadeIn animation in JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ================================
// DARK MODE TOGGLE (OPTIONAL)
// ================================

const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
};

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ================================
// CONSOLE MESSAGE
// ================================

console.log('%cWelcome to Rasam Sanketh\'s Portfolio! 👋', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #64748b; font-size: 12px;');
console.log('%cLet\'s connect! 🚀', 'color: #f59e0b; font-size: 14px; font-weight: bold;');
