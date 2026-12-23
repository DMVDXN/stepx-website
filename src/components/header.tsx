import Link from "next/link";
import Form from "next/form";
import { ThemeToggle } from "./theme-toggle";

const brands = ["Jordan", "Nike", "New Balance", "Yeezy", "ASICS", "Timberland"];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link
          href="/"
          className="rounded-lg bg-brand px-4 py-1.5 text-2xl font-semibold tracking-tight text-black"
        >
          StepX
        </Link>

        <Form action="/search" className="flex-1">
          <label className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 ring-1 ring-border focus-within:ring-brand">
            <svg viewBox="0 0 24 24" className="size-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              name="q"
              type="search"
              placeholder="Search for brand, model, colorway…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </label>
        </Form>

        <nav className="flex items-center gap-2 text-sm font-semibold">
          <span
            title="Watchlist arrives with accounts"
            className="hidden cursor-not-allowed rounded-full px-3 py-2 text-muted sm:inline"
          >
            Watchlist
          </span>
          <ThemeToggle />
        </nav>
      </div>

      <div className="bg-surface-2">
        <nav className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-2 text-sm font-semibold">
          {brands.map((b) => (
            <Link key={b} href={`/search?q=${encodeURIComponent(b)}`} className="whitespace-nowrap hover:text-brand">
              {b}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
