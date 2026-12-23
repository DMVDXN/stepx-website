import { Suspense } from "react";
import type { Metadata } from "next";
import { ShoeGrid } from "@/components/shoe-card";
import { searchShoes } from "@/lib/catalog";

export const metadata: Metadata = { title: "Search" };

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const results = searchShoes(query);

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">
        {query ? `Results for “${query}”` : "All sneakers"}{" "}
        <span className="text-base font-medium text-muted">({results.length})</span>
      </h1>
      {results.length ? (
        <ShoeGrid shoes={results} />
      ) : (
        <p className="text-muted">No sneakers match that search yet.</p>
      )}
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Suspense fallback={<p className="text-muted">Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
