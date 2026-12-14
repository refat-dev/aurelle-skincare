<script setup>
/**
 * Photo — responsive Unsplash image (see src/data/images.js).
 * Fills its parent with object-fit: cover; lazy-loads unless `priority`.
 */
import { computed } from "vue";
import { photoUrl } from "@/data/images.js";

const props = defineProps({
  img: { type: Object, required: true },
  w: { type: Number, default: 800 },
  ratio: { type: Number, default: 0 },          // height / width (0 = natural)
  sizes: { type: String, default: "(max-width: 760px) 100vw, 50vw" },
  priority: { type: Boolean, default: false },
});
const h = (x) => (props.ratio ? Math.round(x * props.ratio) : undefined);
const src = computed(() => photoUrl(props.img, props.w, h(props.w)));
const srcset = computed(() => [props.w / 2, props.w, props.w * 2].map((x) => `${photoUrl(props.img, Math.round(x), h(x))} ${Math.round(x)}w`).join(", "));
</script>

<template>
  <img class="photo" :src="src" :srcset="srcset" :sizes="sizes" :alt="img.alt" :loading="priority ? 'eager' : 'lazy'" decoding="async" />
</template>

<style scoped>
.photo { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
