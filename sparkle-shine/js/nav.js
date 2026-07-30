// nav.js — mobile navigation toggle
export function initNav() {
  const toggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (!toggle || !mobileNav) return;

  const closeNav = () => {
    toggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('data-open', 'false');
    document.body.style.overflow = '';
  };

  const openNav = () => {
    toggle.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('data-open', 'true');
    document.body.style.overflow = 'hidden';
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeNav() : openNav();
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.getAttribute('data-open') === 'true') {
      closeNav();
      toggle.focus();
    }
  });

  // Close mobile nav if resized to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && mobileNav.getAttribute('data-open') === 'true') {
      closeNav();
    }
  });
}
