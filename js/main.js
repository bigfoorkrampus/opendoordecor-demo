/* ============================================================
   OPEN DOOR DECOR — main.js
   Shared behaviour for every page: navbar, mobile menu, smooth
   scroll, scroll reveals, WhatsApp helpers, small utilities.
   ============================================================ */

window.ODD = window.ODD || {};

ODD.WHATSAPP_NUMBER = '917011439818';

/**
 * Build a wa.me link with a pre-filled, encoded message.
 * @param {string} message
 */
ODD.waLink = function (message) {
  return `https://wa.me/${ODD.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

ODD.waLinkForProduct = function (productName) {
  return ODD.waLink(
    `Hi Open Door Decor, I'm interested in the ${productName}. Could you share more details, available finishes and a quote?`
  );
};

/* ---------------- Toast ---------------- */
ODD.toast = function (message) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className =
      'glass-dark text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-2xl';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(ODD._toastTimer);
  ODD._toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
};

/* ---------------- Navbar (scroll state + active link) ---------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const setState = () => {
    if (window.scrollY > 48) navbar.classList.add('nav-solid');
    else navbar.classList.remove('nav-solid');
  };
  setState();
  window.addEventListener('scroll', setState, { passive: true });

  // Highlight the current page in nav
  const page = (location.pathname.split('/').pop() || 'index.html') || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-link').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ---------------- Mobile menu ---------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('open');
    btn.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  const openMenu = () => {
    menu.classList.add('open');
    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };

  btn.addEventListener('click', () => {
    if (menu.classList.contains('open')) closeMenu();
    else openMenu();
  });

  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
}

/* ---------------- Lenis smooth scroll ---------------- */
function initLenis() {
  if (typeof Lenis === 'undefined') return null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return null;

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -84, duration: 1.3 });
      }
    });
  });

  return lenis;
}

/* ---------------- Scroll progress bar ---------------- */
function initScrollProgress() {
  let bar = document.getElementById('scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.appendChild(bar);
  }
  const update = () => {
    const h = document.documentElement;
    const scrollable = h.scrollHeight - h.clientHeight;
    const pct = scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0;
    bar.style.width = pct + '%';
  };
  update();
  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/* ---------------- Back to top ---------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  const toggle = () => {
    if (window.scrollY > 900) btn.classList.add('show');
    else btn.classList.remove('show');
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => {
    if (ODD.lenis) ODD.lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------- GSAP scroll reveals ---------------- */
function initScrollReveals() {
  if (typeof gsap === 'undefined') {
    // graceful fallback: just show everything
    document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale').forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale').forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
    return;
  }

  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll('.reveal, .reveal-fade, .reveal-scale');
    gsap.to(items, {
      scrollTrigger: { trigger: group, start: 'top 85%' },
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      stagger: 0.09,
      ease: 'power3.out',
    });
  });

  // Any reveal not inside a group, animate individually
  document.querySelectorAll('.reveal:not([data-reveal-group] .reveal), .reveal-fade:not([data-reveal-group] .reveal-fade), .reveal-scale:not([data-reveal-group] .reveal-scale)').forEach((el) => {
    if (el.closest('[data-reveal-group]')) return;
    gsap.to(el, {
      scrollTrigger: { trigger: el, start: 'top 88%' },
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      ease: 'power3.out',
    });
  });

  // Number counters
  document.querySelectorAll('[data-count]').forEach((stat) => {
    const target = parseFloat(stat.getAttribute('data-count'));
    if (isNaN(target)) return;
    const decimals = (stat.getAttribute('data-count').split('.')[1] || '').length;
    ScrollTrigger.create({
      trigger: stat,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            stat.textContent = obj.val.toFixed(decimals);
          },
        });
      },
    });
  });
}

/* ---------------- Hero entrance (page load) ---------------- */
function initHeroEntrance() {
  if (typeof gsap === 'undefined') return;
  const hero = document.querySelectorAll('[data-hero-in]');
  if (!hero.length) return;
  gsap.fromTo(
    hero,
    { opacity: 0, y: 28 },
    { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
  );
}

/* ---------------- init ---------------- */
document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initBackToTop();
  ODD.lenis = initLenis();
  initHeroEntrance();
  initScrollReveals();

  // Set current year in footer(s)
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
