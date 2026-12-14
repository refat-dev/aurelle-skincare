<script setup>
/** Inner-page title banner with breadcrumb. */
import { RouterLink } from "vue-router";
defineProps({ title: String, crumb: String, intro: String });
</script>
<template>
  <section class="pb"><div class="container center">
    <nav aria-label="Breadcrumb" class="bc"><RouterLink to="/">Home</RouterLink> / <span aria-current="page">{{ crumb || title }}</span></nav>
    <h1 v-split class="title title-dot">{{ title }}</h1>
    <p v-if="intro" class="muted intro">{{ intro }}</p>
  </div></section>
</template>
<style scoped>
.pb { background: linear-gradient(180deg, var(--blush), var(--bg)); padding: 72px 0 56px; margin-bottom: 40px; }
.bc { font-size: 13px; color: var(--muted); margin-bottom: 14px; } .bc a:hover { color: var(--coral); }
.intro { max-width: 560px; margin: 14px auto 0; }
</style>
