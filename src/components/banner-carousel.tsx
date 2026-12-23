"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Brand banners from the original StepX homepage (1080×360).
const banners = [
  { src: "/banners/nike.jpg", alt: "Nike — Just Do It", brand: "Nike" },
  { src: "/banners/jordan.jpg", alt: "Jordan — Our Turn", brand: "Jordan" },
  { src: "/banners/new-balance.jpg", alt: "New Balance", brand: "New Balance" },
];

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  // Wraps around at both ends, like the original changeSlide().
  function go(direction: number) {
    setCurrent((i) => (i + direction + banners.length) % banners.length);
  }

  return (
    <section aria-roledescription="carousel" aria-label="Featured brands" className="relative mb-12">
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {banners.map((b, i) => (
            <Link
              key={b.src}
              href={`/search?q=${encodeURIComponent(b.brand)}`}
              aria-hidden={i !== current}
              tabIndex={i === current ? 0 : -1}
              className="relative aspect-[3/1] w-full shrink-0"
            >
              <Image src={b.src} alt={b.alt} fill priority={i === 0} sizes="(min-width: 1152px) 1120px, 100vw" className="object-cover" />
            </Link>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous banner"
        className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/50 text-white hover:bg-black/70 sm:left-5"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next banner"
        className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/50 text-white hover:bg-black/70 sm:right-5"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((b, i) => (
          <button
            key={b.src}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Show ${b.brand} banner`}
            aria-current={i === current}
            className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-white" : "w-2 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
