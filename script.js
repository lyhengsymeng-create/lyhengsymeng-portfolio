/* =========================================================================
   script.js — vanilla JS, no dependencies.
   Sections:
   1. Nav logo letter reveal
   2. Mobile menu (hamburger)
   3. Theme (dark/light) toggle
   4. Hero role typing/rotating animation
   5. Scroll-triggered reveal animations (IntersectionObserver)
   6. Contact form validation
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     1. NAV LOGO — split "sokha.dev()" into per-character spans so the CSS
        drop-in + glow-sweep animation (see styles.css .logo-text) can
        stagger each letter individually.
     --------------------------------------------------------------------- */
  const logoText = document.getElementById('logoText');
  if (logoText) {
    const raw = logoText.dataset.text || logoText.textContent;
    logoText.textContent = '';
    [...raw].forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = `${i * 45}ms`; // staggered drop-in
      logoText.appendChild(span);
    });
    // Kick off the gradient glow sweep once the drop-in has played
    setTimeout(() => logoText.classList.add('glow'), raw.length * 45 + 500);
  }

  /* ---------------------------------------------------------------------
     2. MOBILE MENU
     --------------------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    mobileOverlay.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  hamburger?.addEventListener('click', toggleMobileMenu);
  mobileOverlay?.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  // Close on Escape for keyboard users
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ---------------------------------------------------------------------
     3. THEME TOGGLE (dark default, light optional)
        Uses an in-memory preference plus the OS setting on first load.
        (No localStorage — keeps this file friendly to sandboxed previews;
        feel free to add localStorage.setItem('theme', ...) once this is
        hosted on your own domain if you'd like it to persist.)
     --------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  if (prefersLight) {
    root.setAttribute('data-theme', 'light');
    themeToggle?.setAttribute('aria-pressed', 'false');
  }

  themeToggle?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') !== 'light';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.setAttribute('aria-pressed', String(!isDark));
  });

  /* ---------------------------------------------------------------------
     4. HERO ROLE TYPING / ROTATING ANIMATION
        Cycles through role titles with a type-then-delete effect.
     --------------------------------------------------------------------- */
  const roleTextEl = document.getElementById('roleText');
  const roles = [
    'Java Backend Developer',
    'Spring Boot Engineer',
    'REST API Developer'
  ];

  if (roleTextEl) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const TYPE_SPEED = 65;
    const DELETE_SPEED = 35;
    const HOLD_TIME = 1400; // pause once fully typed

    function tick() {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        roleTextEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          return setTimeout(tick, HOLD_TIME);
        }
        return setTimeout(tick, TYPE_SPEED);
      }

      charIndex--;
      roleTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        return setTimeout(tick, 300);
      }
      return setTimeout(tick, DELETE_SPEED);
    }

    // Start the typing loop after the hero's own fade-in animation begins
    setTimeout(tick, 550);
  }

  /* ---------------------------------------------------------------------
     5. SCROLL-TRIGGERED REVEALS
        Adds .visible to any .reveal element once it enters the viewport.
        Project cards / skill groups use CSS transition-delay (inline
        style) or nth-child delays for the staggered cascade effect.
     --------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: no IntersectionObserver support — just show everything
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------------------------------------------------------------------
     6. CONTACT FORM — front-end only validation, no backend.
     --------------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  function setError(id, message) {
    const errorEl = document.getElementById(`err-${id}`);
    const row = document.getElementById(id)?.closest('.form-row');
    if (errorEl) errorEl.textContent = message || '';
    if (row) row.classList.toggle('invalid', Boolean(message));
  }

  function validateField(field) {
    if (field.validity.valueMissing) {
      return field.tagName === 'TEXTAREA' ? 'Please add a short message.' : 'This field is required.';
    }
    if (field.validity.typeMismatch && field.type === 'email') {
      return 'Please enter a valid email address.';
    }
    if (field.validity.tooShort) {
      return `Please enter at least ${field.minLength} characters.`;
    }
    return '';
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault(); // no backend — handle entirely client-side

    const fields = [form.ctName, form.ctEmail ?? document.getElementById('ctEmail'), document.getElementById('ctMessage')];
    // Re-query explicitly by id to avoid name/id mismatches
    const nameField = document.getElementById('ctName');
    const emailField = document.getElementById('ctEmail');
    const messageField = document.getElementById('ctMessage');

    let hasError = false;
    [nameField, emailField, messageField].forEach(field => {
      const msg = validateField(field);
      setError(field.id, msg);
      if (msg) hasError = true;
    });

    if (hasError) {
      successMsg.textContent = '';
      return;
    }

    // Simulate a successful send
    successMsg.textContent = `Thanks, ${nameField.value.split(' ')[0]}! Your message has been noted — I'll get back to you soon.`;
    form.reset();
  });

  /* ---------------------------------------------------------------------
     Footer year
     --------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
