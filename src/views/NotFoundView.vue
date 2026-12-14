<script setup>
import { RouterLink } from "vue-router";
import ProductArt from "@/components/ProductArt.vue";
</script>
<template>
  <section class="container center nf">
    <div class="float"><ProductArt vessel="mist" color="#E7A1B0" /></div>
    <h1 class="title">404 — Page not found</h1><p class="muted">The page you're looking for has evaporated like a facial mist.</p>
    <RouterLink to="/" class="btn" style="margin-top:22px">Back to home</RouterLink>
  </section>
</template>
<style scoped>.nf { padding: 80px 0; } .float { width: 160px; margin: 0 auto 20px; animation: fl 4s ease-in-out infinite; } @keyframes fl { 50% { transform: translateY(-12px) rotate(4deg); } }</style>
