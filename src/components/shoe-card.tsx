import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Shoe } from "@/lib/catalog";

export function ShoeCard({ shoe }: { shoe: Shoe }) {
  return (
    <Link href={`/shoes/${shoe.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white ring-1 ring-border">
        <Image
          src={shoe.image}
          alt={shoe.name}
          fill
          sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted">{shoe.brand}</p>
      <h3 className="line-clamp-2 text-sm font-medium leading-snug">{shoe.name}</h3>
      <p className="mt-1 text-lg font-bold">{formatPrice(shoe.referencePriceCents)}</p>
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
