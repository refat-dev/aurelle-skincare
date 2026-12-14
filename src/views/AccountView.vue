<script setup>
/** Account dashboard: profile + order history from GET /api/orders. */
import { onMounted, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import { useShop } from "@/stores/shop";
import { money } from "@/data/products";
const shop = useShop(), router = useRouter();
const orders = ref(null), err = ref("");
onMounted(async () => {
  try { const r = await fetch("/api/orders"); const j = await r.json(); if (!r.ok) throw new Error(j.error); orders.value = j.orders; }
  catch (e) { err.value = e.message; }
});
const out = async () => { await shop.logout(); router.push("/"); };
</script>
<template>
  <PageBanner title="My account" />
  <div class="container acc">
    <aside><h2>{{ shop.user?.name }}</h2><p class="muted">{{ shop.user?.email }}</p><button class="btn ghost" @click="out">Sign out</button></aside>
    <section><h2>Order history</h2>
      <p v-if="err" class="form-msg err">{{ err }}</p>
      <p v-else-if="!orders" class="muted">Loading orders…</p>
      <p v-else-if="!orders.length" class="muted">No orders yet. <RouterLink to="/shop" style="color:var(--coral)">Start shopping →</RouterLink></p>
      <ul v-else><li v-for="o in orders" :key="o.id"><div><b>{{ o.id }}</b><p class="muted">{{ new Date(o.createdAt).toLocaleDateString() }} · {{ o.lines.length }} item(s)</p></div><span class="st">{{ o.status }}</span><b>{{ money(o.total) }}</b></li></ul>
    </section>
  </div>
</template>
<style scoped lang="scss">
.acc { display: grid; grid-template-columns: 280px 1fr; gap: 40px; h2 { font-size: 1.9rem; margin-bottom: 10px; } aside .btn { margin-top: 18px; } }
ul { list-style: none; padding: 0; li { display: grid; grid-template-columns: 1fr auto auto; gap: 20px; align-items: center; background: #fff; border-radius: 14px; padding: 16px 20px; margin-bottom: 10px; } }
.st { background: var(--blush); padding: 3px 10px; border-radius: 20px; font-size: 12px; }
@media (max-width: 760px) { .acc { grid-template-columns: 1fr; } }
</style>
