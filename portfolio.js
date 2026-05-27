(function () {
  'use strict';

  // ── NAV SCROLL ──
  const nav = document.querySelector('nav');
  const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });

  // ── MOBILE MENU ──
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileClose = document.getElementById('mobileClose');

    if (!hamburger || !mobileMenu || !mobileOverlay || !mobileClose) return;

    function openMenu() {
      mobileMenu.classList.add('open');
      mobileOverlay.style.display = 'block';
      requestAnimationFrame(() => mobileOverlay.classList.add('open'));
      hamburger.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      mobileMenu.classList.remove('open');
      mobileOverlay.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!mobileMenu.classList.contains('open')) {
          mobileOverlay.style.display = 'none';
        }
      }, 320);
    }

    // Remove any previous listeners by cloning
    const newHamburger = hamburger.cloneNode(true);
    hamburger.parentNode.replaceChild(newHamburger, hamburger);
    const newClose = mobileClose.cloneNode(true);
    mobileClose.parentNode.replaceChild(newClose, mobileClose);

    newHamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      openMenu();
    });

    newClose.addEventListener('click', function (e) {
      e.stopPropagation();
      closeMenu();
    });

    // Also add touch event for mobile reliability
    newClose.addEventListener('touchend', function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    });

    mobileOverlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.querySelectorAll('.mobile-nav-links a[href^="#"]').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Run on DOMContentLoaded to ensure elements exist
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
  } else {
    initMobileMenu();
  }

  // ── ACTIVE NAV HIGHLIGHT ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

  const highlightNav = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  // ── FADE UP ──
  const faders = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window && faders.length) {
    const io = new IntersectionObserver(
      entries => entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    faders.forEach(el => io.observe(el));
  } else {
    faders.forEach(el => el.classList.add('visible'));
  }

  // ── TOOL MODALS ──
  document.querySelectorAll('.tool-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.tool-modal-overlay.open')
        .forEach(o => o.classList.remove('open'));
    }
  });

})();