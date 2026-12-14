<script setup>
/** Bag page with editable lines and order summary. */
import { RouterLink } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import ProductArt from "@/components/ProductArt.vue";
import { useShop, FREE_SHIPPING } from "@/stores/shop";
import { money } from "@/data/products";
const shop = useShop();
</script>
<template>
  <PageBanner title="Your Bag" />
  <div class="container">
    <div v-if="!shop.lines.length" class="center empty"><h2>Your bag is empty</h2><RouterLink to="/shop" class="btn">Continue shopping</RouterLink></div>
    <div v-else class="wrap">
      <ul class="lines">
        <li v-for="l in shop.lines" :key="l.id">
          <span class="th" :style="{ background: l.product.tint }"><ProductArt :vessel="l.product.vessel" :color="l.product.color" :deco="false" /></span>
          <div><RouterLink :to="`/product/${l.product.slug}`"><h3>{{ l.product.name }}</h3></RouterLink><p class="muted">{{ money(l.product.price) }} · {{ l.product.size }}</p>
            <div class="qty"><button aria-label="Decrease" @click="shop.setQty(l.id, l.qty - 1)">−</button><span>{{ l.qty }}</span><button aria-label="Increase" @click="shop.setQty(l.id, l.qty + 1)">+</button></div></div>
          <div class="r"><b>{{ money(l.qty * l.product.price) }}</b><button class="rm" @click="shop.remove(l.id)">Remove</button></div>
        </li>
      </ul>
      <aside class="sum"><h2>Summary</h2>
        <p><span>Subtotal</span><span>{{ money(shop.subtotal) }}</span></p>
        <p><span>Shipping</span><span>{{ shop.shipping ? money(shop.shipping) : "Free" }}</span></p>
        <p v-if="shop.subtotal < FREE_SHIPPING" class="hint">Add {{ money(FREE_SHIPPING - shop.subtotal) }} for free shipping</p>
        <p class="tot"><span>Total</span><span>{{ money(shop.subtotal + shop.shipping) }}</span></p>
        <RouterLink to="/checkout" class="btn block">Checkout</RouterLink></aside>
    </div>
  </div>
</template>
<style scoped lang="scss">
.empty { padding: 60px 0; h2 { font-size: 2.2rem; margin-bottom: 20px; } }
.wrap { display: grid; grid-template-columns: 1fr 360px; gap: 40px; align-items: start; }
.lines { list-style: none; padding: 0; margin: 0; li { display: grid; grid-template-columns: 96px 1fr auto; gap: 18px; padding: 18px 0; border-bottom: 1px solid var(--line); } h3 { font-size: 1.4rem; } }
.th { border-radius: 12px; height: 110px; padding: 8px; svg { height: 100%; margin: auto; } }
.qty { display: inline-flex; border: 1px solid var(--line); border-radius: 20px; margin-top: 8px; button { width: 32px; } span { width: 24px; text-align: center; } }
.r { text-align: right; .rm { display: block; font-size: 12px; text-decoration: underline; color: var(--muted); margin-top: 6px; } }
.sum { background: #fff; border-radius: var(--radius); padding: 28px; position: sticky; top: 150px; h2 { font-size: 1.8rem; margin-bottom: 16px; } p { display: flex; justify-content: space-between; margin-bottom: 10px; } .hint { font-size: 13px; color: var(--coral); } .tot { font-weight: 600; border-top: 1px solid var(--line); padding-top: 12px; } }
@media (max-width: 860px) { .wrap { grid-template-columns: 1fr; } }
</style>
