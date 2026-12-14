<script setup>
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import { posts, fmtDate } from "@/data/content";
import Photo from "@/components/Photo.vue";
import { postPhotos } from "@/data/images.js";
const route = useRoute();
const tags = [...new Set(posts.map((p) => p.tag))];
const list = computed(() => (route.query.tag ? posts.filter((p) => p.tag === route.query.tag) : posts));
</script>
<template>
  <PageBanner title="Journal" intro="Ingredient deep-dives, routines and seasonal skin notes from our advisors." />
  <div class="container">
    <div class="chips"><RouterLink to="/journal" :class="{ on: !route.query.tag }">All</RouterLink><RouterLink v-for="t in tags" :key="t" :to="{ query: { tag: t } }" :class="{ on: route.query.tag === t }">{{ t }}</RouterLink></div>
    <div v-reveal:stagger class="grid cols-2">
      <RouterLink v-for="p in list" :key="p.slug" :to="`/journal/${p.slug}`" class="post">
        <div class="img" :style="{ background: p.tint }"><Photo :img="postPhotos[p.slug]" :w="900" :ratio="0.5625" /><span class="tag">{{ p.tag }}</span></div>
        <p class="muted small">{{ fmtDate(p.date) }}</p><h2>{{ p.title }}</h2><p class="muted">{{ p.excerpt }}</p>
      </RouterLink>
    </div>
  </div>
</template>
<style scoped lang="scss">
.chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 30px; a { border: 1px solid var(--line); border-radius: 30px; padding: 6px 16px; font-size: 14px; &.on { background: var(--ink); color: #fff; } } }
.post { display: block; .img { aspect-ratio: 16/9; border-radius: var(--radius); position: relative; overflow: hidden; transition: transform .6s var(--ease); } &:hover .img { transform: scale(.98); } h2 { font-size: 1.9rem; margin: 6px 0; } &:hover h2 { color: var(--coral); } }
.tag { position: absolute; top: 14px; left: 14px; background: #fff; padding: 3px 10px; border-radius: 20px; font-size: 12px; } .small { font-size: 13px; margin-top: 14px; }
</style>
