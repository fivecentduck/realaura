/*
  realaurastore.online: store data. Edit this file, nothing else.

  ───────── STORE SETTINGS ─────────
  shipping        flat shipping cost in USD
  freeShippingAt  cart total (after discounts) that unlocks free shipping
  codes           discount codes. Use ONE of: percent, amount, freeShipping
  sampleReviews   true = the popup says "Sample reviews". Set to false ONLY once
                  every review below is a real one from a real customer.
                  (Fake reviews on a store that takes real money are against the
                  law in the US and against payment-provider rules.)

  ───────── PRODUCTS ─────────
  To add a product, copy one block and edit it.

  id        unique slug (letters, numbers, dashes)
  name      shown on the card
  desc      one short line on the card
  long      longer text in the popup (optional)
  price     number in USD
  was       optional old price: shows a strikethrough and an automatic "-N%" badge
  stock     number you actually have. Caps the cart quantity.
            At 5 or fewer the card shows "Only N left". At 0 it shows "Sold out".
  tag       optional badge text, e.g. "New"
  img       photo path (square photos look best), put files in the main folder, next to index.html
  reviews   optional list of { name, stars (1-5), text }
*/

window.STORE = {
  shipping: 4.99,
  freeShippingAt: 25,
  sampleReviews: true,
  codes: {
    AURA10:   { percent: 10,        label: "10% off" },
    WELCOME5: { amount: 5,          label: "$5 off" },
    FREESHIP: { freeShipping: true, label: "Free shipping" }
  }
};

window.PRODUCTS = [
  {
    id: "rat-costume",
    name: "Rat costume",
    desc: "Inflatable rat suit. Fan included.",
    long: "Full-body inflatable rat costume. Plug in the fan and you are a rat. One size fits most adults.",
    was: 35.99,
    price: 34.99,
    stock: 4,
    img: "rat-costume.webp",
    reviews: [
      { name: "rat",   stars: 5, text: "became a rat" },
      { name: "kayter",     stars: 4, text: "fan loud" },
      { name: "vtaly",  stars: 5, text: "used this on omegle" }
    ]
  },
  {
    id: "nacho-cheese-doritos",
    name: "Nacho cheese Doritos",
    desc: "1.75 oz bag. Crunchy.",
    long: "Classic nacho cheese tortilla chips, single 1.75 oz bag.",
    price: 1.99,
    stock: 24,
    img: "doritos-nacho.webp",
    reviews: [
      { name: "dr dre",  stars: 5, text: "good" },
      { name: "captain obvious",  stars: 5, text: "red chips" },
      { name: "t. didi",   stars: 4, text: "ok" }
    ]
  },
  {
    id: "aa-batteries-2pack",
    name: "AA batteries, 2 pack",
    desc: "Two AAs. They work.",
    long: "Two alkaline AA batteries.",
    price: 2.99,
    stock: 12,
    img: "duracell-aa-2pack.webp",
    reviews: [
      { name: "sam",  stars: 5, text: "powered" },
      { name: "rj",   stars: 4, text: "fine until put in water" }
    ]
  },
  {
    id: "skittles-3pack",
    name: "Skittles, 3 pack",
    desc: "Three Skittles. Green, blue, pink.",
    long: "Three individual Skittles.",
    was: 0.99,
    price: 0.98,
    stock: 3,
    img: "skittles-3pack.webp",
    reviews: [
      { name: "rat",   stars: 3, text: "only 3" },
      { name: "joe",  stars: 5, text: "tasted ok" },
      { name: "pax",   stars: 4, text: "yes w" }
    ]
  },
  {
    id: "raw-honey",
    name: "Raw honey, 40 oz",
    desc: "100% pure, raw and unfiltered.",
    long: "Big 40 oz (2.5 lb) squeeze bottle of raw, unfiltered honey.",
    price: 13.99,
    stock: 5,
    img: "nates-raw-honey.webp",
    reviews: [
      { name: "cookie king",   stars: 5, text: "RAW HONEYYY" },
      { name: "hii",  stars: 5, text: "big" },
      { name: "boi",   stars: 4, text: "good honey" }
    ]
  }
];
