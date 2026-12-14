/** Client-side routes to pre-create for GitHub Pages deep links (see gh-pages.mjs --routes). */
import { products } from "../src/data/products.js";
import { posts } from "../src/data/content.js";
export default [
  "shop", "cart", "checkout", "order", "wishlist", "login", "register", "account", "about", "journal", "contact", "faq",
  ...products.map((p) => `product/${p.slug}`),
  ...posts.map((p) => `journal/${p.slug}`),
];
