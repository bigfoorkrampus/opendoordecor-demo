# Open Door Decor — Website

Static site for Cloudflare Pages (or any static host). No build step required —
just upload the folder as-is.

## What's in here

```
open-door-decor/
├── index.html          Homepage
├── products.html        All 9 product series, with detail modals
├── gallery.html          Masonry gallery, filters + lightbox
├── about.html            Company story, timeline, standards
├── contact.html          Contact form, hours, map
├── css/style.css         Shared design system (tokens, components)
├── js/
│   ├── main.js            Navbar, mobile menu, Lenis, GSAP reveals, WhatsApp helpers
│   ├── products-data.js    The 9-product catalogue (edit here to change specs/copy)
│   ├── products.js         Product modal + filter logic (products.html only)
│   ├── gallery.js          Gallery data, filter + lightbox logic (gallery.html only)
│   └── contact.js          Form validation + simulated submission (contact.html only)
└── images/
    ├── logo/               logo.png (colour) + logo-white.png (for dark backgrounds)
    ├── gallery/             The 3 real interior photos currently in use
    └── {product-slug}/     Empty folders, one per product series — ready for real
                             product photography later (see "Adding real photos" below)
```

All 5 pages share `css/style.css` and `js/main.js`, so fixing something once
(e.g. the navbar) fixes it everywhere.

## Editing content

- **Product copy/specs**: edit `js/products-data.js`. Each product has a
  `description`, `features` list, `specs` table and `applications`. The same
  file powers the modal on `products.html`.
- **Gallery items**: edit `js/gallery.js` → `ODD.GALLERY` array.
- **Text on any page**: edit the HTML directly — it's plain markup, no templating.
- **Colours/fonts**: CSS variables live at the top of `css/style.css`, and are
  also registered as Tailwind classes (`bg-ink`, `text-brass`, etc.) in the
  `tailwind.config` script block in each page's `<head>`.
- **Phone/WhatsApp number**: currently `+91 70114 39818` — search-and-replace
  `917011439818` across the project to change it in one pass.

## Adding real photography later

Only 3 real interior photos were provided, so 6 of the 9 product cards and
several gallery tiles currently use CSS-rendered "swatch" textures (colour +
grain matched to each material) instead of photos — this was a deliberate
choice over using generic stock photography. Empty folders under `images/`
are already named per product slug (`images/wpc-23/`, `images/fluted-black/`,
etc.) — drop real photos in there, then update the matching `image:` field in
`js/products-data.js` and the `<img>` tag in `products.html`/`gallery.js` to
point at the new file.

## Map

`contact.html` embeds a generic Google Maps view of New Delhi (no API key
needed). Once you have a confirmed studio address, replace the `src` on the
`<iframe>` with a normal Google Maps share link (Maps → Share → Embed a map).

## Deploying to Cloudflare Pages

1. Upload this folder (or a zip of it) as a new Cloudflare Pages project —
   no build command, no output directory needed (root of this folder is the
   output).
2. Done — Cloudflare serves it over HTTPS on its CDN immediately.

## Notes on placeholder content

- Testimonials on the homepage (Rahul Mehra, Priya Malhotra, Arjun Kapoor) are
  placeholder quotes — swap in real client testimonials when available.
- The studio address in the footer/contact page is intentionally generic
  ("New Delhi, India") since an exact street address wasn't provided — add
  the real one before launch.
- Social links in the footer (Instagram/LinkedIn/YouTube) point to `#` —
  add real profile URLs when ready.

---

**Open Door Decor** — Creation of quality value.
