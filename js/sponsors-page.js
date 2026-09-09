/**
 * TEDxIET Lucknow — Sponsors & Partners Page Interactivity
 * Handles category filtering, smooth transitions, and dynamic counters.
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tierSections = document.querySelectorAll('.tier-section');

  if (!filterBtns.length || !tierSections.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      tierSections.forEach(section => {
        const category = section.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          section.classList.remove('is-hidden');
          section.style.opacity = '0';
          section.style.transform = 'translateY(15px)';
          
          setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
          }, 50);
        } else {
          section.classList.add('is-hidden');
        }
      });
    });
  });
});
