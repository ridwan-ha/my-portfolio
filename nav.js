// Mobile menu: the ☰ button shows and hides the nav links on small screens.
// On wide screens the button is hidden by CSS and the links are always visible.

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}
