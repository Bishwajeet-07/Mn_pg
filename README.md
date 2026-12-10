# M.N PG — Laggere, Bengaluru Website

A clean, SEO-friendly, static **HTML + CSS + JavaScript + JSON** website designed with a warm, eye-comfort ivory & golden hospitality palette for **M.N PG** in 3rd Phase, Laggere, Bengaluru.

## Folder Structure

```text
├── index.html                  # Semantic SEO-ready main page + JSON-LD schema
├── privacy-policy.html         # Privacy policy page
├── robots.txt                  # Search engine crawl rules
├── sitemap.xml                 # XML sitemap
├── data/
│   └── pg-data.json            # Single JSON data file for logo, rooms, amenities, gallery, reviews & contact
├── css/
│   ├── variables.css           # CSS color, font, spacing, radius & shadow custom properties
│   ├── base.css                # Reset, containers, typography, reusable buttons & cards
│   ├── components.css          # Section & component styles
│   └── responsive.css          # Tablet/mobile responsive layout & reduced motion
├── js/
│   ├── data-service.js         # JSON loader & safe attribute/text/logo binder
│   ├── icons.js                # Reusable SVG icon map
│   ├── components.js           # Reusable section/card renderers
│   ├── interactions.js         # Lightbox, carousel, room filters, FAQ accordion, nav & enquiry forms
│   ├── canvas-effects.js       # Reusable HTML5 <canvas> visuals & scroll-reveal controller
│   └── main.js                 # App entry point
└── assets/
    ├── m.n_pg_logo.png         # Main M.N PG logo & favicon
    └── images/
        └── placeholders/       # Clean SVG placeholders ready to swap with real photos
```

## How to Customize

1. **Change Logo Globally (One Place):**
   - Replace `assets/m.n_pg_logo.png` or update `site.logo.src` and `site.logo.alt` inside `data/pg-data.json`. Every logo placement (header, footer, hero card, enquiry modal, privacy page, and browser favicon) updates automatically.

2. **Replace Placeholder Images:**
   - Save your real `.jpg` or `.webp` photos into `assets/images/`.
   - Update the image paths in `data/pg-data.json` (`hero.image`, `rooms[].image`, `dining.image`, and `gallery[].src`).

3. **Update Prices, Phone Number & WhatsApp:**
   - Open `data/pg-data.json`.
   - Update `rooms[].tariffValue` with your monthly rent.
   - Add `contact.phoneDisplay`, `contact.phoneHref` (e.g., `+9198XXXXXXXX`), and `contact.whatsappNumber` (e.g., `9198XXXXXXXX`) to automatically show Call & WhatsApp buttons.

4. **Change Theme Colors:**
   - Edit CSS custom properties inside `css/variables.css`.

## Preview Locally

Because modern browsers restrict `fetch('./data/pg-data.json')` over `file://`, serve the folder over HTTP:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
