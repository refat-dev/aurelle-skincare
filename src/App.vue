<script setup>
/** Root layout: header, routed page with transition, footer, bag drawer, toast. */
import { RouterView } from "vue-router";
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import CartDrawer from "./components/CartDrawer.vue";
import { useShop } from "./stores/shop";
import { refreshScroll } from "./motion";
const shop = useShop();
</script>
<template>
  <a href="#main" class="sr-only">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in" @after-enter="refreshScroll">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
  <CartDrawer />
  <Transition name="toast"><p v-if="shop.toast" class="toast" role="status">{{ shop.toast }}</p></Transition>
</template>
<style lang="scss">
main { min-height: 60vh; }
.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 99; background: var(--ink); color: #fff; padding: 12px 22px; border-radius: 30px; font-size: 14px; }
.toast-enter-active, .toast-leave-active { transition: all .4s var(--ease); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 20px); }
</style>
