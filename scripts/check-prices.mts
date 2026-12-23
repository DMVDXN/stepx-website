// Checks each store listing in data/store-listings.json and records price changes
// in data/prices.json. Runs hourly in GitHub Actions (.github/workflows/check-prices.yml).
//
// Run locally:  node scripts/check-prices.mts   (Node 24+, no install needed)
//
// Stores are Shopify shops; each product page has a public `.js` version with
// prices (in cents) and per-size stock. We make one request per listing, one per
// second, and identify ourselves in the User-Agent.

import { readFileSync, writeFileSync } from "node:fs";

type Listing = { shoe: string; store: string; url: string };

type Snapshot = {
  priceCents: number;
  compareAtCents: number | null;
  sizesInStock: number;
  totalSizes: number;
};

type HistoryEntry = {
  at: string;
  priceCents: number;
  compareAtCents: number | null;
  inStock: boolean;
};

type ListingPrices = {
  shoe: string;
  store: string;
  url: string;
  current: Snapshot | null;
  /** Set when the last check failed, e.g. the store removed the product. */
  problem?: string;
  /** A new entry is added only when the price, sale price or in-stock status changes. */
  history: HistoryEntry[];
};

type PricesFile = { listings: Record<string, ListingPrices> };

const LISTINGS_PATH = "data/store-listings.json";
const PRICES_PATH = "data/prices.json";
const USER_AGENT = "StepX-price-checker/1.0 (student project; github.com/DMVDXN/stepx-website)";

const listings: Listing[] = JSON.parse(readFileSync(LISTINGS_PATH, "utf8"));
let prices: PricesFile;
try {
  prices = JSON.parse(readFileSync(PRICES_PATH, "utf8"));
} catch {
  prices = { listings: {} };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const listingId = (l: Listing) => `${l.shoe}@${new URL(l.url).hostname}`;

type ShopifyVariant = { price: number; compare_at_price: number | null; available: boolean };

async function fetchSnapshot(url: string): Promise<Snapshot> {
  const res = await fetch(`${url}.js`, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const product: { variants: ShopifyVariant[] } = await res.json();
  const variants = product.variants;
  if (!variants?.length) throw new Error("no sizes listed");

  // Prefer the lowest price among sizes you can actually buy.
  const inStock = variants.filter((v) => v.available);
  const pool = inStock.length ? inStock : variants;
  const cheapest = pool.reduce((a, b) => (b.price < a.price ? b : a));
  const compareAt =
    cheapest.compare_at_price && cheapest.compare_at_price > cheapest.price ? cheapest.compare_at_price : null;

  return {
    priceCents: cheapest.price,
    compareAtCents: compareAt,
    sizesInStock: inStock.length,
    totalSizes: variants.length,
  };
}

const now = new Date().toISOString();
const seen = new Set<string>();

for (const listing of listings) {
  const id = listingId(listing);
  seen.add(id);
  const entry: ListingPrices = prices.listings[id] ?? {
    ...listing,
    current: null,
    history: [],
  };
  entry.shoe = listing.shoe;
  entry.store = listing.store;
  entry.url = listing.url;

  try {
    const snap = await fetchSnapshot(listing.url);
    entry.current = snap;
    delete entry.problem;

    const last = entry.history.at(-1);
    const inStock = snap.sizesInStock > 0;
    const changed =
      !last ||
      last.priceCents !== snap.priceCents ||
      last.compareAtCents !== snap.compareAtCents ||
      last.inStock !== inStock;
    if (changed) {
      entry.history.push({ at: now, priceCents: snap.priceCents, compareAtCents: snap.compareAtCents, inStock });
    }
    console.log(`${changed ? "CHANGED" : "same   "} ${id}: $${snap.priceCents / 100}, ${snap.sizesInStock}/${snap.totalSizes} sizes`);
  } catch (err) {
    entry.problem = err instanceof Error ? err.message : String(err);
    console.log(`PROBLEM ${id}: ${entry.problem}`);
  }

  prices.listings[id] = entry;
  await sleep(1000);
}

// Drop listings that were removed from store-listings.json.
for (const id of Object.keys(prices.listings)) {
  if (!seen.has(id)) delete prices.listings[id];
}

writeFileSync(PRICES_PATH, JSON.stringify(prices, null, 2) + "\n");
