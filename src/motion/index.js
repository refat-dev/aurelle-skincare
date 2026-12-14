/**
 * Motion layer for Aurelle
 * -------------------------------------------------------------
 * Directives (declarative, used across all views):
 *   v-reveal              fade + rise when scrolled into view
 *   v-reveal:stagger      animate children in sequence
 *   v-split               serif heading line/word mask reveal
 *   v-clip                image clip-path reveal
 *   v-parallax="0.12"     scroll parallax
 * Plus Lenis smooth scrolling synced with GSAP ScrollTrigger.
 * All effects are skipped for prefers-reduced-motion.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export let lenis = null;

/** Animate `targets` from→to once `trigger` scrolls into view. */
const onEnter = (targets, from, to, trigger = targets) => {
  if (reduced()) return;
  gsap.fromTo(targets, from, { ...to, scrollTrigger: { trigger, start: "top 88%", once: true } });
};

export function installMotion(app) {
  if (!reduced()) {
    lenis = new Lenis({ duration: 1.15 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  app.directive("reveal", {
    mounted(el, binding) {
      const targets = binding.arg === "stagger" ? Array.from(el.children) : el;
      onEnter(targets, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.09 }, el);
    },
  });

  app.directive("split", {
    mounted(el) {
      if (reduced()) return;
      const words = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.innerHTML = words.map((w) => `<span class="mask" aria-hidden="true"><span>${w}</span></span>`).join(" ");
      gsap.fromTo(el.querySelectorAll(".mask > span"), { yPercent: 105, rotate: 4 }, {
        yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.05,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    },
  });

  app.directive("clip", {
    mounted(el) {
      onEnter(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" });
    },
  });

  app.directive("parallax", {
    mounted(el, binding) {
      if (reduced()) return;
      gsap.to(el, { yPercent: -100 * (binding.value || 0.12), ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    },
  });
}

/** Refresh trigger positions after route content renders. */
export const refreshScroll = () => setTimeout(() => ScrollTrigger.refresh(), 300);
