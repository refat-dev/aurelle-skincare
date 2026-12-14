<script setup>
/** Product detail: art, price, ingredients tabs, quantity, add to bag, wishlist, related. */
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import ProductCard from "@/components/ProductCard.vue";
import Countdown from "@/components/Countdown.vue";
import NotFoundView from "./NotFoundView.vue";
import { useShop } from "@/stores/shop";
import { bySlug, products, money } from "@/data/products";
import Photo from "@/components/Photo.vue";
import { productPhotos } from "@/data/images.js";

const route = useRoute(), shop = useShop();
const p = computed(() => bySlug(route.params.slug));
const qty = ref(1), tab = ref("about");
watch(p, (v) => { if (v) { document.title = `${v.name} · Aurelle`; qty.value = 1; } }, { immediate: true });
const related = computed(() => products.filter((x) => x.id !== p.value?.id && x.category === p.value?.category).concat(products).filter((x, i, a) => x.id !== p.value?.id && a.indexOf(x) === i).slice(0, 4));
</script>
<template>
  <NotFoundView v-if="!p" />
  <div v-else class="container pv">
    <nav class="bc" aria-label="Breadcrumb"><RouterLink to="/">Home</RouterLink> / <RouterLink :to="`/shop?category=${p.category}`">{{ p.category }}</RouterLink> / <span>{{ p.name }}</span></nav>
    <div class="pv-grid">
      <div v-clip class="art" :style="{ background: p.tint }"><Photo :img="productPhotos[p.slug]" :w="900" :ratio="1" priority /></div>
      <div v-reveal class="info">
        <p class="eyebrow">{{ p.category }} · {{ p.size }}</p>
        <h1>{{ p.name }}</h1>
        <p class="rating">★★★★★ <span class="muted">{{ p.rating }} ({{ p.reviews }} reviews)</span></p>
        <p class="price"><s v-if="p.oldPrice">{{ money(p.oldPrice) }}</s> {{ money(p.price) }}</p>
        <p class="muted">{{ p.description }}</p>
        <div v-if="p.dealEndsInHours" class="deal"><p>Offer ends in</p><Countdown :hours="p.dealEndsInHours" :storage-key="p.id" /></div>
        <div class="buy">
          <div class="qty"><button aria-label="Decrease" @click="qty = Math.max(1, qty - 1)">−</button><span aria-live="polite">{{ qty }}</span><button aria-label="Increase" @click="qty = Math.min(10, qty + 1)">+</button></div>
          <button class="btn" @click="shop.add(p, qty)">Add to bag — {{ money(p.price * qty) }}</button>
          <button class="wish" :class="{ on: shop.wishlist.includes(p.id) }" :aria-pressed="shop.wishlist.includes(p.id)" aria-label="Toggle wishlist" @click="shop.toggleWish(p.id)">♡</button>
        </div>
        <div class="tabs" role="tablist"><button v-for="[k, l] in [['about', 'Key ingredients'], ['use', 'How to use'], ['ship', 'Shipping']]" :key="k" role="tab" :aria-selected="tab === k" :class="{ on: tab === k }" @click="tab = k">{{ l }}</button></div>
        <Transition name="fade" mode="out-in">
          <div :key="tab" role="tabpanel" class="panel">
            <ul v-if="tab === 'about'"><li v-for="i in p.ingredients" :key="i">{{ i }}</li></ul>
            <p v-else-if="tab === 'use'">Apply to clean skin morning and/or evening. Follow with moisturiser and SPF in the daytime. Patch test before first use.</p>
            <p v-else>Free shipping on orders over $60. Delivered in 2–4 working days. 30-day open-box returns.</p>
          </div>
        </Transition>
      </div>
    </div>
    <section class="section"><h2 class="title title-dot">You may also love</h2><div class="grid cols-4" style="margin-top:40px"><ProductCard v-for="r in related" :key="r.id" :product="r" /></div></section>
  </div>
</template>
<style scoped lang="scss">
.pv { padding-top: 34px; } .bc { font-size: 13px; color: var(--muted); margin-bottom: 24px; a:hover { color: var(--coral); } }
.pv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(30px, 6vw, 80px); }
.art { border-radius: var(--radius); aspect-ratio: 1; overflow: hidden; position: sticky; top: 140px; }
.info h1 { font-size: clamp(2.4rem, 4vw, 3.4rem); margin: 10px 0; }
.price { font-size: 1.6rem; color: var(--coral); font-weight: 600; margin: 12px 0 16px; s { color: var(--muted); font-size: 1.1rem; font-weight: 400; } }
.deal { margin: 20px 0; p { font-size: 13px; margin-bottom: 6px; } }
.buy { display: flex; gap: 12px; margin: 26px 0; flex-wrap: wrap; .btn { flex: 1; } }
.qty { display: flex; border: 1px solid var(--line); border-radius: 6px; button { width: 42px; font-size: 18px; } span { width: 30px; display: grid; place-items: center; } }
.wish { width: 50px; border: 1px solid var(--line); border-radius: 6px; font-size: 22px; &.on { background: var(--coral); color: #fff; } }
.tabs { display: flex; gap: 24px; border-bottom: 1px solid var(--line); button { padding: 10px 0; border-bottom: 2px solid transparent; color: var(--muted); &.on { color: var(--ink); border-color: var(--coral); } } }
.panel { padding: 18px 0; ul { padding-left: 18px; } }
.fade-enter-active, .fade-leave-active { transition: opacity .3s; } .fade-enter-from, .fade-leave-to { opacity: 0; }
@media (max-width: 860px) { .pv-grid { grid-template-columns: 1fr; } .art { position: static; } }
</style>
