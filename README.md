# TableTap — Restaurant POS Landing Page

A mobile-first, accessible SaaS landing page for a fictional Indian restaurant POS product. Built with React 18 + Vite 6, plain CSS with custom properties. No UI libraries, no Tailwind.

---

## Features

- **Skip link** as the first focusable element
- **Sticky header** with logo, desktop nav, cart button with item count badge, and an accessible animated hamburger menu on mobile
- **Hero section** with an inline SVG product illustration (meaningful alt text via `<title>` + `<desc>`)
- **Features section** — 6 cards in a responsive CSS Grid list
- **Pricing section** — 3 plans (Mini / Standard / Pro) in INR with "Add to cart" buttons carrying unambiguous `aria-label`s
- **Add-ons section** — Hardware items with quantity steppers and "Add to cart"
- **Testimonials** — `<figure>` / `<blockquote>` / `<figcaption>` pattern
- **Demo request form** — full client-side validation, error summary with focus-links, `aria-invalid`, `aria-describedby`, success confirmation
- **Cart drawer** — slides from the right, full focus trap, Escape to close, backdrop click to close, `aria-live` announcements, `localStorage` persistence
- **Dark mode** via `prefers-color-scheme`
- **Reduced motion** respected for all animations and the drawer slide
- **System font stack** — zero web-font requests

---

## Setup & Run

```bash
# 1. Clone / enter the project
cd tabletap

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:5173

# 4. Production build
npm run build

# 5. Preview the production build locally
npm run preview
```

**Node requirement:** 18+

---

## Project Structure

```
tabletap/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx           # Entry point, imports global CSS
    ├── App.jsx            # Root component, cart state wiring
    ├── components/
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── FeatureCard.jsx
    │   ├── Features.jsx
    │   ├── PricingCard.jsx
    │   ├── Pricing.jsx
    │   ├── AddOnCard.jsx
    │   ├── AddOns.jsx
    │   ├── Testimonials.jsx
    │   ├── FormField.jsx
    │   ├── ContactForm.jsx
    │   ├── Contact.jsx
    │   ├── CartItem.jsx
    │   ├── CartDrawer.jsx
    │   └── Footer.jsx
    ├── hooks/
    │   └── useCart.js     # useReducer-based cart + localStorage
    ├── data/
    │   └── index.js       # Features, plans, add-ons, testimonials
    └── styles/
        ├── variables.css  # CSS custom properties, light + dark tokens
        ├── global.css     # Reset, typography, utility classes, buttons
        ├── header.css
        ├── hero.css
        ├── features.css
        ├── pricing.css
        ├── addons.css
        ├── testimonials.css
        ├── contact.css
        ├── cart.css
        └── footer.css
```

---

## Accessibility Checklist

| Requirement | Status |
|---|---|
| `html lang="en"` | ✅ |
| Descriptive `<title>` and `meta description` | ✅ |
| Skip link (first focusable element) | ✅ |
| Exactly one `<h1>` | ✅ |
| Logical heading order (h1 → h2 → h3, no skips) | ✅ |
| Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` | ✅ |
| All sections have an accessible heading | ✅ |
| Meaningful images have descriptive alt text | ✅ (SVG uses `<title>` + `<desc>`) |
| Decorative images use `aria-hidden="true"` | ✅ |
| All form inputs have visible `<label>` linked via `htmlFor` | ✅ |
| `aria-required`, `aria-invalid`, `aria-describedby` on form fields | ✅ |
| Error messages are not colour-only (icon + text) | ✅ |
| Error summary with focus-jumping links on submit | ✅ |
| Form success confirmation in `aria-live` region | ✅ |
| Cart changes announced via `aria-live="polite"` | ✅ |
| Cart drawer: `role="dialog" aria-modal="true"` | ✅ |
| Cart drawer: focus moves in on open, returns to trigger on close | ✅ |
| Cart drawer: Tab/Shift+Tab focus trap | ✅ |
| Cart drawer: closes on Escape and backdrop click | ✅ |
| Body scroll locked + `inert` on page content when drawer is open | ✅ |
| Touch targets ≥ 44 × 44 px on all interactive elements | ✅ |
| `:focus-visible` outlines on every interactive element | ✅ |
| Colour contrast ≥ 4.5:1 for all text | ✅ |
| `prefers-reduced-motion` respected (no transitions/animations) | ✅ |
| `prefers-color-scheme: dark` supported via CSS variables | ✅ |
| Keyboard-only navigation works end-to-end | ✅ |
| 200% browser zoom: no horizontal scroll | ✅ |
| Responsive: 360 px → 1280 px+ | ✅ |

---

## Lighthouse Results

> Run Lighthouse in Chrome DevTools (Incognito, Mobile preset) against `npm run preview`.

| Category | Score |
|---|---|
| Performance | _fill in_ |
| Accessibility | _fill in_ |
| Best Practices | _fill in_ |
| SEO | _fill in_ |

---

## Manual Test Checklist

### Keyboard-only test
1. Open the page and press **Tab** — the skip link should appear. Press **Enter** to jump to `<main>`.
2. Tab through the header: logo → nav links → cart button → (hamburger on mobile).
3. Press **Enter** on the cart button — the drawer opens. Verify Tab/Shift+Tab cycle stays inside the drawer.
4. Press **Escape** — the drawer closes and focus returns to the cart button.
5. Tab through every Pricing card "Add to cart" button; verify screen reader announces the plan name.
6. Reach the Contact form; leave "Full name" blank and Tab out — inline error appears.
7. Submit the form empty — error summary appears and focus moves to it; click a summary link to jump to that field.
8. Fill in the form correctly and submit — success message appears.

### Screen reader test (NVDA + Chrome or VoiceOver + Safari)
1. Navigate by landmarks (NVDA: `D` key; VoiceOver: `VO + U`). Expect: banner, navigation ×3, main, contentinfo.
2. Open the cart drawer — expect "Your cart dialog" announced.
3. Add an item to the cart — expect the polite live announcement (e.g. "Standard plan added to cart. 1 item, total ₹3,999.").
4. Navigate the form in Forms Mode — every field should read its label and required state.
5. Trigger form errors — each error should be associated with its field via `aria-describedby`.

### Responsive test
| Width | Expected behaviour |
|---|---|
| 360 px | Single-column layout; hamburger menu; full-width cart drawer |
| 768 px | Two-column features/pricing grid; desktop nav appears |
| 1280 px | Three-column features grid; hero side-by-side; 400 px cart drawer |

---

## Colour Palette

| Token | Light | Dark |
|---|---|---|
| Primary | `#1a6b3c` | `#1a6b3c` |
| Accent | `#f97316` | `#f97316` |
| Background | `#f9f8f6` | `#111210` |
| Surface | `#ffffff` | `#1c1e1b` |
| Text | `#1a1917` | `#f0efeb` |
| Text muted | `#5c5952` | `#9b9890` |
| Error | `#b91c1c` | `#b91c1c` |
