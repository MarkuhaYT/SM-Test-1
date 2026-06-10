/*
  SEREGA MADNESS WEBSITE SCRIPTS
  This file controls animation, mobile menu, countdown, modal, and secrets.
  Most text/content edits should happen in index.html.
*/

// =========================
// QUICK CONFIG
// =========================
const CONFIG = {
  // Put a real date here when you announce it, for example: "2026-06-21T18:00:00+03:00".
  // Keep it null while the release date is unknown.
  releaseDate: null,

  // Number of tiny background stars. Increase if you want more sparkle.
  starCount: 90,

  // Secret overlay display time in milliseconds.
  secretTime: 1500,
};

// =========================
// BACKGROUND PIXEL STARS
// =========================
function createPixelStars() {
  const sky = document.querySelector('.pixel-sky');
  if (!sky) return;

  for (let i = 0; i < CONFIG.starCount; i += 1) {
    const star = document.createElement('span');
    star.className = 'pixel-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--speed', `${2 + Math.random() * 5}s`);
    star.style.setProperty('--opacity', `${0.25 + Math.random() * 0.75}`);

    // A few stars are bigger, like retro sparkle pixels.
    if (Math.random() > 0.86) {
      star.style.width = '5px';
      star.style.height = '5px';
    }
    sky.appendChild(star);
  }
}

// =========================
// MOBILE NAVIGATION
// =========================
function setupMobileNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelectorAll('.site-nav a');
  if (!header || !toggle) return;

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================
// REVEAL ANIMATIONS
// =========================
function setupRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');

  // Modern browser observer. Adds class when element enters screen.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  elements.forEach((element) => observer.observe(element));

  // Optional GSAP intro animation. The CDN is loaded in index.html.
  if (window.gsap) {
    window.gsap.from('.game-logo', {
      duration: 1.2,
      y: -16,
      scale: 0.96,
      opacity: 0,
      ease: 'power2.out',
    });
  }
}

// =========================
// COUNTDOWN / COMING SOON
// =========================
function setupCountdown() {
  const releaseText = document.querySelector('#releaseText');
  const days = document.querySelector('#days');
  const hours = document.querySelector('#hours');
  const mins = document.querySelector('#mins');
  const secs = document.querySelector('#secs');

  if (!releaseText || !days || !hours || !mins || !secs) return;

  // If no release date is set, keep a mysterious coming-soon counter.
  if (!CONFIG.releaseDate) {
    releaseText.textContent = 'Coming soon';
    days.textContent = '??';
    hours.textContent = '??';
    mins.textContent = '??';
    secs.textContent = '??';
    return;
  }

  const target = new Date(CONFIG.releaseDate).getTime();

  const update = () => {
    const now = Date.now();
    const distance = Math.max(0, target - now);

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const m = Math.floor((distance / (1000 * 60)) % 60);
    const s = Math.floor((distance / 1000) % 60);

    days.textContent = String(d).padStart(2, '0');
    hours.textContent = String(h).padStart(2, '0');
    mins.textContent = String(m).padStart(2, '0');
    secs.textContent = String(s).padStart(2, '0');

    if (distance <= 0) releaseText.textContent = 'Available now';
  };

  update();
  window.setInterval(update, 1000);
}

// =========================
// TRAILER MODAL PLACEHOLDER
// =========================
function setupVideoModal() {
  const modal = document.querySelector('#videoModal');
  const openers = document.querySelectorAll('[data-open-video]');
  const closer = document.querySelector('[data-close-modal]');
  if (!modal) return;

  openers.forEach((button) => {
    button.addEventListener('click', () => {
      // Later you can read button.dataset.openVideo and inject a real video element.
      modal.showModal();
    });
  });

  closer?.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
}

// =========================
// MINI LIGHTBOX FOR SCREENSHOTS
// =========================
function setupLightbox() {
  const links = document.querySelectorAll('[data-lightbox]');
  if (!links.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'modal lightbox-modal';
  dialog.innerHTML = `
    <button class="modal-close glow-text" type="button" aria-label="Close screenshot">×</button>
    <img alt="Expanded screenshot" style="width:100%;border:2px solid rgba(255,255,255,.75);background:#000;" />
  `;
  document.body.appendChild(dialog);

  const image = dialog.querySelector('img');
  const close = dialog.querySelector('button');

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      image.src = link.href;
      dialog.showModal();
    });
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

// =========================
// SECRETS / EASTER EGGS
// =========================
function showSecret(message = 'SEREGA IS WATCHING') {
  const overlay = document.querySelector('.secret-overlay');
  const text = overlay?.querySelector('span');
  if (!overlay || !text) return;

  text.textContent = message;
  overlay.classList.add('active');
  window.setTimeout(() => overlay.classList.remove('active'), CONFIG.secretTime);
}

function setupSecrets() {
  const hamsterButton = document.querySelector('[data-secret-hamster]');
  const footerSecret = document.querySelector('[data-secret-switch]');
  let petCount = 0;

  hamsterButton?.addEventListener('click', () => {
    petCount += 1;
    showSecret(petCount >= 3 ? 'HE HEARD YOU.' : 'DO NOT PET.');
  });

  footerSecret?.addEventListener('click', () => showSecret('PIXEL WORLD UNLOCKED'));

  // Konami code: ↑ ↑ ↓ ↓ ← → ← → B A
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  const pressed = [];
  window.addEventListener('keydown', (event) => {
    pressed.push(event.key);
    pressed.splice(-konami.length - 1, pressed.length - konami.length);
    if (konami.every((key, index) => key === pressed[index])) {
      showSecret('SECRET ROUTE?');
    }
  });
}

// =========================
// BOOT EVERYTHING
// =========================
document.addEventListener('DOMContentLoaded', () => {
  createPixelStars();
  setupMobileNav();
  setupRevealAnimations();
  setupCountdown();
  setupVideoModal();
  setupLightbox();
  setupSecrets();
});
