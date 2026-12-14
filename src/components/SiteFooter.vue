<script setup>
/** Footer (Minimalin layout): about · centred logo + contact · newsletter; payment icons; legal bar. */
import { RouterLink } from "vue-router";
import NewsletterForm from "./NewsletterForm.vue";
</script>
<template>
  <footer class="ft">
    <div class="container cols">
      <div>
        <h3>About us<span class="dot">.</span></h3>
        <p class="muted">Aurelle is an independent skincare studio making clean, botanical formulas with honest, fully disclosed ingredient lists.</p>
        <nav class="links" aria-label="Footer"><RouterLink to="/shop">Shop</RouterLink><RouterLink to="/about">Our story</RouterLink><RouterLink to="/journal">Journal</RouterLink><RouterLink to="/faq">FAQ</RouterLink><RouterLink to="/contact">Contact</RouterLink></nav>
      </div>
      <div class="center mid">
        <RouterLink to="/" class="logo">Aurel<em>le</em></RouterLink>
        <p class="muted">27 Rue des Fleurs, 75003 Paris, France</p>
        <p><a href="tel:+12345678900">+1 234 567 8900</a></p>
        <p><a href="mailto:care@aurelle.co">care@aurelle.co</a></p>
        <p class="pay-t">Guaranteed safe checkout</p>
        <div class="pay"><span v-for="p in ['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay']" :key="p">{{ p }}</span></div>
      </div>
      <div>
        <h3>Newsletter<span class="dot">.</span></h3>
        <p class="muted">Skin notes, early access and member-only offers. No spam, ever.</p>
        <NewsletterForm />
      </div>
    </div>
    <div class="bar container"><p>© {{ new Date().getFullYear() }} <b>Aurelle</b>. All rights reserved.</p><nav aria-label="Legal"><RouterLink to="/faq">Shipping</RouterLink><RouterLink to="/faq">Returns</RouterLink><RouterLink to="/contact">Privacy</RouterLink></nav></div>
  </footer>
</template>
<style scoped lang="scss">
.ft { background: var(--grey); margin-top: 40px; padding-top: 72px; }
.cols { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 48px; h3 { font-size: 1.8rem; margin-bottom: 14px; } p { margin-bottom: 8px; } }
.dot { color: var(--coral); }
.logo { font: 600 40px var(--serif); display: inline-block; margin-bottom: 12px; em { color: var(--coral); font-style: normal; } }
.links { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 14px; a:hover { color: var(--coral); } }
.pay-t { font: 600 1.2rem var(--serif); margin-top: 16px; }
.pay { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; span { background: #fff; border: 1px solid var(--line); border-radius: 4px; padding: 3px 8px; font-size: 11px; font-weight: 600; } }
.bar { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; border-top: 1px solid #ddd3cc; margin-top: 56px; padding-block: 22px; font-size: 13px; nav { display: flex; gap: 20px; } a:hover { color: var(--coral); } }
@media (max-width: 860px) { .cols { grid-template-columns: 1fr; } }
</style>
