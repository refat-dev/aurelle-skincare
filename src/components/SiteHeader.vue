<script setup>
/**
 * Header (Minimalin home-4 layout):
 *  - black announcement marquee bar
 *  - phone (left) · centred serif logo · search/account/bag (right)
 *  - centred nav with "New"/"Hot" badges, animated underline
 *  - becomes compact + shadowed when scrolled; mobile slide-in menu
 *  - search overlay with live results
 */
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useShop } from "@/stores/shop";
import { products } from "@/data/products";

const shop = useShop();
const route = useRoute();
const router = useRouter();
const scrolled = ref(false);
const menu = ref(false);
const search = ref(false);
const q = ref("");
const nav = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop", badge: "New" },
  { label: "Serums", to: "/shop?category=Serums", badge: "Hot" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
const ticker = ["Free shipping over $60", "30-day open-box returns", "100% vegan & cruelty-free", "Dermatologist tested", "Secure payment"];
const results = computed(() => {
  const t = q.value.trim().toLowerCase();
  return t ? products.filter((p) => `${p.name} ${p.category} ${p.ingredients.join(" ")}`.toLowerCase().includes(t)).slice(0, 6) : [];
});
const onScroll = () => (scrolled.value = window.scrollY > 60);
onMounted(() => { addEventListener("scroll", onScroll, { passive: true }); shop.loadUser(); });
onUnmounted(() => removeEventListener("scroll", onScroll));
watch(() => route.fullPath, () => { menu.value = false; search.value = false; });
const go = () => { router.push({ path: "/shop", query: { q: q.value } }); };
</script>

<template>
  <div class="ann" aria-label="Store benefits">
    <div class="ann-track"><span v-for="(t, i) in [...ticker, ...ticker]" :key="i">✦ {{ t }}</span></div>
  </div>
  <header class="hdr" :class="{ scrolled }">
    <div class="container top">
      <a href="tel:+12345678900" class="support"><span class="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><span><small>Get support</small><b>+1 234 567 8900</b></span></a>
      <RouterLink to="/" class="logo" aria-label="Aurelle home">Aurel<em>le</em></RouterLink>
      <div class="icons">
        <button aria-label="Search" @click="search = true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
        <RouterLink :to="shop.user ? '/account' : '/login'" :aria-label="shop.user ? 'My account' : 'Sign in'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></RouterLink>
        <RouterLink to="/wishlist" aria-label="Wishlist" class="hide-sm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9Z"/></svg><i v-if="shop.wishlist.length">{{ shop.wishlist.length }}</i></RouterLink>
        <button aria-label="Open bag" @click="shop.drawer = true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><i :key="shop.count">{{ shop.count }}</i></button>
        <button class="burger" aria-label="Open menu" @click="menu = true"><span /><span /></button>
      </div>
    </div>
    <nav class="nav" aria-label="Main">
      <RouterLink v-for="n in nav" :key="n.label" :to="n.to" class="nl">{{ n.label }}<sup v-if="n.badge" :class="n.badge">{{ n.badge }}</sup></RouterLink>
    </nav>
  </header>

  <!-- Mobile menu -->
  <Transition name="slide">
    <div v-if="menu" class="mm" role="dialog" aria-modal="true" aria-label="Menu" @keydown.esc="menu = false">
      <button class="close" aria-label="Close menu" @click="menu = false">✕</button>
      <RouterLink v-for="(n, i) in nav" :key="n.label" :to="n.to" :style="{ transitionDelay: `${i * 50}ms` }">{{ n.label }}</RouterLink>
      <RouterLink to="/wishlist">Wishlist</RouterLink><RouterLink to="/faq">FAQ</RouterLink>
    </div>
  </Transition>

  <!-- Search overlay -->
  <Transition name="fade">
    <div v-if="search" class="so" role="dialog" aria-modal="true" aria-label="Search" @keydown.esc="search = false">
      <div class="container">
        <form @submit.prevent="go" class="so-form">
          <label for="so-q" class="sr-only">Search products</label>
          <input id="so-q" v-model="q" placeholder="Search serums, SPF, niacinamide…" autofocus autocomplete="off" />
          <button type="button" aria-label="Close search" @click="search = false">✕</button>
        </form>
        <ul class="so-res">
          <li v-for="p in results" :key="p.id"><RouterLink :to="`/product/${p.slug}`"><b>{{ p.name }}</b><span>{{ p.category }}</span></RouterLink></li>
          <li v-if="q && !results.length" class="muted">No matches for “{{ q }}”.</li>
        </ul>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.ann { background: var(--ink); color: #fff; overflow: hidden; font-size: 13px; padding: 9px 0; }
.ann-track { display: flex; gap: 48px; width: max-content; animation: ann 32s linear infinite; white-space: nowrap; }
@keyframes ann { to { transform: translateX(-50%); } }
.hdr { position: sticky; top: 0; z-index: 50; background: rgba(251,247,244,.92); backdrop-filter: blur(10px); transition: box-shadow .4s; border-bottom: 1px solid var(--line);
  &.scrolled { box-shadow: 0 8px 30px rgba(43,33,29,.06); .top { padding-block: 10px; } } }
.top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding-block: 18px; transition: padding .4s; }
.support { display: flex; align-items: center; gap: 10px; font-size: 13px; small { display: block; color: var(--muted); } .ico { font-size: 22px; } }
.logo { font: 600 34px/1 var(--serif); letter-spacing: .01em; em { color: var(--coral); font-style: normal; } }
.icons { display: flex; justify-content: flex-end; gap: 6px;
  > * { position: relative; width: 40px; height: 40px; display: grid; place-items: center; font-size: 20px; border-radius: 50%; transition: background .3s; &:hover { background: var(--grey); } }
  i { position: absolute; top: 2px; right: 2px; min-width: 17px; height: 17px; border-radius: 9px; background: var(--coral); color: #fff; font: 600 10px/17px var(--sans); font-style: normal; animation: pop .4s; } }
@keyframes pop { 50% { transform: scale(1.4); } }
.burger { display: none !important; flex-direction: column; gap: 5px; span { width: 20px; height: 2px; background: currentColor; } }
.nav { display: flex; justify-content: center; gap: 34px; padding-bottom: 14px; font-weight: 500; font-size: 14px; }
.nl { position: relative; padding: 4px 0;
  &::after { content: ""; position: absolute; left: 0; bottom: 0; height: 1px; width: 100%; background: var(--coral); transform: scaleX(0); transform-origin: right; transition: transform .45s var(--ease); }
  &:hover::after, &.router-link-exact-active::after { transform: scaleX(1); transform-origin: left; }
  sup { font-size: 9px; padding: 1px 5px; border-radius: 3px; color: #fff; margin-left: 3px; background: var(--coral); &.Hot { background: #d9534f; } } }
@media (max-width: 860px) {
  .support { display: none; } .top { grid-template-columns: auto 1fr; } .logo { font-size: 28px; } .nav { display: none; }
  .burger { display: flex !important; } .hide-sm { display: none !important; }
}
.mm { position: fixed; inset: 0; z-index: 90; background: var(--bg); padding: 80px 28px; display: flex; flex-direction: column; gap: 10px;
  a { font: 600 34px/1.2 var(--serif); } .close { position: absolute; top: 20px; right: 20px; font-size: 22px; } }
.slide-enter-active, .slide-leave-active { transition: transform .55s var(--ease); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
.so { position: fixed; inset: 0; z-index: 90; background: rgba(251,247,244,.97); padding-top: 14vh; }
.so-form { display: flex; border-bottom: 2px solid var(--ink); input { flex: 1; border: 0; background: none; font: 500 clamp(1.6rem, 4vw, 2.8rem) var(--serif); padding: 10px 0; outline: none; } button { font-size: 22px; } }
.so-res { list-style: none; padding: 0; margin-top: 24px; display: grid; gap: 4px;
  a { display: flex; justify-content: space-between; padding: 14px 6px; border-bottom: 1px solid var(--line); transition: padding .3s; &:hover { padding-left: 16px; color: var(--coral); } } span { color: var(--muted); font-size: 13px; } }
.fade-enter-active, .fade-leave-active { transition: opacity .35s; } .fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
