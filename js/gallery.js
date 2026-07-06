/* ============================================================
   OPEN DOOR DECOR — gallery.js
   Gallery data, category filter, and lightbox with prev/next nav.
   ============================================================ */

window.ODD = window.ODD || {};

ODD.GALLERY = [
  {
    id: 'g1',
    type: 'image',
    src: 'images/gallery/gallery-1.jpg',
    alt: 'Modern living room finished with white PVC fluted wall panels',
    title: 'Living Room Feature Wall',
    caption: 'PVC Panel — Lite Series, Ivory White finish. New Delhi residence.',
    category: 'PVC',
    productSlug: 'pvc-lite',
    height: 'tall',
  },
  {
    id: 'g2',
    type: 'image',
    src: 'images/gallery/gallery-2.jpg',
    alt: 'Bedroom feature wall finished with warm wood-tone WPC louvers',
    title: 'Bedroom Louver Wall',
    caption: 'WPC Louvers — 23mm Profile, Natural Oak finish.',
    category: 'WPC',
    productSlug: 'wpc-23',
    height: 'med',
  },
  {
    id: 'g3',
    type: 'image',
    src: 'images/gallery/gallery-3.jpg',
    alt: 'Elegant dining room with bespoke decorative wall panelling and fluted pilaster detail',
    title: 'Dining Room Panelling',
    caption: 'Bespoke decorative panelling with fluted pilaster detail. Custom project.',
    category: 'Fluted',
    productSlug: null,
    height: 'tall',
  },
  {
    id: 'g4',
    type: 'swatch',
    swatchClass: 'swatch-pvc-plus',
    title: 'Corridor Cladding',
    caption: 'PVC Panel — Plus Series finish swatch.',
    category: 'PVC',
    productSlug: 'pvc-plus',
    height: 'short',
  },
  {
    id: 'g5',
    type: 'swatch',
    swatchClass: 'swatch-fluted-golden',
    title: 'Reception Wall Finish',
    caption: 'Fluted Panels — Golden Line finish swatch.',
    category: 'Fluted',
    productSlug: 'fluted-golden',
    height: 'med',
  },
  {
    id: 'g6',
    type: 'swatch',
    swatchClass: 'swatch-super-heavy',
    title: 'Commercial Lobby Finish',
    caption: 'PVC Panel — Super Heavy Series finish swatch.',
    category: 'PVC',
    productSlug: 'super-heavy',
    height: 'short',
  },
  {
    id: 'g7',
    type: 'swatch',
    swatchClass: 'swatch-fluted-black',
    title: 'Media Wall Finish',
    caption: 'Fluted Panels — Black Line finish swatch.',
    category: 'Fluted',
    productSlug: 'fluted-black',
    height: 'tall',
  },
  {
    id: 'g8',
    type: 'swatch',
    swatchClass: 'swatch-half-round',
    title: 'Ceiling Feature Finish',
    caption: 'WPC Half-Round Louvers finish swatch.',
    category: 'WPC',
    productSlug: 'half-round',
    height: 'med',
  },
  {
    id: 'g9',
    type: 'swatch',
    swatchClass: 'swatch-solid',
    title: 'Kitchen Backsplash Finish',
    caption: 'PVC Solid Panels finish swatch.',
    category: 'PVC',
    productSlug: 'solid',
    height: 'short',
  },
  {
    id: 'g10',
    type: 'swatch',
    swatchClass: 'swatch-wpc-17',
    title: 'Wardrobe Shutter Finish',
    caption: 'WPC Louvers — 17mm Profile finish swatch.',
    category: 'WPC',
    productSlug: 'wpc-17',
    height: 'med',
  },
];

(function () {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const heightClass = { tall: 'h-[420px] md:h-[480px]', med: 'h-[320px] md:h-[360px]', short: 'h-[220px] md:h-[260px]' };

  function tileMedia(item) {
    if (item.type === 'image') {
      return `<img src="${item.src}" alt="${item.alt}" class="w-full h-full object-cover" loading="lazy">`;
    }
    return `<div class="swatch ${item.swatchClass} w-full h-full"></div>`;
  }

  function render(filter) {
    const items = ODD.GALLERY.filter((i) => filter === 'all' || i.category === filter);
    grid.innerHTML = items
      .map((item, i) => {
        const isImage = item.type === 'image';
        const hClass = isImage ? '' : heightClass[item.height] || heightClass.med;
        return `
        <div class="masonry-item reveal ${hClass}" data-gallery-id="${item.id}" tabindex="0" role="button" aria-label="Open ${item.title}">
          ${tileMedia(item)}
          <div class="caption">
            <div class="text-[10px] font-mono tracking-widest text-brass-light mb-1">${item.category.toUpperCase()}</div>
            <div class="font-display text-lg">${item.title}</div>
          </div>
        </div>`;
      })
      .join('');

    grid.querySelectorAll('[data-gallery-id]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.dataset.galleryId));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(el.dataset.galleryId);
        }
      });
    });

    if (window.gsap) {
      gsap.fromTo(
        grid.querySelectorAll('.reveal'),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
      );
    } else {
      grid.querySelectorAll('.reveal').forEach((el) => (el.style.opacity = 1));
    }
  }

  let currentFilter = 'all';
  document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gallery-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-gallery-filter');
      render(currentFilter);
    });
  });

  /* ---------------- Lightbox ---------------- */
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lb-media');
  const lbTitle = document.getElementById('lb-title');
  const lbCaption = document.getElementById('lb-caption');
  const lbCategory = document.getElementById('lb-category');
  const lbCta = document.getElementById('lb-cta');
  let lbIndex = 0;
  let lbLastFocused = null;

  function visibleItems() {
    return ODD.GALLERY.filter((i) => currentFilter === 'all' || i.category === currentFilter);
  }

  function showLightboxItem(idx) {
    const items = visibleItems();
    if (!items.length) return;
    lbIndex = (idx + items.length) % items.length;
    const item = items[lbIndex];
    lbMedia.innerHTML =
      item.type === 'image'
        ? `<img src="${item.src}" alt="${item.alt}" class="w-full h-full object-contain">`
        : `<div class="swatch ${item.swatchClass} w-full h-full"></div>`;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
    lbCategory.textContent = item.category;
    if (item.productSlug) {
      lbCta.href = `products.html#${item.productSlug}`;
      lbCta.classList.remove('hidden');
    } else {
      lbCta.classList.add('hidden');
    }
  }

  window.openLightbox = function (id) {
    const items = visibleItems();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return;
    lbLastFocused = document.activeElement;
    showLightboxItem(idx);
    lightbox.classList.add('open');
    document.body.classList.add('menu-open');
  };

  window.closeLightbox = function () {
    lightbox.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (lbLastFocused) lbLastFocused.focus();
  };

  document.getElementById('lb-prev').addEventListener('click', () => showLightboxItem(lbIndex - 1));
  document.getElementById('lb-next').addEventListener('click', () => showLightboxItem(lbIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxItem(lbIndex - 1);
    if (e.key === 'ArrowRight') showLightboxItem(lbIndex + 1);
  });

  render('all');
})();
