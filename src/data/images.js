/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
const p = (id, alt, by) => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img, w, h) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

/** One photo per product, keyed by slug. */
export const productPhotos = {
  "pureradiance-youth-serum": p("1741896135512-084b251887f7", "Serum bottle and dropper on a pink surface", "luandmario"),
  "luminance-renewal-cream": p("1765964492963-b0aa8c172431", "Jar of face cream with pink flowers on marble", "keityeco"),
  "flawless-finish-foundation": p("1597931752949-98c74b5b159f", "White pump bottle on a white table", "sincerelymedia"),
  "cloud-gel-cleanser": p("1616750819574-7e38aa8046fa", "White cleanser tube on a pink surface", "msbirgith"),
  "rose-dew-facial-mist": p("1706067501076-b747fe8978aa", "Pink facial mist spray bottle", "nikfrdszrsln_"),
  "vitamin-c-glow-drops": p("1713768704571-6aeb0d0e5105", "Dropper bottle on a yellow background", "normals"),
  "barrier-repair-balm": p("1763503834047-ac85c4105c0b", "Jar of white balm resting on a stone", "eve__3d"),
  "mineral-sun-veil-spf50": p("1741896136021-ae070f0b6f24", "Cream tubes on a yellow background", "luandmario"),
  "silk-lip-treatment": p("1768235146463-328c98e7234d", "Small jar of lip balm on a wooden stand", "toakley91"),
  "botanical-cleansing-oil": p("1624454002302-36b824d7bd0a", "Amber glass oil bottle on linen", "towfiqu999999"),
  "overnight-retinal-serum": p("1707539160277-e39464517645", "Glass dropper bottle", "dagerotip"),
  "hydra-gel-eye-cream": p("1638609927040-8a7e97cd9d6a", "Tube of eye cream on a white plate", "msbirgith"),
};

/** Layout photos (hero slides, feature rows, offer, about). */
export const sitePhotos = {
  hero: [
    p("1599847987657-881f11b92a75", "Woman in a white robe spraying facial mist", "kalosskin"),
    p("1748543669178-efd3de4e64e0", "Skincare serums and green leaves on a neutral background", "mahendra_10"),
    p("1702312686957-572286d28e11", "Woman in a towel holding a jar of cream", "plantadea"),
  ],
  features: [
    p("1748543668676-ea8241cb3886", "Skincare products with leaves on a light background", "mahendra_10"),
    p("1693004927824-f2623bbedc8b", "Woman applying moisturiser to her face", "ohleighann"),
  ],
  offerLeft: p("1576426863848-c21f53c60b19", "White dropper bottle on a white surface", "contentpixie"),
  offerRight: p("1623143445418-40c192fa3d11", "Lotion bottle on an orange background", "msbirgith"),
  about: p("1483137140003-ae073b395549", "Fresh botanicals beside a ceramic bowl", "brookelark"),
};

/** Journal covers, keyed by post slug. */
export const postPhotos = {
  "morning-routine-in-four-steps": p("1702312686889-a3071b4ff85c", "Woman looking at her reflection in a mirror", "plantadea"),
  "retinal-vs-retinol": p("1748543668646-e81cda0890f3", "Cosmetic serums arranged on clear round plates", "mahendra_10"),
  "how-to-read-an-ingredient-list": p("1629380108599-ea06489d66f5", "Skincare bottles in a woven basket", "pokoskincare"),
  "winter-barrier-care": p("1629732097571-b042b35aa3ed", "Glass skincare container on a wooden table", "pokoskincare"),
};
