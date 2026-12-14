/** Editorial content for Aurelle (all original copy). */
export const posts = [
  { slug: "morning-routine-in-four-steps", title: "A Morning Routine in Four Calm Steps", date: "2026-11-20", tag: "Routines", tint: "#F6DCD2", excerpt: "Cleanse, treat, hydrate, protect — the minimal routine dermatologists actually recommend.", body: ["Great skin rarely comes from ten-step routines. It comes from four steps done consistently.", "## 1. Cleanse gently", "Use a low-pH gel cleanser in the morning. You only need to remove sweat and overnight products.", "## 2. Treat", "Vitamin C in the morning helps defend against pollution and brightens over time.", "## 3. Hydrate", "A light moisturiser seals in water. Oily skin can skip this if the serum is hydrating enough.", "## 4. Protect", "SPF 30 or higher, every day, even when it is cloudy. This is the most effective anti-ageing step there is."] },
  { slug: "retinal-vs-retinol", title: "Retinal vs Retinol: What's the Difference?", date: "2026-11-02", tag: "Ingredients", tint: "#E2DDF2", excerpt: "Both are vitamin A — but one works up to eleven times faster. Here is how to choose.", body: ["Retinoids are the most studied anti-ageing ingredients in skincare.", "## One step closer", "Retinal converts directly to retinoic acid, while retinol needs two conversions. That means faster visible results.", "## Start slow", "Use it two nights a week for the first month, then build up. Always wear SPF the next day."] },
  { slug: "how-to-read-an-ingredient-list", title: "How to Read an Ingredient List", date: "2026-10-18", tag: "Education", tint: "#DDEBE5", excerpt: "INCI names decoded: what the order means, what to look for and what to avoid.", body: ["Ingredient lists are written in descending order of concentration, down to 1%.", "## The 1% line", "After 1% ingredients can appear in any order. Preservatives usually mark that line.", "## Watch for fragrance", "If your skin is sensitive, look for 'parfum' and essential oils near the top of the list."] },
  { slug: "winter-barrier-care", title: "Winter Barrier Care, Simplified", date: "2026-10-01", tag: "Seasonal", tint: "#FFF0D6", excerpt: "Cold air and central heating strip moisture. Rebuild your barrier with these swaps.", body: ["Your skin barrier is a brick wall of cells held together by lipids.", "## Swap your cleanser", "Move to a cream or oil cleanser for the season.", "## Layer, don't load", "Thin layers of hydrating products absorb better than one thick layer."] },
];

export const testimonials = [
  { quote: "My skin has never looked this even. The serum is the first product I've repurchased three times in a row.", name: "Amara Lewis", role: "Verified buyer" },
  { quote: "Gentle enough for my rosacea and it actually works. The barrier balm is pure magic in winter.", name: "Joon Park", role: "Verified buyer" },
  { quote: "Beautiful packaging, honest ingredients and fast delivery. Aurelle is my whole routine now.", name: "Sofia Marchetti", role: "Verified buyer" },
];

export const faqs = [
  { q: "Are your products suitable for sensitive skin?", a: "Yes. Every formula is dermatologist-tested and fragrance-free unless marked. Patch test new products for 48 hours." },
  { q: "How long does shipping take?", a: "2–4 working days domestically. Orders over $60 ship free." },
  { q: "Can I return opened products?", a: "Yes — if a product doesn't suit your skin, return it within 30 days for a full refund, even if opened." },
  { q: "Are you cruelty-free and vegan?", a: "All products are cruelty-free and 100% vegan. We never test on animals." },
];

export const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
