<script setup>
/** Contact form → POST /api/contact (with honeypot). */
import { reactive, ref } from "vue";
import PageBanner from "@/components/PageBanner.vue";
import { postJSON } from "@/stores/shop";
const f = reactive({ name: "", email: "", topic: "Product advice", message: "", website: "" });
const state = ref("idle"), msg = ref("");
async function submit(e) {
  if (!e.target.checkValidity()) { e.target.reportValidity(); return; }
  state.value = "loading";
  try { msg.value = (await postJSON("/api/contact", f)).message; state.value = "ok"; Object.assign(f, { name: "", email: "", message: "" }); }
  catch (err) { msg.value = err.message; state.value = "err"; }
}
</script>
<template>
  <PageBanner title="Contact" intro="Questions about your routine or an order? Our skin advisors reply within 24 hours." />
  <div class="container wrap">
    <div v-reveal:stagger class="info">
      <div><h3>Visit</h3><p class="muted">27 Rue des Fleurs, 75003 Paris</p></div>
      <div><h3>Call</h3><p class="muted"><a href="tel:+12345678900">+1 234 567 8900</a> · Mon–Fri 9–18</p></div>
      <div><h3>Email</h3><p class="muted"><a href="mailto:care@aurelle.co">care@aurelle.co</a></p></div>
    </div>
    <form class="card" novalidate @submit.prevent="submit">
      <div class="two"><div><label class="lbl" for="c-n">Name *</label><input id="c-n" v-model="f.name" class="field" required minlength="2" /></div>
        <div><label class="lbl" for="c-e">Email *</label><input id="c-e" v-model="f.email" class="field" type="email" required /></div></div>
      <div><label class="lbl" for="c-t">Topic</label><select id="c-t" v-model="f.topic" class="field"><option>Product advice</option><option>Order help</option><option>Returns</option><option>Wholesale</option></select></div>
      <div><label class="lbl" for="c-m">Message *</label><textarea id="c-m" v-model="f.message" class="field" rows="6" required minlength="10" /></div>
      <input v-model="f.website" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <button class="btn" :disabled="state === 'loading'">{{ state === "loading" ? "Sending…" : "Send message" }}</button>
      <p class="form-msg" :class="state" role="status">{{ msg }}</p>
    </form>
  </div>
</template>
<style scoped lang="scss">
.wrap { display: grid; grid-template-columns: 1fr 1.6fr; gap: 50px; }
.info { display: grid; gap: 26px; align-content: start; h3 { font-size: 1.6rem; } }
.card { background: #fff; border-radius: var(--radius); padding: 36px; display: grid; gap: 16px; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 860px) { .wrap, .two { grid-template-columns: 1fr; } }
</style>
