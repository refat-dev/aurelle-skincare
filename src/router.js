/**
 * Routes. Views are lazy-loaded (code-split per page).
 * Each route sets document.title + meta description for SEO.
 */
import { createRouter, createWebHistory } from "vue-router";
import { useShop } from "./stores/shop";

const routes = [
  { path: "/", name: "home", component: () => import("./views/HomeView.vue"), meta: { title: "Clean Skincare Boutique" } },
  { path: "/shop", name: "shop", component: () => import("./views/ShopView.vue"), meta: { title: "Shop all" } },
  { path: "/product/:slug", name: "product", component: () => import("./views/ProductView.vue"), meta: { title: "Product" } },
  { path: "/cart", name: "cart", component: () => import("./views/CartView.vue"), meta: { title: "Your bag" } },
  { path: "/checkout", name: "checkout", component: () => import("./views/CheckoutView.vue"), meta: { title: "Checkout" } },
  { path: "/order/:id", name: "order", component: () => import("./views/OrderView.vue"), meta: { title: "Order confirmed" } },
  { path: "/wishlist", name: "wishlist", component: () => import("./views/WishlistView.vue"), meta: { title: "Wishlist" } },
  { path: "/login", name: "login", component: () => import("./views/AuthView.vue"), meta: { title: "Sign in" } },
  { path: "/register", name: "register", component: () => import("./views/AuthView.vue"), meta: { title: "Create account" } },
  { path: "/account", name: "account", component: () => import("./views/AccountView.vue"), meta: { title: "My account", auth: true } },
  { path: "/about", name: "about", component: () => import("./views/AboutView.vue"), meta: { title: "Our story" } },
  { path: "/journal", name: "journal", component: () => import("./views/JournalView.vue"), meta: { title: "Journal" } },
  { path: "/journal/:slug", name: "post", component: () => import("./views/PostView.vue"), meta: { title: "Journal" } },
  { path: "/contact", name: "contact", component: () => import("./views/ContactView.vue"), meta: { title: "Contact" } },
  { path: "/faq", name: "faq", component: () => import("./views/FaqView.vue"), meta: { title: "FAQ" } },
  { path: "/:pathMatch(.*)*", name: "404", component: () => import("./views/NotFoundView.vue"), meta: { title: "Page not found" } },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Page transition handles the visual; jump to top (or a #hash) on navigation.
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 100 } : { top: 0 }),
});

router.beforeEach(async (to) => {
  const shop = useShop();
  if (to.meta.auth) {
    await shop.loadUser();
    if (!shop.user) return { name: "login", query: { next: to.fullPath } };
  }
});
router.afterEach((to) => { document.title = `${to.meta.title} · Aurelle`; });

export default router;
