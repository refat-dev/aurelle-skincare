<script setup>
/**
 * Product card (Minimalin "Trending Products" style):
 * New / discount tags, optional live countdown, hover actions
 * (wishlist + quick add) that slide in, image lifts on hover.
 */
import { computed } from "vue";
import { RouterLink } from "vue-router";
import Countdown from "./Countdown.vue";
import { useShop } from "@/stores/shop";
import { money } from "@/data/products";
import Photo from "@/components/Photo.vue";
import { productPhotos } from "@/data/images.js";
const props = defineProps({ product: { type: Object, required: true }, showTimer: Boolean });
const shop = useShop();
const wished = computed(() => shop.wishlist.includes(props.product.id));
const off = computed(() => (props.product.oldPrice ? Math.round((1 - props.product.price / props.product.oldPrice) * 100) : 0));
</script>

<template>
  <article class="card">
    <div class="media" :style="{ background: product.tint }">
      <RouterLink :to="`/product/${product.slug}`" class="art" :aria-label="product.name">
        <Photo :img="productPhotos[product.slug]" :w="500" :ratio="1.05" sizes="(max-width: 760px) 50vw, 25vw" />
      </RouterLink>
      <div class="tags"><span v-if="product.isNew" class="tag">New</span><span v-if="off" class="tag">-{{ off }}%</span></div>
      <div class="actions">
        <button :aria-pressed="wished" :aria-label="wished ? 'Remove from wishlist' : 'Add to wishlist'" @click="shop.toggleWish(product.id)" :class="{ on: wished }">♡</button>
        <button :aria-label="`Add ${product.name} to bag`" @click="shop.add(product)">+</button>
      </div>
      <Countdown v-if="showTimer && product.dealEndsInHours" class="timer" :hours="product.dealEndsInHours" :storage-key="product.id" />
    </div>
    <h3 class="name"><RouterLink :to="`/product/${product.slug}`">{{ product.name }}</RouterLink></h3>
    <p class="price"><s v-if="product.oldPrice">{{ money(product.oldPrice) }}</s> {{ money(product.price) }}</p>
    <p class="meta">{{ product.category }} · {{ product.size }}</p>
  </article>
</template>

<style scoped lang="scss">
.card { text-align: center; }
.media { position: relative; aspect-ratio: 1 / 1.05; border-radius: var(--radius); overflow: hidden; }
.art { position: absolute; inset: 0; :deep(img) { transition: transform .8s var(--ease); } }
.card:hover .art :deep(img) { transform: scale(1.06); }
.tags { position: absolute; top: 14px; left: 14px; display: flex; gap: 6px; }
.tag { background: #fff; border-radius: 4px; padding: 3px 9px; font-size: 11px; font-weight: 600; &:last-child:not(:first-child) { background: var(--ink); color: #fff; } }
.actions { position: absolute; top: 14px; right: 14px; display: flex; flex-direction: column; gap: 8px;
  button { width: 38px; height: 38px; border-radius: 50%; background: #fff; font-size: 18px; transform: translateX(60px); transition: transform .5s var(--ease), background .3s;
    &:nth-child(2) { transition-delay: .06s; } &:hover, &.on { background: var(--coral); color: #fff; } }
}
.card:hover .actions button, .card:focus-within .actions button, .actions button.on { transform: none; }
@media (hover: none) { .actions button { transform: none; } }
.timer { position: absolute; left: 12px; right: 12px; bottom: 12px; }
.name { font-size: 1.35rem; margin-top: 16px; a:hover { color: var(--coral); } }
.price { color: var(--coral); font-weight: 600; margin-top: 4px; s { color: var(--muted); font-weight: 400; margin-right: 6px; } }
.meta { font-size: 12px; color: var(--muted); }
</style>
