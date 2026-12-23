import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Shoe } from "@/lib/catalog";

export function ShoeCard({ shoe }: { shoe: Shoe }) {
  return (
    // Every card has the same shape: image, brand, a name area always two lines
    // tall, and the price pinned to the bottom, so text lines up across a row.
    <Link
      href={`/shoes/${shoe.slug}`}
      title={shoe.name}
      className="group flex h-full flex-col"
    >
      {/* White tile behind the shoe only; the text sits on the page background */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white transition-shadow group-hover:shadow-lg">
        <Image
          src={shoe.image}
          alt={shoe.name}
          fill
          sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col pt-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{shoe.brand}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2lh] text-sm font-medium leading-snug">{shoe.name}</h3>
        <p className="mt-auto pt-2 text-lg font-bold">{formatPrice(shoe.priceCents)}</p>
      </div>
    </Link>
  );
}

export function ShoeGrid({ shoes }: { shoes: Shoe[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {shoes.map((s) => (
        <ShoeCard key={s.slug} shoe={s} />
      ))}
    </div>
  );
}
