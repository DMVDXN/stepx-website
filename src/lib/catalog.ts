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
  // Added from the owner's StockX list (Dec 2026); retail prices from brand and release listings.
  {
    slug: "vans-knu-skool-pink",
    sku: "VN000CS0C3S",
    name: "Knu Skool 'Pink'",
    brand: "Vans",
    priceCents: 8000,
    image: "/shoes/vans-knu-skool-pink.png",
    description:
      "The Vans Knu Skool brings back the puffy tongue and chunky, padded look of '90s skate shoes. This pair comes in an all-pink upper with the white Vans sidestripe. Released June 2024.",
  },
  {
    slug: "asics-gel-1130-white-clay-canyon",
    sku: "1201A256-113",
    name: "Gel-1130 'White Clay Canyon'",
    brand: "ASICS",
    priceCents: 9500,
    image: "/shoes/asics-gel-1130-white-clay-canyon.png",
    description:
      "The ASICS Gel-1130 is a retro running shoe with a 2000s look. This pair pairs a white and silver upper with Clay Canyon brown overlays. Released July 2023.",
  },
  {
    slug: "air-jordan-5-retro-wolf-grey-2026",
    sku: "DD0587-002",
    name: "Air Jordan 5 Retro 'Wolf Grey' (2026)",
    brand: "Jordan",
    priceCents: 22000,
    image: "/shoes/air-jordan-5-retro-wolf-grey-2026.png",
    description:
      "The Air Jordan 5 'Wolf Grey' returns in 2026 with a grey suede upper, shark-tooth midsole details and an icy translucent outsole. Released February 2026.",
  },
  {
    slug: "air-jordan-6-retro-infrared-salesman",
    sku: "CT8529-001",
    name: "Air Jordan 6 Retro 'Infrared Salesman'",
    brand: "Jordan",
    priceCents: 21500,
    image: "/shoes/air-jordan-6-retro-infrared-salesman.png",
    description:
      "Based on a late-1990s Air Jordan 6 sample, the 'Infrared Salesman' features a black upper with Infrared accents. Released February 2026 for the AJ6's 35th anniversary.",
  },
  {
    slug: "air-jordan-11-retro-gamma-blue-2025",
    sku: "CT8012-047",
    name: "Air Jordan 11 Retro 'Gamma Blue' (2025)",
    brand: "Jordan",
    priceCents: 23500,
    image: "/shoes/air-jordan-11-retro-gamma-blue-2025.png",
    description:
      "The Air Jordan 11 'Gamma Blue' comes back in Black, Gamma Blue and Varsity Maize, with the signature patent leather mudguard and an icy blue outsole. Released December 2025.",
  },
  {
    slug: "new-balance-2002r-woodland-black",
    sku: "U2002RR",
    name: "2002R 'Woodland Black'",
    brand: "New Balance",
    priceCents: 14500,
    image: "/shoes/new-balance-2002r-woodland-black.png",
    description:
      "The New Balance 2002R in Woodland with Black Cement and Black, built on the cushioned 2002R running platform.",
  },
  {
    slug: "new-balance-1000-pink-metallic-silver",
    sku: "M1000U",
    name: "1000 'Pink Metallic Silver'",
    brand: "New Balance",
    priceCents: 15500,
    image: "/shoes/new-balance-1000-pink-metallic-silver.png",
    description:
      "The New Balance 1000 in Pink Taffy, Silver Metallic and Urgent Red, a bold take on the brand's Y2K-era runner. Released fall 2025.",
  },
  {
    slug: "new-balance-1000-deep-ocean",
    sku: "M1000S",
    name: "1000 'Deep Ocean'",
    brand: "New Balance",
    priceCents: 15000,
    image: "/shoes/new-balance-1000-deep-ocean.png",
    description:
      "The New Balance 1000 in Deep Ocean with Metallic Silver, a Y2K-inspired runner. Released September 2025.",
  },
  {
    slug: "new-balance-2002r-protection-pack-rain-cloud",
    sku: "M2002RDA",
    name: "2002R 'Protection Pack - Rain Cloud'",
    brand: "New Balance",
    priceCents: 15000,
    image: "/shoes/new-balance-2002r-protection-pack-rain-cloud.png",
    description:
      "Part of New Balance's Protection Pack, this 2002R in Rain Cloud grey has a deconstructed, distressed suede upper. Released August 2021.",
  },
  {
    slug: "new-balance-990v4-made-in-usa-black-silver",
    sku: "U990BL4",
    name: "990v4 Made in USA 'Black Silver'",
    brand: "New Balance",
    priceCents: 18500,
    image: "/shoes/new-balance-990v4-made-in-usa-black-silver.png",
    description:
      "The Made in USA 990v4 in black with silver accents, a modern take on one of New Balance's most iconic runners. Released October 2023.",
  },
  {
    slug: "air-jordan-3-retro-lucky-shorts",
    sku: "CT8532-101",
    name: "Air Jordan 3 Retro 'Lucky Shorts'",
    brand: "Jordan",
    priceCents: 20000,
    image: "/shoes/air-jordan-3-retro-lucky-shorts.png",
    description:
      "Inspired by the UNC shorts Michael Jordan wore under his Bulls uniform, the 'Lucky Shorts' Air Jordan 3 features a white and grey upper with University Blue accents. Released February 2025.",
  },
  {
    slug: "air-jordan-1-retro-high-og-shattered-backboard-2025",
    sku: "DZ5485-008",
    name: "Air Jordan 1 Retro High OG 'Shattered Backboard' (2025)",
    brand: "Jordan",
    priceCents: 18500,
    image: "/shoes/air-jordan-1-retro-high-og-shattered-backboard-2025.png",
    description:
      "The 'Shattered Backboard' Air Jordan 1 returns in Black, Sail and Starfish orange, inspired by Michael Jordan's backboard-breaking dunk in Italy. Released August 2025.",
  },
  {
    slug: "air-jordan-8-retro-aqua-2025",
    sku: "305381-006",
    name: "Air Jordan 8 Retro 'Aqua' (2025)",
    brand: "Jordan",
    priceCents: 21500,
    image: "/shoes/air-jordan-8-retro-aqua-2025.png",
    description:
      "The Air Jordan 8 'Aqua', first worn by Michael Jordan at the 1993 All-Star Game, returns with its black upper and aqua and purple accents. Released July 2025.",
  },
  {
    slug: "nike-air-force-1-low-07-white",
    sku: "CW2288-111",
    name: "Air Force 1 Low '07 'White'",
    brand: "Nike",
    priceCents: 11500,
    image: "/shoes/nike-air-force-1-low-07-white.png",
    description:
      "The all-white Nike Air Force 1 Low '07, a clean everyday classic with a leather upper and Air cushioning.",
  },
  {
    slug: "air-jordan-4-retro-white-thunder",
    sku: "FQ8138-001",
    name: "Air Jordan 4 Retro 'White Thunder'",
    brand: "Jordan",
    priceCents: 21500,
    image: "/shoes/air-jordan-4-retro-white-thunder.png",
    description:
      "The Air Jordan 4 'White Thunder' features a black upper with white accents, a twist on the classic 'Thunder' colorway. Released August 2024.",
  },
  {
    slug: "nike-air-max-90-essential-peace-love-swoosh",
    sku: "DM8151-100",
    name: "Air Max 90 Essential 'Peace, Love, Swoosh'",
    brand: "Nike",
    priceCents: 13000,
    image: "/shoes/nike-air-max-90-essential-peace-love-swoosh.png",
    description:
      "Part of Nike's Peace, Love, Swoosh pack, this Air Max 90 mixes grey and white with colorful embroidered details. Released September 2021.",
  },
  {
    slug: "new-balance-550-white-red",
    sku: "BB550SE1",
    name: "550 'White Red'",
    brand: "New Balance",
    priceCents: 11000,
    image: "/shoes/new-balance-550-white-red.png",
    description:
      "The New Balance 550, a '90s basketball shoe brought back as a lifestyle staple, in a white leather upper with red accents.",
  },
  {
    slug: "vans-knu-skool-black-white",
    sku: "VN0009QC6BT",
    name: "Knu Skool 'Black White'",
    brand: "Vans",
    priceCents: 7500,
    image: "/shoes/vans-knu-skool-black-white.png",
    description:
      "The Vans Knu Skool in Black and True White, a '90s-style skate shoe with a puffy tongue and padded collar. Released February 2023.",
  },
  {
    slug: "nike-dunk-low-athletic-department-university-blue",
    sku: "FN7488-133",
    name: "Dunk Low 'Athletic Department - University Blue'",
    brand: "Nike",
    priceCents: 11000,
    image: "/shoes/nike-dunk-low-athletic-department-university-blue.png",
    description:
      "The Nike Dunk Low 'Athletic Department' in Sail, Light Smoke Grey and University Blue, with a vintage athletic look. Released 2023.",
  },
  {
    slug: "crocs-classic-clog-lightning-mcqueen",
    sku: "205759-610",
    name: "Classic Clog 'Lightning McQueen'",
    brand: "Crocs",
    priceCents: 6000,
    image: "/shoes/crocs-classic-clog-lightning-mcqueen.png",
    description:
      "The Crocs Classic Clog styled after Lightning McQueen from Disney Pixar's Cars, in bright red with his #95 graphics. First released April 2021.",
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
