// modal.js: project lightbox/modal
// Loaded on: index.html, projects.html

// 1. OPEN MODAL 
// Reads window.projectData[id] (defined in projects.html <script>)
// Writes into: #modal-content innerHTML
// Shows: #modal-overlay (removes aria-hidden, adds .is-open)

function openModal(id) {
  const data    = window.projectData?.[id];
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  if (!data || !overlay || !content) return;

  // Build modal inner HTML from project data
  content.innerHTML = `
    <div class="modal__header">
      <img
        src="${data.image}"
        alt="${data.title}"
        class="modal__image"
      />
    </div>
    <div class="modal__body">
      <h2 class="modal__title">${data.title}</h2>
      <p class="modal__description">${data.description}</p>

      <div class="modal__tech">
        <h3 class="modal__tech-heading">Technologies</h3>
        <ul class="modal__tech-list">
          ${data.tech.map(t => `<li class="tag">${t}</li>`).join('')}
        </ul>
      </div>

      <div class="modal__actions">
        ${data.live ? `<a href="${data.live}" target="_blank" rel="noopener" class="btn btn--primary">Live Site</a>` : ''}
        ${data.github ? `<a href="${data.github}" target="_blank" rel="noopener" class="btn btn--outline">GitHub</a>` : ''}
      </div>
    </div>
  `;

  overlay.removeAttribute('aria-hidden');
  overlay.classList.add('is-open');
  document.body.classList.add('modal-open'); // CSS uses this to lock body scroll
  document.getElementById('modal-close')?.focus(); // accessibility: move focus in
}


// 2. CLOSE MODAL 
// Hides: #modal-overlay
// Clears: #modal-content innerHTML (so stale content doesn't flash)
// Removes: body scroll lock

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('is-open');
  document.body.classList.remove('modal-open');

  // Small delay before clearing so the close animation plays first
  setTimeout(() => {
    const content = document.getElementById('modal-content');
    if (content) content.innerHTML = '';
  }, 300);
}


// 3. EVENT LISTENERS 

document.addEventListener('DOMContentLoaded', () => {

  // Open: click on any .project-card
  // Reads: data-modal-id attribute on the card
  // Used in: projects.html and index.html (featured cards)
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-modal-id');
      if (id) openModal(id);
    });

    // Also support keyboard navigation, Enter or Space opens modal
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = card.getAttribute('data-modal-id');
        if (id) openModal(id);
      }
    });
  });

  // Close: click the × button
  // Targets: #modal-close in projects.html and index.html
  document.getElementById('modal-close')?.addEventListener('click', closeModal);

  // Close: click the dark overlay background (outside the modal box)
  // Targets: #modal-overlay in projects.html and index.html
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });

  // Close: press Escape key anywhere on the page
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

});