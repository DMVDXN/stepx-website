// Store prices recorded by scripts/check-prices.mts (runs hourly in GitHub Actions).
// The file is part of the build, so each update redeploys the site with fresh prices.
import prices from "../../data/prices.json";
import stockx from "../../data/stockx-prices.json";

export type StoreOffer = {
  store: string;
  url: string;
  priceCents: number;
  /** The store's "was" price when the shoe is on sale. */
  compareAtCents: number | null;
  sizesInStock: number;
  totalSizes: number;
  history: { at: string; priceCents: number; compareAtCents: number | null; inStock: boolean }[];
};

type ListingPrices = {
  shoe: string;
  store: string;
  url: string;
  current: Omit<StoreOffer, "store" | "url" | "history"> | null;
  problem?: string;
  history: StoreOffer["history"];
};

/** StockX price for one size, copied by hand from the owner's StockX list. */
export type StockxPrice = {
  priceCents: number | null;
  url: string;
  size: string;
  recordedAt: string;
};

type StockxFile = {
  size: string;
  recordedAt: string;
  prices: Record<string, { priceCents: number | null; url: string | null }>;
};

export function getStockxPrice(shoe: { slug: string; name: string }): StockxPrice | null {
  const file = stockx as StockxFile;
  const entry = file.prices[shoe.slug];
  if (!entry) return null;
  return {
    priceCents: entry.priceCents,
    // Fall back to a StockX search when we don't have the exact product page.
    url: entry.url ?? `https://stockx.com/search?s=${encodeURIComponent(shoe.name)}`,
    size: file.size,
    recordedAt: file.recordedAt,
  };
}

const listings = Object.values((prices as { listings: Record<string, ListingPrices> }).listings);

/** Current offers for a shoe: in-stock first, then cheapest first. */
export function getStoreOffers(shoeSlug: string): StoreOffer[] {
  return listings
    .filter((l) => l.shoe === shoeSlug && l.current && !l.problem)
    .map((l) => ({ store: l.store, url: l.url, ...l.current!, history: l.history }))
    .sort(
      (a, b) =>
        Number(b.sizesInStock > 0) - Number(a.sizesInStock > 0) || a.priceCents - b.priceCents,
    );
}
