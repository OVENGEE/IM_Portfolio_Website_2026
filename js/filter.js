// filter.js: project category filtering
// Loaded on: projects.html ONLY


document.addEventListener('DOMContentLoaded', () => {

  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const grid = document.getElementById('project-grid');

  if (!filterBtns.length || !projectCards.length) return;

  // FILTER FUNCTION
  // Called whenever a filter button is clicked.
  // activeFilter: string to "all", "web", "testing", "game"

  function applyFilter(activeFilter) {
    let visibleCount = 0;

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const matches  = activeFilter === 'all' || category === activeFilter;

      if (matches) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // EMPTY STATE 
    // If no cards match, show a message inside the grid
    // Touches: #project-grid, appends/removes a <p> element
    let emptyMsg = grid.querySelector('.grid-empty');
    if (visibleCount === 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement('p');
        emptyMsg.className = 'grid-empty';
        emptyMsg.textContent = 'No projects in this category yet.';
        grid.appendChild(emptyMsg);
      }
    } else {
      emptyMsg?.remove();
    }
  }

  // BUTTON CLICK LISTENERS 
  // Touches: .filter-btn, toggles .filter-btn--active
  // Then calls applyFilter() with the button's data-filter value

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {

      // Remove active state from all buttons
      filterBtns.forEach(b => b.classList.remove('filter-btn--active'));

      // Set active on clicked button
      btn.classList.add('filter-btn--active');

      // Apply the filter
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  // Run on page load to make sure "All" is the default state
  applyFilter('all');

});