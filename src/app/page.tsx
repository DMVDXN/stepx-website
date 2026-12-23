import { BannerCarousel } from "@/components/banner-carousel";
import { ShoeGrid } from "@/components/shoe-card";
import { shoes, sources } from "@/lib/catalog";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <BannerCarousel />

      <section className="mb-12 rounded-3xl bg-surface-2 px-6 py-12 text-center sm:py-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          Every price. <span className="text-brand">One place.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          StepX compares sneaker prices across resale markets and retailers, tracks price history, and alerts you
          when the pair you want drops.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          {sources.map((s) => (
            <li key={s.slug} className="rounded-full bg-surface px-3 py-1 ring-1 ring-border">
              {s.name}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Sources are being connected. Live prices coming soon.</p>
      </section>

      <h2 className="mb-5 text-xl font-bold">Recommended For You</h2>
      <ShoeGrid shoes={shoes} />
    </div>
  );
}
