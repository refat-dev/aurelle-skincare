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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/data/images.js`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Serum bottle and dropper on a pink surface | [@luandmario](https://unsplash.com/@luandmario) | [image](https://images.unsplash.com/photo-1741896135512-084b251887f7) |
| Jar of face cream with pink flowers on marble | [@keityeco](https://unsplash.com/@keityeco) | [image](https://images.unsplash.com/photo-1765964492963-b0aa8c172431) |
| White pump bottle on a white table | [@sincerelymedia](https://unsplash.com/@sincerelymedia) | [image](https://images.unsplash.com/photo-1597931752949-98c74b5b159f) |
| White cleanser tube on a pink surface | [@msbirgith](https://unsplash.com/@msbirgith) | [image](https://images.unsplash.com/photo-1616750819574-7e38aa8046fa) |
| Pink facial mist spray bottle | [@nikfrdszrsln_](https://unsplash.com/@nikfrdszrsln_) | [image](https://images.unsplash.com/photo-1706067501076-b747fe8978aa) |
| Dropper bottle on a yellow background | [@normals](https://unsplash.com/@normals) | [image](https://images.unsplash.com/photo-1713768704571-6aeb0d0e5105) |
| Jar of white balm resting on a stone | [@eve__3d](https://unsplash.com/@eve__3d) | [image](https://images.unsplash.com/photo-1763503834047-ac85c4105c0b) |
| Cream tubes on a yellow background | [@luandmario](https://unsplash.com/@luandmario) | [image](https://images.unsplash.com/photo-1741896136021-ae070f0b6f24) |
| Small jar of lip balm on a wooden stand | [@toakley91](https://unsplash.com/@toakley91) | [image](https://images.unsplash.com/photo-1768235146463-328c98e7234d) |
| Amber glass oil bottle on linen | [@towfiqu999999](https://unsplash.com/@towfiqu999999) | [image](https://images.unsplash.com/photo-1624454002302-36b824d7bd0a) |
| Glass dropper bottle | [@dagerotip](https://unsplash.com/@dagerotip) | [image](https://images.unsplash.com/photo-1707539160277-e39464517645) |
| Tube of eye cream on a white plate | [@msbirgith](https://unsplash.com/@msbirgith) | [image](https://images.unsplash.com/photo-1638609927040-8a7e97cd9d6a) |
| Woman in a white robe spraying facial mist | [@kalosskin](https://unsplash.com/@kalosskin) | [image](https://images.unsplash.com/photo-1599847987657-881f11b92a75) |
| Skincare serums and green leaves on a neutral background | [@mahendra_10](https://unsplash.com/@mahendra_10) | [image](https://images.unsplash.com/photo-1748543669178-efd3de4e64e0) |
| Woman in a towel holding a jar of cream | [@plantadea](https://unsplash.com/@plantadea) | [image](https://images.unsplash.com/photo-1702312686957-572286d28e11) |
| Skincare products with leaves on a light background | [@mahendra_10](https://unsplash.com/@mahendra_10) | [image](https://images.unsplash.com/photo-1748543668676-ea8241cb3886) |
| Woman applying moisturiser to her face | [@ohleighann](https://unsplash.com/@ohleighann) | [image](https://images.unsplash.com/photo-1693004927824-f2623bbedc8b) |
| White dropper bottle on a white surface | [@contentpixie](https://unsplash.com/@contentpixie) | [image](https://images.unsplash.com/photo-1576426863848-c21f53c60b19) |
| Lotion bottle on an orange background | [@msbirgith](https://unsplash.com/@msbirgith) | [image](https://images.unsplash.com/photo-1623143445418-40c192fa3d11) |
| Fresh botanicals beside a ceramic bowl | [@brookelark](https://unsplash.com/@brookelark) | [image](https://images.unsplash.com/photo-1483137140003-ae073b395549) |
| Woman looking at her reflection in a mirror | [@plantadea](https://unsplash.com/@plantadea) | [image](https://images.unsplash.com/photo-1702312686889-a3071b4ff85c) |
| Cosmetic serums arranged on clear round plates | [@mahendra_10](https://unsplash.com/@mahendra_10) | [image](https://images.unsplash.com/photo-1748543668646-e81cda0890f3) |
| Skincare bottles in a woven basket | [@pokoskincare](https://unsplash.com/@pokoskincare) | [image](https://images.unsplash.com/photo-1629380108599-ea06489d66f5) |
| Glass skincare container on a wooden table | [@pokoskincare](https://unsplash.com/@pokoskincare) | [image](https://images.unsplash.com/photo-1629732097571-b042b35aa3ed) |
