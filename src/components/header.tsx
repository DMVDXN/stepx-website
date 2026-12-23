import Link from "next/link";
import Form from "next/form";

const brands = ["Jordan", "Nike", "New Balance", "Vans", "ASICS", "Yeezy", "Timberland", "Crocs"];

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

        <nav className="flex items-center gap-1 text-sm font-bold sm:gap-3">
          <Link href="/favorites" className="flex items-center gap-1.5 rounded-full p-2 hover:text-brand" aria-label="Favorites">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.4 5 7 5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.6 0 5.8 3.6 4.5 6.8C19.5 16.4 12 21 12 21z" />
            </svg>
            <span className="hidden sm:inline">Favorites</span>
          </Link>

          <Link href="/cart" className="rounded-full p-2 hover:text-brand" aria-label="Cart">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.5L22 7H6" />
            </svg>
          </Link>

          <Link href="/notifications" className="rounded-full p-2 hover:text-brand" aria-label="Notifications">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
            </svg>
          </Link>

          {/* Profile icon with the hover greeting from the original site */}
          <div className="group relative">
            <Link href="/profile" className="block rounded-full p-2 hover:text-brand" aria-label="Profile">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </Link>
            <div className="pointer-events-none absolute right-0 top-full mt-1 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
              Welcome! Sign in coming soon
            </div>
          </div>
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
