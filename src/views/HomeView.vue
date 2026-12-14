<script setup>
/**
 * Home — follows Minimalin home-4 section order:
 * hero slider → trending products (with countdowns) → alternating
 * feature rows → best-offer countdown → before/after → brand strip →
 * testimonial slider → latest journal → "Follow on Instagram" drift.
 */
import { computed, onMounted, onUnmounted, ref, nextTick } from "vue";
import { RouterLink } from "vue-router";
import gsap from "gsap";
import Photo from "@/components/Photo.vue";
import { productPhotos, sitePhotos, postPhotos } from "@/data/images.js";
import ProductCard from "@/components/ProductCard.vue";
import Countdown from "@/components/Countdown.vue";
import BeforeAfter from "@/components/BeforeAfter.vue";
import { products } from "@/data/products";
import { posts, testimonials, fmtDate } from "@/data/content";
import { reduced } from "@/motion";

/* ---- Hero slider ---- */
const slides = [
  { eyebrow: "Natural Collection", title: "Face Skincare", sub: "Gentle botanicals for dreamy, dewy skin.", p: products[0], bg: "#F6DCD2" },
  { eyebrow: "New Arrival", title: "Vitamin C Glow", sub: "Brighten dullness in just two weeks.", p: products[5], bg: "#FBE8C8" },
  { eyebrow: "Night Ritual", title: "Renew Overnight", sub: "Barrier-loving creams that work while you sleep.", p: products[1], bg: "#E8E4F3" },
];
const i = ref(0);
const hero = ref(null);
let timer;
function show(n) {
  i.value = (n + slides.length) % slides.length;
  if (reduced()) return;
  nextTick(() => {
    const q = gsap.utils.selector(hero.value);
    gsap.fromTo(q(".h-anim"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "expo.out" });
    gsap.fromTo(q(".h-art"), { scale: 0.85, rotate: -8, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.3, ease: "expo.out" });
  });
}
const restart = () => { clearInterval(timer); if (!reduced()) timer = setInterval(() => show(i.value + 1), 6500); };
onMounted(() => { show(0); restart(); });
onUnmounted(() => clearInterval(timer));

/* ---- Feature rows ---- */
const features = [
  { p: products[0], title: "PureRadiance Youth Serum", text: "Experience the age-defying power of PureRadiance. Plant-based bakuchiol and 5% niacinamide visibly smooth fine lines and refine pores, while rosehip oil restores softness.", points: ["Clinically shown to improve texture in 4 weeks", "Safe for sensitive skin and pregnancy"] },
  { p: products[1], title: "Luminance Renewal Face Cream", text: "Rediscover your skin's natural luminance. A cushiony blend of squalane, ceramides and peptides deeply nourishes overnight so you wake up plump, calm and glowing.", points: ["72-hour hydration", "Fragrance-free, non-comedogenic"] },
];

/* ---- Testimonials ---- */
const t = ref(0);
const tNext = (d) => (t.value = (t.value + d + testimonials.length) % testimonials.length);

const brands = ["VOGUE BEAUTY", "ALLURE", "ELLE", "THE CUT", "BYRDIE", "HARPER'S"];
const insta = computed(() => [...products, ...products].slice(0, 16));
</script>

