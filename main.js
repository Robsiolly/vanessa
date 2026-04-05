import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    initLogoAnimation();
    initScrollAnimations();
    initHeroParallax();
});

function initLogoAnimation() {
    const logoContainer = document.getElementById('logo-container');
    const headerLogoTarget = document.getElementById('header-logo-target');
    const heroSection = document.getElementById('hero');

    // Get initial and target positions
    const heroRect = heroSection.getBoundingClientRect();
    const targetRect = headerLogoTarget.getBoundingClientRect();

    // Set initial position: Center of Hero
    gsap.set(logoContainer, {
        top: '40%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        width: 350,
        opacity: 1
    });

    // Logo Move to Header Animation
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top+=100',
            scrub: 1.5,
            toggleActions: 'play reverse play reverse',
            // markers: true,
        }
    });

    // Find the relative position from viewport top-left to header target
    // We use window.innerWidth/Height to help with absolute calculations if needed
    // or just animate top/left/width
    tl.to(logoContainer, {
        top: 40, // Match header container padding/align
        left: 'calc(0% + 40px)', // Match container padding
        xPercent: 0,
        yPercent: 0,
        width: 120, // Smaller scale
        ease: 'power2.inOut'
    });

    // Make header background appear when scrolling
    tl.to('#main-header', {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: '10px 0',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
        duration: 0.1
    }, 0);
}

function initScrollAnimations() {
    // Reveal Fade-up elements
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    fadeUpElements.forEach((el, index) => {
        gsap.fromTo(el, {
            opacity: 0,
            y: 40
        }, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            delay: el.classList.contains('delay-1') ? 0.2 : 
                   el.classList.contains('delay-2') ? 0.4 : 
                   el.classList.contains('delay-3') ? 0.6 : 0
        });
    });

    // Reveal Info Cards
    const cards = document.querySelectorAll('.stagger-card');
    
    gsap.fromTo(cards, {
        opacity: 0,
        y: 60,
        scale: 0.95
    }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '.cards-grid',
            start: 'top 80%'
        }
    });
}

function initHeroParallax() {
    // Parallax Background
    gsap.to('.hero-bg', {
        y: 150,
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Parallax Content
    gsap.to('.hero-content', {
        y: -100,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom 40%',
            scrub: true
        }
    });
}

// Hover effect for the WhatsApp button
const whatsapp = document.querySelector('.whatsapp-float');
if (whatsapp) {
    whatsapp.addEventListener('mouseenter', () => {
        gsap.to(whatsapp, {
            scale: 1.15,
            rotation: 10,
            duration: 0.3,
            ease: 'elastic.out(1, 0.5)'
        });
    });
    whatsapp.addEventListener('mouseleave', () => {
        gsap.to(whatsapp, {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
}
