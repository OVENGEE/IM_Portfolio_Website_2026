// nav.js: injects navigation and footer into every page

const navHTML = `
  <nav class="navbar">
    <a href="index.html" class="nav__logo">MR</a>
    <ul class="nav__links" id="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="projects.html">Projects</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <button class="nav__hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
`;

const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-inner">
        <p class="footer__name">Mpumelelo Radebe</p>
        <div class="footer__links">
          <a href="https://github.com/OVENGEE" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/mpumelelo-radebe-bb4371336/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BhZOuJBXZSjm689pvQp22BQ%3D%3D" target="_blank" rel="noopener">LinkedIn</a>
          <a href="contact.html">Contact</a>
        </div>
        <p class="footer__copy">&copy; 2025 Mpumelelo Radebe. All rights reserved.</p>
      </div>
    </div>
  </footer>
`;

// Inject nav and footer
document.getElementById('nav-container').innerHTML = navHTML;
document.getElementById('footer-container').innerHTML = footerHTML;

// Highlight active page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('nav__link--active');
  }
});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('nav__links--open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked (mobile UX)
navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('nav__links--open');
    hamburger.setAttribute('aria-expanded', false);
  }
});

// Close menu when clicking outside the nav (mobile UX)
document.addEventListener('click', (e) => {
  if (!e.target.closest('.navbar')) {
    navLinks.classList.remove('nav__links--open');
    hamburger.setAttribute('aria-expanded', false);
  }
});