<script setup>
/** Order confirmation. */
import { RouterLink, useRoute } from "vue-router";
import { money } from "@/data/products";
const route = useRoute();
</script>
<template>
  <section class="container center ok">
    <div class="tick" aria-hidden>✓</div>
    <h1 class="title">Thank you!</h1>
    <p class="muted">Order <b>{{ route.params.id }}</b> is confirmed<span v-if="route.query.total"> — total {{ money(Number(route.query.total)) }}</span>.</p>
    <p class="muted">You'll receive a confirmation email shortly.</p>
    <div class="row"><RouterLink to="/shop" class="btn">Keep shopping</RouterLink><RouterLink to="/account" class="btn ghost">View my orders</RouterLink></div>
  </section>
</template>
<style scoped>
.ok { padding: 100px 0; } .row { display: flex; gap: 12px; justify-content: center; margin-top: 28px; flex-wrap: wrap; }
.tick { width: 90px; height: 90px; border-radius: 50%; background: var(--coral); color: #fff; display: grid; place-items: center; font-size: 42px; margin: 0 auto 24px; animation: pop .8s var(--ease) both; }
@keyframes pop { from { transform: scale(0) rotate(-90deg); } }
</style>
