const launcher = document.querySelector('.service-launcher');
const tapButton = document.querySelector('.tap-button');
const menuButton = document.querySelector('.menu-toggle');
const megaMenu = document.querySelector('.mega-menu');

function setLauncher(open) {
  launcher.classList.toggle('open', open);
  tapButton.setAttribute('aria-expanded', String(open));
  tapButton.setAttribute('aria-label', open ? 'Close kiln services' : 'Open kiln services');
}

function setMegaMenu(open) {
  megaMenu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close main menu' : 'Open main menu');
}

tapButton.addEventListener('click', () => {
  setLauncher(!launcher.classList.contains('open'));
  setMegaMenu(false);
});

menuButton.addEventListener('click', () => {
  setMegaMenu(!megaMenu.classList.contains('open'));
  setLauncher(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setLauncher(false);
    setMegaMenu(false);
  }
});

document.addEventListener('click', (event) => {
  if (!launcher.contains(event.target) && !menuButton.contains(event.target) && !megaMenu.contains(event.target)) {
    setLauncher(false);
    setMegaMenu(false);
  }
});
