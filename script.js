// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

// Disable custom cursor on touch devices
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        gsap.to(cursorFollower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.6,
            ease: 'power3.out'
        });
    });

    // Magnetic Elements
    const magneticElements = document.querySelectorAll('.magnetic, a, button, input, textarea');

    magneticElements.forEach((elem) => {
        if (elem.classList.contains('magnetic')) {
            elem.addEventListener('mousemove', (e) => {
                const rect = elem.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                gsap.to(elem, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
            
            elem.addEventListener('mouseleave', () => {
                gsap.to(elem, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
        }

        // Cursor hover effect for all interactive elements
        elem.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        elem.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
const heroTl = gsap.timeline();
heroTl.from('.hero-title', {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: 'power4.out',
    delay: 0.2
})
.from('.hero-subtitle', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
}, "-=0.5")
.from('.hero-desc', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
}, "-=0.4")
.from('.hero-buttons', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
}, "-=0.4");

// Floating Particles in Hero
const particlesContainer = document.getElementById('particles');
for(let i=0; i<30; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'var(--color-gold)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particlesContainer.appendChild(particle);

    gsap.to(particle, {
        y: `-${Math.random() * 100 + 50}`,
        x: `${Math.random() * 50 - 25}`,
        rotation: 360,
        duration: Math.random() * 10 + 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// Light Orbs in Hero
const orbsContainer = document.getElementById('light-orbs');
if (orbsContainer) {
    for(let i=0; i<5; i++) {
        const orb = document.createElement('div');
        orb.className = 'orb';
        orb.style.width = (Math.random() * 200 + 100) + 'px';
        orb.style.height = orb.style.width;
        orb.style.left = Math.random() * 100 + '%';
        orb.style.top = Math.random() * 100 + '%';
        orbsContainer.appendChild(orb);

        gsap.to(orb, {
            y: `${Math.random() * 200 - 100}`,
            x: `${Math.random() * 200 - 100}`,
            duration: Math.random() * 10 + 15,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }
}

// Mouse Reactive Ambient Glow
const ambientGlow = document.getElementById('ambient-glow');
if (ambientGlow) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 100;
        const y = (e.clientY / window.innerHeight - 0.5) * 100;
        
        gsap.to(ambientGlow, {
            x: x,
            y: y,
            duration: 1,
            ease: 'power2.out'
        });
        
        // Parallax for Mockup
        gsap.to('.mockup-container', {
            rotateY: -15 + x * 0.1,
            rotateX: 5 - y * 0.1,
            duration: 1,
            ease: 'power2.out'
        });
    });
}

// Stats Counter Animation
const counters = document.querySelectorAll('.counter');
ScrollTrigger.create({
    trigger: '.trust',
    start: 'top 80%',
    onEnter: () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            gsap.to(counter, {
                innerHTML: target,
                duration: 2,
                snap: { innerHTML: 1 },
                ease: 'power2.out'
            });
        });
    },
    once: true
});

// Fade up animations for general sections
const fadeUpElements = gsap.utils.toArray('.section-header, .service-card, .feature-item, .timeline-item, .founder-card, .contact-form-wrapper');
fadeUpElements.forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// Portfolio Horizontal Scroll
const portfolioWrapper = document.getElementById('portfolio-wrapper');
if (window.innerWidth > 768) {
    let scrollTween = gsap.to(portfolioWrapper, {
        x: () => -(portfolioWrapper.scrollWidth - window.innerWidth + window.innerWidth * 0.1),
        ease: "none",
        scrollTrigger: {
            trigger: ".portfolio",
            pin: true,
            scrub: 1,
            start: "center center",
            end: () => "+=" + portfolioWrapper.scrollWidth,
            invalidateOnRefresh: true
        }
    });
}

// Testimonials Auto-scroll
const testimonialTrack = document.querySelector('.testimonial-track');
const tCards = document.querySelectorAll('.testimonial-card');
if(tCards.length > 0) {
    const clone = testimonialTrack.innerHTML;
    testimonialTrack.innerHTML += clone; // clone for infinite effect
    
    gsap.to('.testimonial-track', {
        xPercent: -50,
        duration: 20,
        ease: 'none',
        repeat: -1
    });
}

// Contact Form Submission to LocalStorage
const submitContactBtn = document.getElementById('submitContactBtn');
if(submitContactBtn) {
    submitContactBtn.addEventListener('click', () => {
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const business = document.getElementById('contactBusiness').value;
        const phone = document.getElementById('contactPhone').value;
        const message = document.getElementById('contactMessage').value;

        if(!name || !email || !business || !message) {
            alert('Please fill out all required fields.');
            return;
        }

        const lead = {
            name,
            email,
            business,
            phone,
            message,
            date: 'Today',
            status: 'New Lead',
            type: 'General',
            id: Date.now()
        };

        let leads = JSON.parse(localStorage.getItem('agencyLeads')) || [];
        leads.unshift(lead);
        localStorage.setItem('agencyLeads', JSON.stringify(leads));

        submitContactBtn.innerText = 'Message Sent!';
        submitContactBtn.style.backgroundColor = 'var(--color-success)';
        submitContactBtn.style.color = 'white';

        document.getElementById('contactForm').reset();
        
        setTimeout(() => {
            submitContactBtn.innerText = 'Send Message';
            submitContactBtn.style.backgroundColor = 'var(--color-gold)';
            submitContactBtn.style.color = 'var(--color-black)';
        }, 3000);
    });
}
