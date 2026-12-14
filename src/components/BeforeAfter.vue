<script setup>
/**
 * Before / after comparison slider (Minimalin "Flawless Finish" block).
 * Drag with mouse/touch or use the arrow keys (it's a real slider).
 * The "before" side shows uneven tone + texture, "after" is smooth.
 */
import { ref } from "vue";
const pos = ref(50);
const box = ref(null);
const set = (clientX) => { const r = box.value.getBoundingClientRect(); pos.value = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)); };
const down = (e) => { box.value.setPointerCapture(e.pointerId); set(e.clientX); };
const move = (e) => { if (e.buttons || e.pointerType === "touch") set(e.clientX); };
const key = (e) => { if (e.key === "ArrowLeft") pos.value = Math.max(0, pos.value - 5); if (e.key === "ArrowRight") pos.value = Math.min(100, pos.value + 5); };
</script>
<template>
  <div ref="box" class="ba" @pointerdown="down" @pointermove="move">
    <!-- AFTER (full) -->
    <svg class="layer" viewBox="0 0 400 300" aria-hidden><defs><radialGradient id="sk"><stop offset="0" stop-color="#F1CDB5" /><stop offset="1" stop-color="#D9A88A" /></radialGradient></defs>
      <rect width="400" height="300" fill="url(#sk)" /><ellipse cx="200" cy="320" rx="260" ry="200" fill="#fff" opacity=".08" /><text x="370" y="280" text-anchor="end" font-size="14" fill="#2b211d" opacity=".55">AFTER</text></svg>
    <!-- BEFORE (clipped) -->
    <svg class="layer" viewBox="0 0 400 300" aria-hidden :style="{ clipPath: `inset(0 ${100 - pos}% 0 0)` }">
      <rect width="400" height="300" fill="#D7A486" />
      <g fill="#B8735A" opacity=".5"><circle v-for="i in 70" :key="i" :cx="(i * 53) % 400" :cy="(i * 97) % 300" :r="2 + (i % 5)" /></g>
      <g fill="#C9826A" opacity=".35"><ellipse cx="110" cy="120" rx="60" ry="34" /><ellipse cx="290" cy="170" rx="70" ry="30" /></g>
      <text x="20" y="280" font-size="14" fill="#2b211d" opacity=".6">BEFORE</text></svg>
    <div class="handle" :style="{ left: pos + '%' }" role="slider" tabindex="0" aria-label="Compare before and after" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(pos)" @keydown="key"><span>◂ ▸</span></div>
  </div>
</template>
<style scoped lang="scss">
.ba { position: relative; aspect-ratio: 4/3; border-radius: var(--radius); overflow: hidden; cursor: ew-resize; touch-action: pan-y; user-select: none; }
.layer { position: absolute; inset: 0; width: 100%; height: 100%; }
.handle { position: absolute; top: 0; bottom: 0; width: 2px; background: #fff; transform: translateX(-1px);
  span { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,.85); display: grid; place-items: center; font-size: 12px; box-shadow: 0 6px 20px rgba(0,0,0,.15); } }
</style>
