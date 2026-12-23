// Starter catalog ported from the original StepX database (legacy/stepx_db.sql).
// This is the seed for the `shoes` table once Neon is connected (see src/db/seed.ts).

export type Shoe = {
  slug: string;
  name: string;
  brand: string;
  /** StepX's own selling price, in cents. */
  priceCents: number;
  /** Manufacturer style code, the most reliable way to match a shoe across stores. */
  sku?: string;
  image: string;
  description: string;
};

export const shoes: Shoe[] = [
  {
    slug: "air-jordan-1-retro-high-og-black-toe-reimagined",
    sku: "DZ5485-106",
    name: "Air Jordan 1 Retro High OG 'Black Toe Reimagined'",
    brand: "Jordan",
    priceCents: 18000,
    image: "/shoes/blacktoe.png",
    description:
      "Familiar but always fresh, the iconic Air Jordan 1 is remastered for today's sneakerhead culture. This Retro High OG version goes all in with premium leather, comfortable cushioning and classic design details.",
  },
  {
    slug: "new-balance-9060-cherry-blossom-mushroom",
    name: "9060 'Cherry Blossom Pack - Mushroom'",
    brand: "New Balance",
    priceCents: 15000,
    image: "/shoes/9060-cherryblossom.png",
    description:
      "The New Balance 9060 Mushroom Aluminum was released as part of the New Balance’s brand catalog in the spring season featuring aluminum and mushroom tones.",
  },
  {
    slug: "nike-air-max-95-icons-yellow-strike",
    name: "Air Max 95 'Icons - Yellow Strike'",
    brand: "Nike",
    priceCents: 17000,
    image: "/shoes/airmax95-yellowstrike.png",
    description:
      "The Nike Air Max 95 Icons Yellow Strike arrives sporting a color scheme of white, Yellow Strike, Wolf Gray, and Cool Gray, crafted using a combination of materials, including mesh, suede, and nubuck.",
  },
  {
    slug: "yeezy-desert-boot-oil",
    name: "Yeezy Desert Boot 'Oil'",
    brand: "Yeezy",
    priceCents: 21000,
    image: "/shoes/yeezyboot-oil.png",
    description:
      "Compliment the Coachella fit with the adidas Yeezy Desert Boot Oil. This Yeezy Boot comes with an oil upper, oil midsole, and an oil sole. These sneakers released in April 2019 and retailed for $200.",
  },
  {
    slug: "timberland-6-inch-premium-waterproof-boot-wheat",
    sku: "TB110061713",
    name: "6 Inch Premium Waterproof Boot Wide 'Wheat'",
    brand: "Timberland",
    priceCents: 19800,
    image: "/shoes/timberland-wheat.png",
    description:
      "Originally designed in 1973 with New England construction workers in mind, Timberland’s 6 inch boot gained popularity as a streetwear staple in the 90s.",
  },
  {
    slug: "air-jordan-5-retro-og-black-metallic-reimagined",
    sku: "HF3975-001",
    name: "Air Jordan 5 Retro OG 'Black Metallic Reimagined'",
    brand: "Jordan",
    priceCents: 21000,
    image: "/shoes/jordan5-blackmetallic.png",
    description:
      "The Air Jordan 5 Retro OG Black Metallic Reimagined pays homage to one of Jordan Brand’s most iconic designs, first debuted in 1990. This updated version reimagines the timeless sneaker with subtle yet impactful modern tweaks.",
  },
  {
    slug: "new-balance-1906r-metallic-silver-metallic-gold",
    name: "1906R 'Metallic Silver Metallic Gold'",
    brand: "New Balance",
    priceCents: 15500,
    image: "/shoes/1906r-metallic.png",
    description:
      "The New Balance 1906R White Metallic Gold comes in a metallic silver and metallic gold color scheme.",
  },
  {
    slug: "nike-air-max-plus-3-black-white",
    name: "Air Max Plus 3 'Black White'",
    brand: "Nike",
    priceCents: 17000,
    image: "/shoes/airmaxplus3.png",
    description:
      "The Nike Air Max Plus 3 Black White is a special iteration of the Air Max Plus line, which was first released in 1998. It features a black color scheme with white accents to provide a touch of contrast.",
  },
  {
    slug: "yeezy-boost-700-wave-runner-2023",
    name: "Yeezy Boost 700 'Wave Runner' 2023",
    brand: "Yeezy",
    priceCents: 30000,
    image: "/shoes/yeezy700-waverunner.png",
    description:
      "The Yeezy 700 Boost Wave Runner is the shoe that led Yeezy's pivot from a sleek, minimal aesthetic to a chunky, 90s inspired one. This was the gateway sneaker between knit runners like the 350 and the grungy skate look of the 550.",
  },
  {
    slug: "asics-gel-kayano-14-pink-glow",
    name: "Gel Kayano 14 'Pink Glow'",
    brand: "ASICS",
    priceCents: 15000,
    image: "/shoes/gelkayano14.png",
    description:
      "The ASICS Gel Kayano 14 Pink Glo is a retro-styled running shoe that was designed to have a late 2000s aesthetic. The athletic brand released it as a nod to its original Gel Kayano series.",
  },
];

/** Other sites StepX compares prices against (price-tracking addition). None are connected yet. */
export const sources = [
  { slug: "stockx", name: "StockX", kind: "resale" },
  { slug: "goat", name: "GOAT", kind: "resale" },
  { slug: "ebay", name: "eBay", kind: "resale" },
  { slug: "flight-club", name: "Flight Club", kind: "resale" },
  { slug: "x", name: "X restock accounts", kind: "social" },
] as const;

/** Sizes offered in the store, same as the original site. */
export const sizes = [
  "M7/W8.5", "M7.5/W9", "M8/W9.5", "M8.5/W10", "M9/W10.5", "M9.5/W11", "M10/W11.5", "M10.5/W12",
  "M11/W12.5", "M11.5/W13", "M12/W13.5", "M13/W14.5", "M14/W15.5", "M15/W16.5", "M17/W18.5",
];

export function getShoe(slug: string) {
  return shoes.find((s) => s.slug === slug);
}

export function searchShoes(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return shoes;
  return shoes.filter((s) =>
    `${s.brand} ${s.name}`.toLowerCase().includes(q),
  );
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
