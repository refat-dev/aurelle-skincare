<script setup>
/** Newsletter form → POST /api/newsletter with loading / success / error states. */
import { ref } from "vue";
import { postJSON } from "@/stores/shop";
const email = ref(""), state = ref("idle"), msg = ref("");
async function submit() {
  state.value = "loading";
  try { msg.value = (await postJSON("/api/newsletter", { email: email.value })).message; state.value = "ok"; email.value = ""; }
  catch (e) { msg.value = e.message; state.value = "err"; }
}
</script>
<template>
  <form class="nl" @submit.prevent="submit" novalidate>
    <label for="nl-email" class="sr-only">Email address</label>
    <div class="row"><input id="nl-email" v-model="email" type="email" class="field" placeholder="email@example.com" required /><button class="btn" :disabled="state === 'loading'">{{ state === "loading" ? "…" : "Subscribe" }}</button></div>
    <p class="form-msg" :class="state" role="status">{{ msg }}</p>
  </form>
</template>
<style scoped>.row { display: flex; } .row .field { border-radius: 6px 0 0 6px; } .row .btn { border-radius: 0 6px 6px 0; }</style>
