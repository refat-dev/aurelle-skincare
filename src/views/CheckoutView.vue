<script setup>
/** Checkout → POST /api/orders (server re-prices everything). Pre-fills from the signed-in account. */
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import PageBanner from "@/components/PageBanner.vue";
import { useShop, postJSON } from "@/stores/shop";
import { money } from "@/data/products";
const shop = useShop(), router = useRouter();
const f = reactive({ name: shop.user?.name || "", email: shop.user?.email || "", address: "", city: "", zip: "" });
const errors = ref({}), state = ref("idle"), msg = ref("");
const labels = { name: "Full name", email: "Email", address: "Address", city: "City", zip: "Postcode" };
async function submit() {
  errors.value = Object.fromEntries(Object.entries(f).filter(([, v]) => !v.trim()).map(([k]) => [k, `${labels[k]} is required`]));
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) errors.value.email = "Enter a valid email";
  if (Object.keys(errors.value).length) return;
  state.value = "loading";
  try {
    const { order } = await postJSON("/api/orders", { customer: f, items: shop.lines.map((l) => ({ id: l.id, qty: l.qty, name: l.product.name, price: l.product.price })), shippingCost: shop.shipping });
    shop.clear(); router.push(`/order/${order.id}?total=${order.total}`);
  } catch (e) { state.value = "err"; msg.value = e.message; }
}
</script>
<template>
  <PageBanner title="Checkout" />
  <div class="container">
    <div v-if="!shop.lines.length" class="center" style="padding:40px 0"><p>Your bag is empty.</p><RouterLink to="/shop" class="btn" style="margin-top:14px">Shop now</RouterLink></div>
    <form v-else class="wrap" novalidate @submit.prevent="submit">
      <fieldset><legend>Shipping details</legend>
        <p v-if="!shop.user" class="muted small">Have an account? <RouterLink to="/login?next=/checkout" class="lnk">Sign in</RouterLink> to save this order to your history.</p>
        <div class="fields">
          <div v-for="(l, k) in labels" :key="k" :class="{ wide: k === 'address' }">
            <label class="lbl" :for="`co-${k}`">{{ l }} *</label>
            <input :id="`co-${k}`" v-model="f[k]" class="field" :class="{ invalid: errors[k] }" :type="k === 'email' ? 'email' : 'text'" :aria-invalid="!!errors[k]" />
            <p v-if="errors[k]" class="form-msg err">{{ errors[k] }}</p>
          </div>
        </div>
        <p class="muted small">Payment is collected on delivery in this build. See README to connect Stripe.</p>
      </fieldset>
      <aside class="sum"><h2>Order</h2>
        <p v-for="l in shop.lines" :key="l.id"><span>{{ l.product.name }} × {{ l.qty }}</span><span>{{ money(l.qty * l.product.price) }}</span></p>
        <p><span>Shipping</span><span>{{ shop.shipping ? money(shop.shipping) : "Free" }}</span></p>
        <p class="tot"><span>Total</span><span>{{ money(shop.subtotal + shop.shipping) }}</span></p>
        <button class="btn block" :disabled="state === 'loading'">{{ state === "loading" ? "Placing order…" : "Place order" }}</button>
        <p class="form-msg err" role="alert">{{ msg }}</p></aside>
    </form>
  </div>
</template>
<style scoped lang="scss">
.wrap { display: grid; grid-template-columns: 1fr 380px; gap: 40px; align-items: start; }
fieldset { border: 0; padding: 0; margin: 0; legend { font: 600 2rem var(--serif); margin-bottom: 12px; } }
.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 18px 0; .wide { grid-column: 1 / -1; } }
.small { font-size: 13px; } .lnk { color: var(--coral); text-decoration: underline; }
.sum { background: #fff; border-radius: var(--radius); padding: 28px; h2 { font-size: 1.8rem; margin-bottom: 14px; } p { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 8px; font-size: 14px; } .tot { font-weight: 600; font-size: 16px; border-top: 1px solid var(--line); padding-top: 12px; margin-bottom: 18px; } }
@media (max-width: 860px) { .wrap, .fields { grid-template-columns: 1fr; } }
</style>
