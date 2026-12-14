<script setup>
/** Sign in / create account (same view, switches on route name). Redirects to ?next after success. */
import { computed, reactive, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useShop, postJSON } from "@/stores/shop";
const route = useRoute(), router = useRouter(), shop = useShop();
const isReg = computed(() => route.name === "register");
const f = reactive({ name: "", email: "", password: "" });
const state = ref("idle"), msg = ref("");
async function submit() {
  state.value = "loading"; msg.value = "";
  try {
    const { user } = await postJSON(isReg.value ? "/api/auth/register" : "/api/auth/login", f);
    shop.user = user; shop.userLoaded = true; shop.notify(`Welcome${isReg.value ? "" : " back"}, ${user.name.split(" ")[0]}!`);
    router.push(route.query.next?.toString() || "/account");
  } catch (e) { state.value = "err"; msg.value = e.message; }
}
</script>
<template>
  <section class="container auth">
    <div v-reveal class="card">
      <h1>{{ isReg ? "Create account" : "Welcome back" }}<span style="color:var(--coral)">.</span></h1>
      <p class="muted">{{ isReg ? "Track orders and save your favourites." : "Sign in to see your orders." }}</p>
      <form novalidate @submit.prevent="submit">
        <div v-if="isReg"><label class="lbl" for="a-name">Name</label><input id="a-name" v-model="f.name" class="field" autocomplete="name" required /></div>
        <div><label class="lbl" for="a-email">Email</label><input id="a-email" v-model="f.email" type="email" class="field" autocomplete="email" required /></div>
        <div><label class="lbl" for="a-pw">Password</label><input id="a-pw" v-model="f.password" type="password" class="field" :autocomplete="isReg ? 'new-password' : 'current-password'" minlength="8" required />
          <small v-if="isReg" class="muted">At least 8 characters.</small></div>
        <button class="btn block" :disabled="state === 'loading'">{{ state === "loading" ? "Please wait…" : isReg ? "Create account" : "Sign in" }}</button>
        <p class="form-msg err" role="alert">{{ msg }}</p>
      </form>
      <p class="sw">{{ isReg ? "Already have an account?" : "New to Aurelle?" }} <RouterLink :to="{ path: isReg ? '/login' : '/register', query: route.query }">{{ isReg ? "Sign in" : "Create one" }}</RouterLink></p>
    </div>
  </section>
</template>
<style scoped lang="scss">
.auth { display: grid; place-items: center; padding: 80px 0; }
.card { width: min(440px, 100%); background: #fff; border-radius: var(--radius); padding: 40px; h1 { font-size: 2.6rem; } form { display: grid; gap: 16px; margin-top: 24px; } }
.sw { margin-top: 18px; font-size: 14px; a { color: var(--coral); text-decoration: underline; } }
</style>
