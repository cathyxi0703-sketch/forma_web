import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for buttery smooth scrolling (Luma-like)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Setup Animations
const initAnimations = () => {
  

  // Reveal elements dynamically as they enter the viewport
  const revealElements = document.querySelectorAll('.reveal-up');
  
  revealElements.forEach((el) => {
    // Initial state
    gsap.set(el, { opacity: 0, y: 40 });
    
    // Animation on scroll
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%', // Trigger when top of element hits 85% of screen
        toggleActions: 'play none none reverse'
      }
    });
  });

};

// Run when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  initAnimations();
});
