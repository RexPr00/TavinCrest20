document.documentElement.classList.add('js');
const langDropdowns = document.querySelectorAll('.lang-dropdown');

langDropdowns.forEach((dropdown) => {
  const button = dropdown.querySelector('.lang-toggle');
  button?.addEventListener('click', () => {
    const isOpen = dropdown.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

document.addEventListener('click', (event) => {
  langDropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove('open');
      dropdown.querySelector('.lang-toggle')?.setAttribute('aria-expanded', 'false');
    }
  });
});

const drawer = document.getElementById('mobile-drawer');
const openButton = document.querySelector('.burger');
const closeButton = document.querySelector('.drawer-close');
const privacyModal = document.getElementById('privacy-modal');
const privacyOpen = document.querySelector('[data-modal-open="privacy-modal"]');
const modalCloseButtons = document.querySelectorAll('[data-modal-close]');

let previousFocus = null;
let activeTrap = null;
const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

function getFocusable(container) {
  return [...container.querySelectorAll(focusableSelector)].filter((el) => el.offsetParent !== null || el === document.activeElement);
}

function trapFocus(event) {
  if (!activeTrap || event.key !== 'Tab') return;
  const focusables = getFocusable(activeTrap);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openDrawer() {
  previousFocus = document.activeElement;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  openButton?.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
  activeTrap = drawer;
  drawer.querySelector('.drawer-close')?.focus();
}

function closeDrawer() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  openButton?.setAttribute('aria-expanded', 'false');
  if (!privacyModal.classList.contains('open')) document.body.classList.remove('no-scroll');
  activeTrap = privacyModal.classList.contains('open') ? privacyModal : null;
  if (previousFocus) previousFocus.focus();
}

function openModal() {
  previousFocus = document.activeElement;
  privacyModal.classList.add('open');
  privacyModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  activeTrap = privacyModal;
  privacyModal.querySelector('.modal-close-x')?.focus();
}

function closeModal() {
  privacyModal.classList.remove('open');
  privacyModal.setAttribute('aria-hidden', 'true');
  if (!drawer.classList.contains('open')) document.body.classList.remove('no-scroll');
  activeTrap = drawer.classList.contains('open') ? drawer : null;
  if (previousFocus) previousFocus.focus();
}

openButton?.addEventListener('click', openDrawer);
closeButton?.addEventListener('click', closeDrawer);
privacyOpen?.addEventListener('click', (event) => {
  event.preventDefault();
  openModal();
});

modalCloseButtons.forEach((button) => button.addEventListener('click', closeModal));

drawer?.addEventListener('click', (event) => {
  if (event.target === drawer) closeDrawer();
});

privacyModal?.addEventListener('click', (event) => {
  if (event.target === privacyModal) closeModal();
});

document.addEventListener('keydown', (event) => {
  trapFocus(event);
  if (event.key === 'Escape') {
    if (privacyModal.classList.contains('open')) closeModal();
    else if (drawer.classList.contains('open')) closeDrawer();
  }
});

drawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.getAttribute('href')?.startsWith('#')) closeDrawer();
  });
});

const faqItems = document.querySelectorAll('.faq-list details');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.removeAttribute('open');
    });
  });
});


const revealItems = document.querySelectorAll('.card, .node, .metric-card, .section-visual');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
}
