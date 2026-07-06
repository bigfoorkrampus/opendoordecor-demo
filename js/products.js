/* ============================================================
   OPEN DOOR DECOR — products.js
   Product modal population + material filter for products.html
   ============================================================ */

(function () {
  const modal = document.getElementById('product-modal');
  const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
  let lastFocused = null;

  function slideMarkup(product, slide) {
    if (slide.type === 'image') {
      return `<img src="${slide.src}" alt="${product.imageAlt || product.name}" class="w-full h-full object-cover">`;
    }
    const zoom = slide.zoom || 1;
    return `<div class="swatch ${product.swatchClass} w-full h-full" style="background-size:${zoom * 100}% ${zoom * 100}%, cover;"></div>`;
  }

  function buildSlides(product) {
    const slides = [];
    if (product.image) slides.push({ type: 'image', src: product.image, label: 'Installed view' });
    slides.push({ type: 'swatch', zoom: 1, label: 'Finish' });
    slides.push({ type: 'swatch', zoom: 2.6, label: 'Close-up texture' });
    return slides;
  }

  function setMainSlide(product, slides, index) {
    const main = document.getElementById('pm-main-media');
    if (!main) return;
    main.innerHTML = slideMarkup(product, slides[index]);
    document.querySelectorAll('#pm-thumbs [data-idx]').forEach((t) => {
      t.classList.toggle('ring-2', Number(t.dataset.idx) === index);
      t.classList.toggle('ring-brass', Number(t.dataset.idx) === index);
    });
  }

  window.openProductModal = function (slug) {
    const product = ODD.getProduct(slug);
    if (!product || !modal) return;

    lastFocused = document.activeElement;

    document.getElementById('pm-badge').textContent = product.badge || product.material;
    document.getElementById('pm-name').textContent = product.name;
    document.getElementById('pm-tagline').textContent = product.tagline;
    document.getElementById('pm-description').textContent = product.description;

    const featuresEl = document.getElementById('pm-features');
    featuresEl.innerHTML = product.features
      .map(
        (f) =>
          `<li class="flex gap-3 items-start"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-brass shrink-0"></span><span>${f}</span></li>`
      )
      .join('');

    const specsEl = document.getElementById('pm-specs');
    specsEl.innerHTML = Object.entries(product.specs)
      .map(
        ([k, v]) =>
          `<tr class="spec-row"><td class="py-2.5 px-4 font-mono text-xs uppercase tracking-wide text-fog w-2/5">${k}</td><td class="py-2.5 px-4 font-medium">${v}</td></tr>`
      )
      .join('');

    const applicationsEl = document.getElementById('pm-applications');
    applicationsEl.innerHTML = product.applications
      .map(
        (a) =>
          `<span class="px-3 py-1.5 rounded-full bg-bone-dim border border-panel text-xs font-medium">${a}</span>`
      )
      .join('');

    const slides = buildSlides(product);
    const thumbs = document.getElementById('pm-thumbs');
    thumbs.innerHTML = slides
      .map(
        (s, i) =>
          `<button type="button" data-idx="${i}" aria-label="${s.label}" class="swatch ${product.swatchClass} w-14 h-14 rounded-xl overflow-hidden shrink-0 transition ring-offset-2" style="background-size:${(s.zoom || 1) * 100}% ${(s.zoom || 1) * 100}%">${s.type === 'image' ? `<img src="${s.src}" class="w-full h-full object-cover" alt="">` : ''}</button>`
      )
      .join('');
    thumbs.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => setMainSlide(product, slides, Number(btn.dataset.idx)));
    });
    setMainSlide(product, slides, 0);

    const waBtn = document.getElementById('pm-whatsapp');
    waBtn.href = ODD.waLinkForProduct(product.name);

    modal.classList.add('open');
    document.body.classList.add('menu-open');
    modalPanel.setAttribute('tabindex', '-1');
    modalPanel.focus();

    history.replaceState(null, '', `#${slug}`);
  };

  window.closeProductModal = function () {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('menu-open');
    history.replaceState(null, '', location.pathname);
    if (lastFocused) lastFocused.focus();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeProductModal();
  });

  // Deep link support: products.html#wpc-23 opens that product directly
  window.addEventListener('DOMContentLoaded', () => {
    const hash = location.hash.replace('#', '');
    if (hash && ODD.getProduct(hash)) openProductModal(hash);
  });

  // Material filter chips
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-product-card]').forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-material') === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  // Keyboard activation for product cards (Enter / Space)
  document.querySelectorAll('[data-product-card]').forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
})();
