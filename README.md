# Aurelle — Skincare Boutique (Minimalin-inspired)

> **Live demo:** https://refat-dev.github.io/aurelle-skincare/  
> **Repository:** https://github.com/refat-dev/aurelle-skincare

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/aurelle-skincare/
```

`build:pages` builds the site under the `/aurelle-skincare/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A full skincare eCommerce site. The section order follows the **Minimalin home-4** reference: announcement bar, centred-logo header with nav badges, hero slider, trending products with live countdowns, alternating feature rows, best-offer countdown, before/after slider, brand strip, testimonials, journal and an Instagram strip. Branding, copy, artwork and code are original.

## Features
- **Store**: 12 products with original SVG packaging art; shop with search, category, sale and sort (synced to the URL); product pages with ingredient tabs, live deal countdown and related products
- **Bag**: slide-in drawer + bag page, free-shipping meter, saved in localStorage
- **Checkout** → `POST /api/orders`. The server re-prices every line from `src/data/products.js`
- **Accounts**: register, login and logout with scrypt-hashed passwords and an HMAC-signed HttpOnly session cookie. The account page lists order history; protected routes redirect to login with `?next=`
- **Forms**: newsletter, contact (honeypot) — validation, loading/success/error states, rate-limited API
- **Pages**: Home, Shop, Product ×12, Bag, Checkout, Order confirmed, Wishlist, Sign in, Register, Account, About, Journal (tag filter), Article ×4, Contact, FAQ, 404

## Motion
| Effect | Implementation |
|---|---|
| Lenis smooth scroll | `src/motion/index.js` |
| `v-split` serif word-mask headings, `v-reveal` / `v-reveal:stagger`, `v-clip` image wipes, `v-parallax` | custom Vue directives (GSAP ScrollTrigger) |
| Route transitions | Vue `<Transition name="page">` |
| Hero slider with staggered copy + art spin-in, autoplay | `HomeView.vue` |
| Live countdown timers | `Countdown.vue` |
| Draggable / keyboard before-after slider | `BeforeAfter.vue` |
| Marquees (announcement, brands, Instagram), button fill sweep, hover action buttons, animated nav underline, accordion | CSS |

With `prefers-reduced-motion`, everything shows statically.

## Stack
Vue 3 + Vite + Vue Router + Pinia + SCSS · GSAP + ScrollTrigger + Lenis · Express 4 API · JSON-file storage.

## Run
```bash
npm install
cp .env.example .env
npm run dev          # Vite on :5173 + API on :4002 (Vite proxies /api)
```
## Production
```bash
npm run build        # builds dist/
npm start            # Express serves dist/ + /api on PORT (default 4002)
```
Deploy to any Node host (Render, Railway, Fly, a VPS). Set `SESSION_SECRET`, and mount a persistent volume for `DATA_FILE`.

## Structure
```
server/       index.js (API + static server), store.js (JSON persistence)
src/data/     products.js (shared with server), content.js
src/stores/   Pinia shop store + postJSON helper
src/motion/   directives + Lenis
src/components, src/views
```
