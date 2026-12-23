import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SizePicker } from "@/components/size-picker";
import { formatPrice, getShoe, shoes, sizes, sources } from "@/lib/catalog";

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
        <p className="mt-3 text-3xl font-bold">{formatPrice(shoe.priceCents)}</p>

        <div className="mt-6">
          <SizePicker sizes={sizes} />
        </div>

        <button
          type="button"
          disabled
          title="Favorites arrive with accounts"
          className="mt-3 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full py-3 font-semibold ring-1 ring-border opacity-60"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.4 5 7 5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.6 0 5.8 3.6 4.5 6.8C19.5 16.4 12 21 12 21z" />
          </svg>
          Favorite
        </button>

        <p className="mt-6 text-muted">{shoe.description}</p>

        {/* Price-tracking addition: what this shoe costs on other sites */}
        <h2 className="mb-1 mt-8 text-lg font-bold">Compare prices</h2>
        <p className="mb-3 text-sm text-muted">What this pair goes for on other sites.</p>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
          <li className="flex items-center justify-between px-5 py-3">
            <span className="font-semibold">StepX</span>
            <span className="font-semibold">{formatPrice(shoe.priceCents)}</span>
          </li>
          {sources.map((src) => (
            <li key={src.slug} className="flex items-center justify-between px-5 py-3">
              <span className="font-medium">{src.name}</span>
              <span className="text-sm text-muted">Not tracked yet</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
