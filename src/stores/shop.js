/**
 * Pinia store: bag, wishlist, signed-in user, toasts.
 * Bag + wishlist persist to localStorage.
 */
import { defineStore } from "pinia";
import { products } from "@/data/products";

const KEY = "aurelle:v1";
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();

export const FREE_SHIPPING = 60;

export const useShop = defineStore("shop", {
  state: () => ({
    bag: saved.bag || [],          // [{ id, qty }]
    wishlist: saved.wishlist || [], // [id]
    user: null, userLoaded: false,
    drawer: false,
    toast: "",
  }),
  getters: {
    lines: (s) => s.bag.map((l) => ({ ...l, product: products.find((p) => p.id === l.id) })).filter((l) => l.product),
    count() { return this.lines.reduce((n, l) => n + l.qty, 0); },
    subtotal() { return this.lines.reduce((n, l) => n + l.qty * l.product.price, 0); },
    shipping() { return this.subtotal >= FREE_SHIPPING || !this.subtotal ? 0 : 6; },
  },
  actions: {
    persist() { try { localStorage.setItem(KEY, JSON.stringify({ bag: this.bag, wishlist: this.wishlist })); } catch {} },
    notify(msg) { this.toast = msg; clearTimeout(this._t); this._t = setTimeout(() => (this.toast = ""), 2500); },
    add(product, qty = 1) {
      const hit = this.bag.find((l) => l.id === product.id);
      hit ? (hit.qty = Math.min(10, hit.qty + qty)) : this.bag.push({ id: product.id, qty });
      this.persist(); this.drawer = true; this.notify(`${product.name} added to your bag`);
    },
    setQty(id, qty) { const l = this.bag.find((x) => x.id === id); if (l) l.qty = Math.max(1, Math.min(10, qty)); this.persist(); },
    remove(id) { this.bag = this.bag.filter((l) => l.id !== id); this.persist(); },
    clear() { this.bag = []; this.persist(); },
    toggleWish(id) {
      const has = this.wishlist.includes(id);
      this.wishlist = has ? this.wishlist.filter((x) => x !== id) : [...this.wishlist, id];
      this.persist(); this.notify(has ? "Removed from wishlist" : "Saved to wishlist ♡");
    },
    async loadUser(force = false) {
      if (this.userLoaded && !force) return;
      try { this.user = (await (await fetch("/api/auth/me")).json()).user; } catch { this.user = null; }
      this.userLoaded = true;
    },
    async logout() { await fetch("/api/auth/logout", { method: "POST" }); this.user = null; this.notify("Signed out"); },
  },
});

/** Small JSON POST helper used by every form; throws the API's error message. */
export async function postJSON(url, body) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong — please try again.");
  return data;
}
