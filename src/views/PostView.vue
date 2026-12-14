<script setup>
import { computed, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import NotFoundView from "./NotFoundView.vue";
import { posts, fmtDate } from "@/data/content";
import Photo from "@/components/Photo.vue";
import { postPhotos } from "@/data/images.js";
const route = useRoute();
const post = computed(() => posts.find((p) => p.slug === route.params.slug));
watch(post, (p) => p && (document.title = `${p.title} · Aurelle`), { immediate: true });
</script>
<template>
  <NotFoundView v-if="!post" />
  <article v-else class="container art">
    <p class="eyebrow center">{{ post.tag }} · {{ fmtDate(post.date) }}</p>
    <h1 v-split class="title">{{ post.title }}</h1>
    <div v-clip class="hero" :style="{ background: post.tint }"><Photo :img="postPhotos[post.slug]" :w="1400" :ratio="0.38" priority sizes="100vw" /></div>
    <div class="body"><p class="lead">{{ post.excerpt }}</p>
      <template v-for="(b, k) in post.body" :key="k"><h2 v-if="b.startsWith('## ')">{{ b.slice(3) }}</h2><p v-else>{{ b }}</p></template>
      <RouterLink to="/journal" class="btn ghost" style="margin-top:30px">← All articles</RouterLink></div>
  </article>
</template>
<style scoped lang="scss">
.art { padding-top: 60px; } .eyebrow { margin-bottom: 14px; }
.hero { aspect-ratio: 21/8; border-radius: var(--radius); margin: 40px 0; overflow: hidden; }
.body { max-width: 680px; margin: auto; font-size: 17px; p { margin-bottom: 16px; } h2 { font-size: 2rem; margin: 30px 0 10px; } .lead { font: 500 1.5rem/1.5 var(--serif); } }
</style>
