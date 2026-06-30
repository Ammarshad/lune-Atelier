/* ============================================
   LUNE ATELIER — INTERACTIONS
   ============================================ */

(function () {
  'use strict';

  /* === NAV: scroll shadow + mobile toggle === */
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');

  const overlay = document.createElement('div');
  overlay.className = 'nav__overlay';
  document.body.appendChild(overlay);

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('visible');
  }

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    overlay.classList.toggle('visible', isOpen);
  }

  navToggle.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* === SCROLL REVEAL === */
  const revealTargets = document.querySelectorAll(
    '.section-eyebrow, .section-title, .about__body, .about__pillars li, ' +
    '.service-card, .gallery__item, .testi-card, .faq__item, .contact__info, .contact__map'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));

  /* === FAQ ACCORDION === */
  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = document.getElementById(btn.getAttribute('aria-controls'));
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // close all
      document.querySelectorAll('.faq__question').forEach(other => {
        other.setAttribute('aria-expanded', 'false');
        const a = document.getElementById(other.getAttribute('aria-controls'));
        if (a) a.hidden = true;
      });

      // open clicked one (if it wasn't already open)
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });
  });

  /* === TESTIMONIALS CAROUSEL === */
  const track = document.querySelector('.testimonials__track');
  const prevBtn = document.querySelector('.testi-prev');
  const nextBtn = document.querySelector('.testi-next');

  if (track && prevBtn && nextBtn) {
    let index = 0;

    function cardStep() {
      const card = track.querySelector('.testi-card');
      if (!card) return 0;
      const style = getComputedStyle(track);
      const gap = parseFloat(style.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    }

    function maxIndex() {
      const cards = track.querySelectorAll('.testi-card').length;
      const visible = Math.max(1, Math.floor(track.parentElement.clientWidth / cardStep()));
      return Math.max(0, cards - visible);
    }

    function update() {
      track.style.transform = `translateX(-${index * cardStep()}px)`;
    }

    nextBtn.addEventListener('click', () => {
      index = Math.min(index + 1, maxIndex());
      update();
    });

    prevBtn.addEventListener('click', () => {
      index = Math.max(index - 1, 0);
      update();
    });

    window.addEventListener('resize', () => {
      index = Math.min(index, maxIndex());
      update();
    });
  }

  /* === SMOOTH ANCHOR FOCUS (a11y: move focus on jump) === */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => target.setAttribute('tabindex', '-1'), 400);
        setTimeout(() => target.focus({ preventScroll: true }), 450);
      }
    });
  });

})();