<template>
  <!-- HERO -->
  <section ref="hero" class="hero" :style="{ background: slides[i].bg }" aria-roledescription="carousel" aria-label="Featured">
    <div class="container hero-in">
      <div class="h-art"><div :key="i" class="h-frame"><Photo :img="sitePhotos.hero[i]" :w="700" :ratio="1.2" priority sizes="(max-width: 760px) 80vw, 440px" /></div></div>
      <div class="h-copy" aria-live="polite">
        <p class="h-anim eyebrow">{{ slides[i].eyebrow }}</p>
        <h1 class="h-anim">{{ slides[i].title }}</h1>
        <p class="h-anim muted">{{ slides[i].sub }}</p>
        <RouterLink :to="`/product/${slides[i].p.slug}`" class="h-anim btn">Shop now</RouterLink>
      </div>
    </div>
    <div class="dots" role="tablist">
      <button v-for="(s, k) in slides" :key="k" role="tab" :aria-selected="k === i" :aria-label="`Slide ${k + 1}`" :class="{ on: k === i }" @click="show(k); restart()" />
    </div>
  </section>

  <!-- TRENDING -->
  <section class="section container">
    <h2 v-split class="title title-dot">Trending Products</h2>
    <div v-reveal:stagger class="grid cols-4 mt">
      <ProductCard v-for="p in products.slice(0, 8)" :key="p.id" :product="p" show-timer />
    </div>
    <div class="center mt"><RouterLink to="/shop" class="btn">View all</RouterLink></div>
  </section>

  <!-- FEATURE ROWS -->
  <section class="container feats">
    <div v-for="(f, k) in features" :key="f.title" class="feat" :class="{ rev: k % 2 }">
      <div v-clip class="feat-art" :style="{ background: f.p.tint }"><div v-parallax="0.08"><Photo :img="sitePhotos.features[k]" :w="900" :ratio="0.75" /></div></div>
      <div v-reveal class="feat-copy">
        <h2>{{ f.title }}<span class="dot">.</span></h2>
        <p class="muted">{{ f.text }}</p>
        <ul><li v-for="pt in f.points" :key="pt">{{ pt }}</li></ul>
        <RouterLink :to="`/product/${f.p.slug}`" class="btn">Shop now</RouterLink>
      </div>
    </div>
  </section>

  <!-- BEST OFFER -->
  <section class="section offer">
    <div class="container offer-in">
      <div class="o-art l" v-parallax="0.15"><Photo :img="sitePhotos.offerLeft" :w="440" :ratio="1.3" sizes="220px" /></div>
      <div v-reveal class="center">
        <h2 class="title">Best Offer — Up to 30%</h2>
        <p class="muted">Explore new arrivals and unlock discounts of up to 30% this week only.</p>
        <Countdown dark :hours="72" storage-key="home-offer" class="o-cd" />
        <RouterLink to="/shop?sale=1" class="btn">Shop the sale</RouterLink>
      </div>
      <div class="o-art r" v-parallax="0.25"><Photo :img="sitePhotos.offerRight" :w="440" :ratio="1.3" sizes="220px" /></div>
    </div>
  </section>

  <!-- BEFORE / AFTER -->
  <section class="container feat section">
    <div v-reveal><BeforeAfter /></div>
    <div v-reveal class="feat-copy">
      <h2>Flawless Finish Foundation<span class="dot">.</span></h2>
      <p class="muted">The secret to a seamless complexion: buildable, breathable coverage that blurs texture and evens tone without ever looking like makeup. Drag the slider to compare.</p>
      <ul><li>Seamless coverage</li><li>Long-lasting, 16 hours</li><li>Skin-nourishing hyaluronic acid</li></ul>
      <RouterLink to="/product/flawless-finish-foundation" class="btn">Shop now</RouterLink>
    </div>
  </section>

  <!-- BRANDS -->
  <section class="brands" aria-label="As featured in"><div class="brand-track"><span v-for="(b, k) in [...brands, ...brands]" :key="k">{{ b }}</span></div></section>

  <!-- TESTIMONIALS -->
  <section class="section testi">
    <div class="container center">
      <p class="q-mark" aria-hidden>“</p>
      <Transition name="tq" mode="out-in">
        <blockquote :key="t"><p>{{ testimonials[t].quote }}</p><footer>{{ testimonials[t].name }} <span class="muted">· {{ testimonials[t].role }}</span></footer></blockquote>
      </Transition>
      <div class="t-nav"><button aria-label="Previous review" @click="tNext(-1)">←</button>
        <span v-for="(x, k) in testimonials" :key="k" class="tdot" :class="{ on: k === t }" />
        <button aria-label="Next review" @click="tNext(1)">→</button></div>
    </div>
  </section>

  <!-- JOURNAL -->
  <section class="section container">
    <h2 v-split class="title title-dot">Latest Journal</h2>
    <div v-reveal:stagger class="grid cols-3 mt">
      <RouterLink v-for="p in posts.slice(0, 3)" :key="p.slug" :to="`/journal/${p.slug}`" class="post">
        <div class="post-img" :style="{ background: p.tint }"><Photo :img="postPhotos[p.slug]" :w="700" :ratio="0.625" sizes="(max-width: 760px) 100vw, 33vw" /></div>
        <p class="date">◷ {{ fmtDate(p.date) }}</p><h3>{{ p.title }}</h3><span class="more">Read more →</span>
      </RouterLink>
    </div>
  </section>

  <!-- INSTAGRAM -->
  <section class="insta" aria-labelledby="ig">
    <h2 id="ig" class="title title-dot">Follow on Instagram</h2><p class="center muted">@aurelle.skin</p>
    <div class="ig-track">
      <RouterLink v-for="(p, k) in insta" :key="k" :to="`/product/${p.slug}`" class="ig" :style="{ background: p.tint }" :aria-label="p.name"><Photo :img="productPhotos[p.slug]" :w="440" :ratio="1" sizes="220px" /><span class="ig-ov">♡ {{ 120 + k * 37 }}</span></RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.mt { margin-top: 44px; }
