<script setup>
import { RouterLink } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import ProductArt from "@/components/ProductArt.vue";
const values = [["Clean by design", "No parabens, sulphates, mineral oil or synthetic fragrance — ever."], ["Fully transparent", "Every ingredient and its percentage is published on the product page."], ["Kind to the planet", "Refillable glass, recycled cartons and carbon-neutral shipping."]];
</script>
<template>
  <PageBanner title="Our Story" intro="Founded in Paris in 2020 by a chemist and a facialist who believed effective skincare could also be gentle and honest." />
  <section class="container feat">
    <div v-clip class="art"><div v-parallax="0.1"><ProductArt vessel="jar" color="#C9A47A" /></div></div>
    <div v-reveal><h2>Skincare that respects your skin<span style="color:var(--coral)">.</span></h2>
      <p class="muted">Aurelle started in a tiny lab above a flower shop in the Marais. Today our formulas are made in small batches in Grasse, using botanicals sourced from growers we know by name.</p>
      <p class="muted" style="margin-top:12px">We formulate slowly, test on real people with real skin concerns and only launch what we'd use ourselves.</p></div>
  </section>
  <section class="section container"><div v-reveal:stagger class="grid cols-3">
    <div v-for="[t, d] in values" :key="t" class="val"><h3>{{ t }}</h3><p class="muted">{{ d }}</p></div></div>
    <div class="center" style="margin-top:44px"><RouterLink to="/shop" class="btn">Explore the collection</RouterLink></div>
  </section>
</template>
<style scoped lang="scss">
.feat { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; h2 { font-size: clamp(2rem, 3.5vw, 3rem); margin-bottom: 16px; } }
.art { background: var(--blush); border-radius: var(--radius); aspect-ratio: 4/3; display: grid; place-items: center; overflow: hidden; svg { width: 240px; } }
.val { background: #fff; border-radius: var(--radius); padding: 34px; transition: transform .4s var(--ease); &:hover { transform: translateY(-6px); } h3 { font-size: 1.7rem; margin-bottom: 10px; } }
@media (max-width: 860px) { .feat { grid-template-columns: 1fr; } }
</style>
