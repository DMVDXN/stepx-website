// Store prices recorded by scripts/check-prices.mts (runs hourly in GitHub Actions).
// The file is part of the build, so each update redeploys the site with fresh prices.
import prices from "../../data/prices.json";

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
