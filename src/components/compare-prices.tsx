import { formatPrice, sources, type Shoe } from "@/lib/catalog";
import { getStockxPrice, getStoreOffers } from "@/lib/store-prices";

/** StepX's price next to live prices from other stores (price-tracking addition). */
export function ComparePrices({ shoe }: { shoe: Shoe }) {
  const offers = getStoreOffers(shoe.slug);
  const stockx = getStockxPrice(shoe);
  const inStockPrices = [
    shoe.priceCents,
    ...offers.filter((o) => o.sizesInStock > 0).map((o) => o.priceCents),
    ...(stockx?.priceCents != null ? [stockx.priceCents] : []),
  ];
  const best = Math.min(...inStockPrices);
  const resale = sources.filter((s) => s.kind === "resale");

  return (
    <section className="mt-8">
      <h2 className="mb-1 text-lg font-bold">Compare prices</h2>
      <p className="mb-3 text-sm text-muted">
        {offers.length
          ? "Live prices from other sneaker stores, checked every hour."
          : "What this pair goes for on other sites."}
        {stockx && " StockX price is for one size, recorded by hand."}
      </p>

      <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
        <Row name="StepX" detail="Sold here" priceCents={shoe.priceCents} best={shoe.priceCents === best} />

        {offers.map((o) => {
          const soldOut = o.sizesInStock === 0;
          return (
            <Row
              key={o.url}
              name={o.store}
              detail={soldOut ? "Sold out" : `${o.sizesInStock} of ${o.totalSizes} sizes in stock`}
              priceCents={o.priceCents}
              wasCents={o.compareAtCents}
              best={!soldOut && o.priceCents === best}
              muted={soldOut}
              href={o.url}
            />
          );
        })}

        {resale.map((s) => {
          if (s.slug === "stockx" && stockx) {
            const recorded = new Date(`${stockx.recordedAt}T12:00:00Z`).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            });
            return stockx.priceCents != null ? (
              <Row
                key={s.slug}
                name="StockX"
                detail={`Lowest ask, size ${stockx.size} · ${recorded}`}
                priceCents={stockx.priceCents}
                best={stockx.priceCents === best}
                href={stockx.url}
              />
            ) : (
              <li key={s.slug} className="flex items-center justify-between gap-4 px-5 py-3">
                <div>
                  <p className="font-semibold">StockX</p>
                  <p className="text-xs text-muted">{`No asks in size ${stockx.size} · ${recorded}`}</p>
                </div>
                <a
                  href={stockx.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-border hover:bg-surface-2"
                >
                  View
                </a>
              </li>
            );
          }
          return (
            <li key={s.slug} className="flex items-center justify-between px-5 py-3">
              <span className="font-medium">{s.name}</span>
              <span className="text-sm text-muted">Not tracked yet</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Row({
  name,
  detail,
  priceCents,
  wasCents,
  best,
  muted,
  href,
}: {
  name: string;
  detail: string;
  priceCents: number;
  wasCents?: number | null;
  best?: boolean;
  muted?: boolean;
  href?: string;
}) {
  return (
    <li className={`flex items-center justify-between gap-4 px-5 py-3 ${muted ? "opacity-60" : ""}`}>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 font-semibold">
          {name}
          {wasCents && <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">Sale</span>}
          {best && <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-black">Best price</span>}
        </p>
        <p className="text-xs text-muted">{detail}</p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div className="text-right">
          <p className="font-bold">{formatPrice(priceCents)}</p>
          {wasCents && <p className="text-xs text-muted line-through">{formatPrice(wasCents)}</p>}
        </div>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ring-border hover:bg-surface-2"
          >
            Buy
          </a>
        )}
      </div>
    </li>
  );
}
