const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const closeButton = document.querySelector('.drawer-close');
const backdrop = document.querySelector('.menu-backdrop');

function setNavigationOpen(isOpen) {
  menuButton?.setAttribute('aria-expanded', String(isOpen));
  menuButton?.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  navigation?.classList.toggle('is-open', isOpen);
  if (backdrop) backdrop.hidden = !isOpen;
}

function closeNavigation(returnFocus = false) {
  setNavigationOpen(false);
  if (returnFocus) menuButton?.focus();
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setNavigationOpen(!isOpen);
});

closeButton?.addEventListener('click', () => closeNavigation(true));
backdrop?.addEventListener('click', () => closeNavigation(true));

navigation?.querySelectorAll('.drawer-links a').forEach((link) => {
  link.addEventListener('click', () => closeNavigation());
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeNavigation(true);
  }
});

window.matchMedia('(min-width: 1101px)').addEventListener('change', () => closeNavigation());
