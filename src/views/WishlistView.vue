<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import ProductCard from "@/components/ProductCard.vue";
import { useShop } from "@/stores/shop";
import { products } from "@/data/products";
const shop = useShop();
const items = computed(() => products.filter((p) => shop.wishlist.includes(p.id)));
</script>
<template>
  <PageBanner title="Wishlist" />
  <div class="container">
    <div v-if="!items.length" class="center" style="padding:40px 0"><h2 style="font-size:2rem">Nothing saved yet</h2><p class="muted">Tap ♡ on any product to save it.</p><RouterLink to="/shop" class="btn" style="margin-top:18px">Discover products</RouterLink></div>
    <div v-else class="grid cols-4"><ProductCard v-for="p in items" :key="p.id" :product="p" /></div>
  </div>
</template>
