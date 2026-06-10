// main.js: runs on every page

// 1. ACCORDION 
// Targets: about.html
// Elements: .accordion__trigger buttons, .accordion__panel divs

function initAccordion() {
  const triggers = document.querySelectorAll('.accordion__trigger');
  if (!triggers.length) return; // not on this page, skip

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const panel   = trigger.nextElementSibling; // .accordion__panel
      const isOpen  = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other panels first
      triggers.forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        t.nextElementSibling.hidden = true;
      });

      // Toggle clicked panel
      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });
}


// 2. SCROLL-REVEAL 
// Targets: all pages
// Elements: any element with class="reveal"
// What it does: adds class "reveal--visible" when the element
//               enters the viewport. CSS in animations.css
//               handles the actual fade/slide transition.
// CSS needed in animations.css:
//   .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.5s ease, transform 0.5s ease; }
//   .reveal--visible { opacity: 1; transform: translateY(0); }

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target); // animate once only
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}


// 3. SMOOTH SCROLL 
// Targets: all pages
// Elements: any <a href="#some-id"> anchor link
// What it does: intercepts anchor clicks and scrolls smoothly
//               to the target instead of jumping.
// Used on: index.html (CTA buttons scroll to #featured, #skills)

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}


// INIT 
document.addEventListener('DOMContentLoaded', () => {
  initAccordion();
  initScrollReveal();
  initSmoothScroll();
});