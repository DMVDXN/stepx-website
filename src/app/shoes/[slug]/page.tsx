import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPrice, getShoe, shoes, sources } from "@/lib/catalog";

export function generateStaticParams() {
  return shoes.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shoes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const shoe = getShoe(slug);
  return shoe ? { title: shoe.name, description: shoe.description } : {};
}

// The page shell is shared by every shoe link so navigation is instant;
// the shoe-specific part reads the URL inside Suspense and streams in.
export default function ShoePage({ params }: PageProps<"/shoes/[slug]">) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
      <Suspense fallback={<ShoeSkeleton />}>
        <ShoeDetails params={params} />
      </Suspense>
    </div>
  );
}

function ShoeSkeleton() {
  return (
    <>
      <div className="aspect-square animate-pulse rounded-3xl bg-surface-2" />
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse rounded bg-surface-2" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-surface-2" />
        <div className="h-20 animate-pulse rounded bg-surface-2" />
        <div className="h-24 animate-pulse rounded-2xl bg-surface-2" />
      </div>
    </>
  );
}

async function ShoeDetails({ params }: { params: PageProps<"/shoes/[slug]">["params"] }) {
  const { slug } = await params;
  const shoe = getShoe(slug);
  if (!shoe) notFound();

  return (
    <>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-white ring-1 ring-border">
        <Image src={shoe.image} alt={shoe.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain p-8" />
      </div>

      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-muted">{shoe.brand}</p>
        <h1 className="mt-1 text-3xl font-extrabold leading-tight">{shoe.name}</h1>
        <p className="mt-4 text-muted">{shoe.description}</p>

        <div className="mt-6 rounded-2xl bg-surface p-5 ring-1 ring-border">
          <p className="text-sm text-muted">Reference price</p>
          <p className="text-3xl font-bold">{formatPrice(shoe.referencePriceCents)}</p>
        </div>

        <h2 className="mb-3 mt-8 text-lg font-bold">Price comparison</h2>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
          {sources.map((src) => (
            <li key={src.slug} className="flex items-center justify-between px-5 py-3">
              <span className="font-medium">{src.name}</span>
              <span className="text-sm text-muted">Not tracked yet</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          disabled
          title="Watchlist arrives with accounts"
          className="mt-6 w-full cursor-not-allowed rounded-full bg-brand py-3 font-semibold text-black opacity-60"
        >
          Add to watchlist (coming soon)
        </button>
      </div>
    </>
  );
}
