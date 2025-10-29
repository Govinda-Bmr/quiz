// Get elements
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const pagesBtn = document.getElementById('pagesBtn');
  const pagesDropdown = document.getElementById('pagesDropdown');
  const teamBtn = document.getElementById('teamBtn');
  const teamDropdown = document.getElementById('teamDropdown');

  // Toggle mobile menu
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('show');
  });

  // Toggle Pages dropdown
  pagesBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); // prevent closing immediately
    pagesDropdown.classList.toggle('show');
    teamDropdown.classList.remove('show');
  });

  // Toggle Team dropdown
  teamBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    teamDropdown.classList.toggle('show');
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('nav')) {
      pagesDropdown.classList.remove('show');
      
      teamDropdown.classList.remove('show');
      menu.classList.remove('show');
    }
  });
});
