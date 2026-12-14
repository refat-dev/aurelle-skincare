<script setup>
/** Shop: search, category, sale-only and sort — all synced to the URL query. */
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import ProductCard from "@/components/ProductCard.vue";
import { products, categories } from "@/data/products";

const route = useRoute(), router = useRouter();
const qv = (k) => (route.query[k] ?? "").toString();
const set = (patch) => router.replace({ query: Object.fromEntries(Object.entries({ ...route.query, ...patch }).filter(([, v]) => v !== "" && v != null)) });

const list = computed(() => {
  const t = qv("q").toLowerCase();
  let out = products.filter((p) =>
    (!t || `${p.name} ${p.category} ${p.ingredients.join(" ")}`.toLowerCase().includes(t)) &&
    (!qv("category") || p.category === qv("category")) && (qv("sale") !== "1" || p.oldPrice));
  const s = qv("sort");
  if (s === "low") out = [...out].sort((a, b) => a.price - b.price);
  if (s === "high") out = [...out].sort((a, b) => b.price - a.price);
  if (s === "rating") out = [...out].sort((a, b) => b.rating - a.rating);
  return out;
});
</script>
<template>
  <PageBanner title="Shop" intro="Clean, effective formulas for every step of your routine." />
  <div class="container">
    <div class="bar">
      <label class="sr-only" for="sq">Search</label>
      <input id="sq" class="field" :value="qv('q')" placeholder="Search products or ingredients…" @input="set({ q: $event.target.value })" />
      <label class="sr-only" for="ss">Sort</label>
      <select id="ss" class="field" :value="qv('sort')" @change="set({ sort: $event.target.value })">
        <option value="">Featured</option><option value="low">Price: low → high</option><option value="high">Price: high → low</option><option value="rating">Top rated</option>
      </select>
    </div>
    <div class="chips" role="group" aria-label="Category">
      <button :class="{ on: !qv('category') }" @click="set({ category: '' })">All</button>
      <button v-for="c in categories" :key="c" :class="{ on: qv('category') === c }" @click="set({ category: c })">{{ c }}</button>
      <button :class="{ on: qv('sale') === '1' }" @click="set({ sale: qv('sale') === '1' ? '' : '1' })">On sale</button>
    </div>
    <p class="muted count" aria-live="polite">{{ list.length }} product{{ list.length === 1 ? "" : "s" }}</p>
    <TransitionGroup v-if="list.length" name="grid" tag="div" class="grid cols-4">
      <ProductCard v-for="p in list" :key="p.id" :product="p" />
    </TransitionGroup>
    <div v-else class="empty center"><h2>No products found</h2><p class="muted">Try another search or clear the filters.</p><button class="btn" @click="router.replace({ query: {} })">Clear filters</button></div>
  </div>
</template>
<style scoped lang="scss">
.bar { display: flex; gap: 12px; flex-wrap: wrap; input { flex: 1 1 260px; } select { flex: 0 0 200px; } }
.chips { display: flex; gap: 8px; flex-wrap: wrap; margin: 18px 0; button { border: 1px solid var(--line); border-radius: 30px; padding: 7px 16px; font-size: 14px; transition: all .3s; &.on, &:hover { background: var(--ink); color: #fff; border-color: var(--ink); } } }
.count { margin-bottom: 22px; font-size: 14px; }
.empty { padding: 80px 0; h2 { font-size: 2rem; } .btn { margin-top: 18px; } }
.grid-enter-active, .grid-leave-active { transition: all .45s var(--ease); } .grid-enter-from, .grid-leave-to { opacity: 0; transform: scale(.94); } .grid-leave-active { position: absolute; }
</style>
