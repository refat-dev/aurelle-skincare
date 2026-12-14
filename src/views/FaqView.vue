<script setup>
import { ref } from "vue";
import PageBanner from "@/components/PageBanner.vue";
import { faqs } from "@/data/content";
const open = ref(0);
</script>
<template>
  <PageBanner title="FAQ" />
  <div class="container faq">
    <div v-for="(f, k) in faqs" :key="k" class="item">
      <button :aria-expanded="open === k" :aria-controls="`fq-${k}`" @click="open = open === k ? -1 : k"><span>{{ f.q }}</span><i :class="{ on: open === k }">+</i></button>
      <div :id="`fq-${k}`" class="ans" :class="{ on: open === k }"><p class="muted">{{ f.a }}</p></div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.faq { max-width: 820px; } .item { border-bottom: 1px solid var(--line); }
button { width: 100%; display: flex; justify-content: space-between; gap: 20px; padding: 22px 0; text-align: left; font: 600 1.4rem var(--serif); i { font-style: normal; transition: transform .4s var(--ease); &.on { transform: rotate(45deg); color: var(--coral); } } }
.ans { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s var(--ease); > p { overflow: hidden; } &.on { grid-template-rows: 1fr; > p { padding-bottom: 20px; } } }
</style>
