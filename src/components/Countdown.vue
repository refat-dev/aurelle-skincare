<script setup>
/** Live countdown (days/hrs/min/sec) to `hours` from first view; ticks every second. */
import { onMounted, onUnmounted, ref, computed } from "vue";
const props = defineProps({ hours: { type: Number, default: 48 }, dark: Boolean, storageKey: { type: String, default: "" } });
const now = ref(Date.now());
// Deadline is remembered per key so refreshes don't reset the timer.
const key = `aurelle:deal:${props.storageKey || props.hours}`;
let end = Number(localStorage.getItem(key));
if (!end || end < Date.now()) { end = Date.now() + props.hours * 36e5; localStorage.setItem(key, String(end)); }
let t;
onMounted(() => (t = setInterval(() => (now.value = Date.now()), 1000)));
onUnmounted(() => clearInterval(t));
const parts = computed(() => {
  const s = Math.max(0, Math.floor((end - now.value) / 1000));
  return [["Days", Math.floor(s / 86400)], ["Hrs", Math.floor(s / 3600) % 24], ["Min", Math.floor(s / 60) % 60], ["Sec", s % 60]];
});
</script>
<template>
  <div class="cd" :class="{ dark }" role="timer" aria-live="off">
    <div v-for="[l, v] in parts" :key="l" class="cd-cell"><b>{{ String(v).padStart(2, "0") }}</b><span>{{ l }}</span></div>
  </div>
</template>
<style scoped lang="scss">
.cd { display: flex; gap: 6px; }
.cd-cell { flex: 1; background: #fff; border-radius: 6px; padding: 6px 4px; text-align: center; min-width: 46px;
  b { display: block; font: 600 18px/1.1 var(--sans); font-variant-numeric: tabular-nums; } span { font-size: 10px; color: var(--muted); } }
.dark .cd-cell { background: var(--grey); padding: 14px 10px; min-width: 76px; b { font-size: 26px; } }
</style>
