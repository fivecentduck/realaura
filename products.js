/*
  realaurastore.online: product list.
  To add a product, copy one object below and edit it. That's it.

  id        unique slug (letters, numbers, dashes)
  name      shown on the card
  desc      one short line under the name
  price     number in USD (no symbols)
  was       optional old price, shows a strikethrough and an automatic "-N%" badge
  tag       optional badge text, e.g. "Limited" or "New"
  stock     optional number left, caps the cart quantity and shows "N left" when 5 or fewer
  soldOut   optional true, disables Add to cart
  art       which vector animation to show: bimax | orbital | herbst | gonial | infraorbital
*/
window.PRODUCTS = [
  {
    id: "bimaxillary-surgery",
    name: "Bimaxillary surgery",
    desc: "Double-jaw advancement (Le Fort I + BSSO).",
    price: 38500,
    was: 45000,
    art: "bimax"
  },
  {
    id: "orbital-box-osteotomy",
    name: "Orbital box osteotomy",
    desc: "Full orbit repositioning, both sides.",
    price: 32000,
    tag: "Limited",
    stock: 3,
    art: "orbital"
  },
  {
    id: "herbst-appliance",
    name: "Herbst appliance",
    desc: "Fixed bite-jumping appliance, 12 month wear.",
    price: 3200,
    art: "herbst"
  },
  {
    id: "gonial-angle-implants",
    name: "Gonial angle implants",
    desc: "Custom jaw-angle implants, pair.",
    price: 6800,
    was: 8000,
    art: "gonial"
  },
  {
    id: "infraorbital-implants",
    name: "Infraorbital implants",
    desc: "Under-eye rim implants, pair.",
    price: 5400,
    soldOut: true,
    art: "infraorbital"
  }
];
