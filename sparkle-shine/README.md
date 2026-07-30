# Sparkle & Shine Cleaning Co. — Website

A production-ready, single-page marketing site for a residential and commercial cleaning company. Built with semantic HTML5, modular CSS3, and vanilla JavaScript (ES modules) — zero external frameworks or dependencies.

## Tech Stack

- **HTML5** — semantic markup, single `<h1>`, valid heading hierarchy
- **CSS3** — custom properties (design tokens), mobile-first responsive layout, `clamp()`-based fluid type/spacing scale
- **JavaScript (ES6+ Modules)** — no bundler required, no external libraries

## Project Structure

```
sparkle-shine/
├── index.html              # Single-page site markup
├── css/
│   └── styles.css          # Full design system + component styles
├── js/
│   ├── app.js               # Entry point — initializes all modules
│   ├── nav.js                # Mobile navigation toggle
│   ├── calculator.js         # Real-time pricing calculator
│   ├── beforeafter.js        # Before/After comparison slider + gallery filter
│   ├── carousel.js           # Testimonials carousel
│   ├── accordion.js          # FAQ accordion
│   ├── modal.js               # Multi-step booking modal with validation
│   └── image-fallback.js      # Graceful handling for not-yet-uploaded images
├── assets/                  # Place production image/media assets here
└── IMAGE_PROMPTS.md         # Image generation reference (see note below)
```

## Local Development

No build step or package manager is required. To run locally:

```bash
# From the project root
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080` in a browser.

Because the site uses native ES modules (`<script type="module">`), it must be served over HTTP(S) — opening `index.html` directly via `file://` will block module imports in most browsers.

## Deployment

This is a fully static site. Deploy the contents of the project root (excluding `IMAGE_PROMPTS.md` if desired) to any static host:

- **Netlify / Vercel:** drag-and-drop the folder or connect the repo; no build command needed.
- **GitHub Pages:** push to a repo and enable Pages on the root or `/docs` directory.
- **Any standard web server (Nginx, Apache, S3 + CloudFront):** upload the files as-is; `index.html` is the entry point.

## Browser Support

Targets all evergreen browsers (Chrome, Firefox, Safari, Edge — current and previous major version). Uses modern CSS (`clamp()`, `:has()`, `color-mix()`, CSS Grid subgrid-free layouts) and native ES modules; no polyfills are included.

## Accessibility

Built to WCAG 2.2 AA. Notable implementation details:

- All custom interactive widgets (accordion, carousel, modal, before/after slider) use correct ARIA roles, states, and full keyboard support.
- Focus-visible styling is enabled globally and never suppressed.
- Form fields use explicit `<label for>` associations with live validation messaging via `aria-describedby` and `aria-invalid`.
- Respects `prefers-reduced-motion` for animation-heavy components (carousel autoplay, smooth scroll).

## Performance

- Zero external font or framework requests — uses the system font stack.
- All images use pre-declared aspect ratios via CSS to prevent Cumulative Layout Shift (CLS), regardless of load state.
- Images referencing not-yet-uploaded files fail gracefully to a neutral CSS placeholder pattern (`js/image-fallback.js`) instead of showing a broken-image icon, so the site looks intentional at every stage of asset delivery.
- JavaScript is split into small, single-purpose ES modules and loaded via a single `type="module"` entry point, which defers execution by default.

## SEO

- JSON-LD `LocalBusiness` structured data embedded in `<head>`.
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) throughout.
- Descriptive `<title>` and `<meta name="description">`, plus Open Graph tags for link previews.

## Notes

Image assets are not included in this repository. See `IMAGE_PROMPTS.md` for the full list of image slots used across the site and their intended content.
