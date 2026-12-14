<script setup>
/**
 * ProductArt — original SVG packaging illustrations
 * (dropper bottle, cream jar, pump, tube, mist). Colour-driven,
 * so every product gets a unique-looking still life with no
 * stock-photo licensing.
 */
defineProps({ vessel: { type: String, default: "dropper" }, color: { type: String, default: "#E9876F" }, label: { type: String, default: "AURELLE" }, deco: { type: Boolean, default: true } });
</script>

<template>
  <svg viewBox="0 0 200 240" role="img" :aria-label="`${label} ${vessel}`">
    <defs>
      <linearGradient :id="`sh-${vessel}-${color.slice(1)}`" x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".45" /><stop offset=".35" stop-color="#fff" stop-opacity="0" />
        <stop offset=".85" stop-color="#000" stop-opacity=".12" /><stop offset="1" stop-color="#000" stop-opacity=".2" />
      </linearGradient>
    </defs>
    <g v-if="deco" opacity=".9">
      <ellipse cx="100" cy="226" rx="74" ry="9" fill="#000" opacity=".08" />
      <circle cx="160" cy="58" r="22" :fill="color" opacity=".18" />
      <path d="M28 200c10-26 30-30 36-8" stroke="#7FB5A0" stroke-width="3" fill="none" stroke-linecap="round" />
      <ellipse cx="36" cy="190" rx="9" ry="16" fill="#7FB5A0" opacity=".6" transform="rotate(-30 36 190)" />
    </g>
    <!-- Dropper bottle -->
    <g v-if="vessel === 'dropper'">
      <rect x="86" y="20" width="28" height="42" rx="12" fill="#2b211d" />
      <rect x="80" y="58" width="40" height="22" rx="4" fill="#d8c2a0" />
      <rect x="58" y="78" width="84" height="146" rx="18" :fill="color" />
      <rect x="58" y="78" width="84" height="146" rx="18" :fill="`url(#sh-${vessel}-${color.slice(1)})`" />
      <rect x="70" y="128" width="60" height="58" rx="4" fill="#fff" opacity=".9" />
    </g>
    <!-- Cream jar -->
    <g v-else-if="vessel === 'jar'">
      <rect x="44" y="104" width="112" height="34" rx="10" fill="#d8c2a0" />
      <rect x="40" y="134" width="120" height="90" rx="20" :fill="color" />
      <rect x="40" y="134" width="120" height="90" rx="20" :fill="`url(#sh-${vessel}-${color.slice(1)})`" />
      <rect x="62" y="160" width="76" height="40" rx="4" fill="#fff" opacity=".9" />
    </g>
    <!-- Pump bottle -->
    <g v-else-if="vessel === 'pump'">
      <path d="M96 22h44v10h-30v16h-14z" fill="#2b211d" />
      <rect x="88" y="46" width="24" height="26" rx="3" fill="#d8c2a0" />
      <rect x="62" y="70" width="76" height="154" rx="14" :fill="color" />
      <rect x="62" y="70" width="76" height="154" rx="14" :fill="`url(#sh-${vessel}-${color.slice(1)})`" />
      <rect x="72" y="124" width="56" height="62" rx="4" fill="#fff" opacity=".9" />
    </g>
    <!-- Squeeze tube -->
    <g v-else-if="vessel === 'tube'">
      <path d="M66 30h68l-8 150H74z" :fill="color" />
      <path d="M66 30h68l-8 150H74z" :fill="`url(#sh-${vessel}-${color.slice(1)})`" />
      <rect x="62" y="22" width="76" height="12" rx="2" :fill="color" opacity=".75" />
      <rect x="72" y="178" width="56" height="46" rx="8" fill="#2b211d" />
      <rect x="80" y="76" width="40" height="64" rx="3" fill="#fff" opacity=".9" />
    </g>
    <!-- Mist spray -->
    <g v-else>
      <rect x="88" y="18" width="24" height="30" rx="8" fill="#d8c2a0" />
      <rect x="84" y="44" width="32" height="12" fill="#2b211d" />
      <rect x="66" y="56" width="68" height="168" rx="30" :fill="color" />
      <rect x="66" y="56" width="68" height="168" rx="30" :fill="`url(#sh-${vessel}-${color.slice(1)})`" />
      <rect x="76" y="120" width="48" height="60" rx="4" fill="#fff" opacity=".9" />
    </g>
    <text x="100" :y="{ jar: 178, tube: 104, pump: 152, mist: 150 }[vessel] ?? 156" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="11" font-weight="600" letter-spacing="2" fill="#2b211d">AURELLE</text>
  </svg>
</template>
