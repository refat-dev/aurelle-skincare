<script setup>
/** Slide-in bag drawer with quantity controls and free-shipping meter. Closes on ESC / backdrop / navigation. */
import { watch, onMounted, onUnmounted } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { useShop, FREE_SHIPPING } from "@/stores/shop";
import { money } from "@/data/products";
import Photo from "@/components/Photo.vue";
import { productPhotos } from "@/data/images.js";
const shop = useShop();
const route = useRoute();
watch(() => route.fullPath, () => (shop.drawer = false));
watch(() => shop.drawer, (v) => (document.documentElement.style.overflow = v ? "hidden" : ""));
const esc = (e) => e.key === "Escape" && (shop.drawer = false);
onMounted(() => addEventListener("keydown", esc)); onUnmounted(() => removeEventListener("keydown", esc));
</script>
<template>
  <Transition name="dr">
    <div v-if="shop.drawer" class="dr" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div class="bd" @click="shop.drawer = false" />
      <aside class="panel">
        <header><h2>Your bag ({{ shop.count }})</h2><button aria-label="Close bag" @click="shop.drawer = false">✕</button></header>
        <div class="meter"><p v-if="shop.subtotal >= FREE_SHIPPING">You've unlocked free shipping ✦</p><p v-else>Spend <b>{{ money(FREE_SHIPPING - shop.subtotal) }}</b> more for free shipping</p>
          <div class="bar"><span :style="{ width: Math.min(100, (shop.subtotal / FREE_SHIPPING) * 100) + '%' }" /></div></div>
        <ul>
          <li v-if="!shop.lines.length" class="empty"><p>Your bag is empty.</p><RouterLink class="btn" to="/shop">Shop now</RouterLink></li>
          <li v-for="l in shop.lines" :key="l.id" class="line">
            <span class="thumb" :style="{ background: l.product.tint }"><Photo :img="productPhotos[l.product.slug]" :w="160" :ratio="1.1" sizes="80px" /></span>
            <div><RouterLink :to="`/product/${l.product.slug}`" class="nm">{{ l.product.name }}</RouterLink>
              <div class="qty"><button aria-label="Decrease" @click="shop.setQty(l.id, l.qty - 1)">−</button><span>{{ l.qty }}</span><button aria-label="Increase" @click="shop.setQty(l.id, l.qty + 1)">+</button></div>
              <button class="rm" @click="shop.remove(l.id)">Remove</button></div>
            <b>{{ money(l.qty * l.product.price) }}</b>
          </li>
        </ul>
        <footer v-if="shop.lines.length"><p class="tot"><span>Subtotal</span><b>{{ money(shop.subtotal) }}</b></p>
          <div class="two"><RouterLink to="/cart" class="btn ghost">View bag</RouterLink><RouterLink to="/checkout" class="btn">Checkout</RouterLink></div></footer>
      </aside>
    </div>
  </Transition>
</template>
<style scoped lang="scss">
.dr { position: fixed; inset: 0; z-index: 95; } .bd { position: absolute; inset: 0; background: rgba(43,33,29,.4); }
.panel { position: absolute; right: 0; top: 0; height: 100%; width: min(420px, 100%); background: var(--bg); display: flex; flex-direction: column; }
header { display: flex; justify-content: space-between; align-items: center; padding: 22px 24px; border-bottom: 1px solid var(--line); h2 { font-size: 1.8rem; } }
.meter { padding: 16px 24px; font-size: 14px; .bar { height: 4px; background: var(--line); border-radius: 4px; margin-top: 8px; span { display: block; height: 100%; background: var(--coral); border-radius: 4px; transition: width .6s var(--ease); } } }
ul { list-style: none; margin: 0; padding: 8px 24px; flex: 1; overflow-y: auto; }
.line { display: grid; grid-template-columns: 72px 1fr auto; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.thumb { border-radius: 10px; height: 84px; overflow: hidden; }
.nm { font-weight: 500; font-size: 14px; } .qty { display: inline-flex; border: 1px solid var(--line); border-radius: 20px; margin-top: 6px; button { width: 28px; } span { width: 22px; text-align: center; font-size: 13px; } }
.rm { display: block; font-size: 12px; text-decoration: underline; color: var(--muted); margin-top: 4px; }
.empty { text-align: center; padding: 60px 0; p { margin-bottom: 16px; } }
footer { padding: 20px 24px; border-top: 1px solid var(--line); .tot { display: flex; justify-content: space-between; margin-bottom: 14px; } .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } }
.dr-enter-active, .dr-leave-active { transition: opacity .5s; .panel { transition: transform .6s var(--ease); } }
.dr-enter-from, .dr-leave-to { opacity: 0; .panel { transform: translateX(100%); } }
</style>
