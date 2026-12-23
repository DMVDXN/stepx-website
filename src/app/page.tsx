import { BannerCarousel } from "@/components/banner-carousel";
import { ShoeGrid } from "@/components/shoe-card";
import { shoes, sources } from "@/lib/catalog";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <BannerCarousel />

      <h1 className="mb-5 text-xl font-bold">Recommended For You</h1>
      <ShoeGrid shoes={shoes} />

      <section className="mt-16 rounded-3xl bg-surface-2 px-6 py-12 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Know you&apos;re getting <span className="text-brand">the best price.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Every shoe on StepX shows what it goes for on other sites, so you can compare before you buy. Favorite a
          pair and set a target price to get notified when it drops.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          {sources.map((s) => (
            <li key={s.slug} className="rounded-full bg-surface px-3 py-1 ring-1 ring-border">
              {s.name}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Price comparison is coming soon.</p>
      </section>
    </div>
  );
}