.dot { color: var(--coral); }
.hero { position: relative; transition: background .9s var(--ease); overflow: hidden; }
.hero-in { display: grid; grid-template-columns: 1fr 1fr; align-items: center; min-height: min(78vh, 620px); gap: 40px; }
.h-art { display: grid; place-items: center; }
.h-frame { width: min(440px, 86%); aspect-ratio: 5/6; border-radius: 240px 240px var(--radius) var(--radius); overflow: hidden; box-shadow: 0 30px 60px -30px rgba(43,33,29,.45); }
.h-copy { h1 { font-size: clamp(3rem, 7vw, 5.6rem); margin: 14px 0; } .btn { margin-top: 26px; } }
.dots { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px;
  button { width: 10px; height: 10px; border-radius: 50%; background: rgba(43,33,29,.2); transition: all .4s; &.on { background: var(--coral); width: 28px; border-radius: 6px; } } }
@media (max-width: 760px) { .hero-in { grid-template-columns: 1fr; text-align: center; padding-block: 40px 70px; } .h-frame { width: 260px; } }

.feats { display: grid; gap: 90px; }
.feat { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(30px, 6vw, 90px); align-items: center; &.rev .feat-art { order: 2; } }
.feat-art { border-radius: var(--radius); aspect-ratio: 4/3; display: grid; place-items: center; overflow: hidden; > div { width: 100%; height: 115%; } }
.feat-copy { h2 { font-size: clamp(2rem, 3.6vw, 3rem); margin-bottom: 18px; } ul { padding-left: 18px; margin: 18px 0 26px; li::marker { color: var(--coral); } } }
@media (max-width: 860px) { .feat { grid-template-columns: 1fr; &.rev .feat-art { order: 0; } } }

.offer { background: var(--grey); margin-top: 100px; overflow: hidden; }
.offer-in { display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: center; gap: 20px; }
.o-cd { justify-content: center; margin: 28px 0; }
.o-art { width: 100%; max-width: 220px; margin: auto; aspect-ratio: 10/13; border-radius: 110px 110px var(--radius) var(--radius); overflow: hidden; }
@media (max-width: 760px) { .offer-in { grid-template-columns: 1fr; } .o-art { display: none; } }

.brands { overflow: hidden; border-block: 1px solid var(--line); padding: 28px 0; }
.brand-track { display: flex; gap: 80px; width: max-content; animation: drift 30s linear infinite; span { font: 600 26px var(--serif); letter-spacing: .12em; opacity: .55; } }
@keyframes drift { to { transform: translateX(-50%); } }

.testi { background: var(--grey); }
.q-mark { font: 600 90px/0.6 var(--serif); color: var(--coral); }
blockquote { margin: 0 auto; max-width: 820px; p { font: 500 clamp(1.4rem, 2.6vw, 2rem)/1.45 var(--serif); } footer { margin-top: 22px; font-weight: 600; } }
.tq-enter-active, .tq-leave-active { transition: all .5s var(--ease); } .tq-enter-from { opacity: 0; transform: translateY(20px); } .tq-leave-to { opacity: 0; transform: translateY(-20px); }
.t-nav { display: flex; gap: 12px; justify-content: center; align-items: center; margin-top: 28px; button { width: 42px; height: 42px; border: 1px solid var(--ink); border-radius: 50%; transition: all .3s; &:hover { background: var(--ink); color: #fff; } } }
.tdot { width: 8px; height: 8px; border-radius: 50%; background: #d6ccc5; &.on { background: var(--coral); } }

.post { display: block; .post-img { aspect-ratio: 16/10; border-radius: var(--radius); overflow: hidden; position: relative; img { transition: transform .8s var(--ease); } }
  &:hover .post-img img { transform: scale(1.05); } .date { font-size: 13px; color: var(--muted); margin-top: 16px; } h3 { font-size: 1.5rem; margin: 6px 0; } .more { color: var(--coral); font-size: 14px; } &:hover h3 { color: var(--coral); } }

.insta { padding-bottom: 40px; overflow: hidden; }
.ig-track { display: flex; gap: 16px; width: max-content; animation: drift 50s linear infinite; margin-top: 30px; &:hover { animation-play-state: paused; } }
.ig { position: relative; width: 220px; aspect-ratio: 1; border-radius: var(--radius); overflow: hidden; }
.ig-ov { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(43,33,29,.5); color: #fff; opacity: 0; transition: opacity .4s; }
.ig:hover .ig-ov { opacity: 1; }
</style>
