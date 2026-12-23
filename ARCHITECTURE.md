# StepX — System Architecture

StepX is being rebuilt from a PHP/MySQL sneaker store (the original school project) into a **sneaker price tracker**: one place to see what a shoe costs across resale markets and retailers, track its price over time, and get alerted when it drops.

The original project is preserved on the `original-school-project` branch and the `v1.0-school-project` tag. Its files are also kept in `legacy/` on the `overhaul` branch as a reference while porting.

---

## Goals

- **Compare** current prices for a shoe across sources (StockX, eBay, GOAT, retailers, etc.).
- **Track** price history and show it as charts.
- **Alert** users when a shoe on their watchlist hits a target price or restocks.
- **Scale** to many users and many shoes without the cost of price checks growing per user.
- **Always on:** no part of the system shuts off from inactivity.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Web app (frontend + API) | **Next.js 16** (App Router, TypeScript, Tailwind CSS) | Runs natively on Vercel; one codebase for pages and API routes |
| Hosting | **Vercel** | Automatic deploys from GitHub: every push gets a live URL |
| Database | **Neon** (serverless Postgres) | Never pauses the project (only sleeps compute and wakes on demand); plain Postgres, so no lock-in |
| Database access | **Drizzle ORM** | Tables defined in TypeScript and versioned in git with migrations |
| Auth | **Better Auth** | Free, open source, users stored in our own database, no per-user fees |
| Price worker | Separate always-on Node service (Railway / Fly.io) | Long-running price checks don't fit Vercel's short request functions |
| Images / uploads | Vercel Blob or Cloudflare R2 | When profile pictures and user uploads are added |
| Push alerts | Firebase Cloud Messaging (later) | Free web and mobile push notifications |
| Monitoring | UptimeRobot / Better Stack | Alerts if the site or worker goes down |

### Why not Supabase or Firebase?
- **Supabase:** free projects pause after about a week of inactivity, which takes the site down until someone restores it by hand.
- **Firebase (Firestore):** a NoSQL database with no joins and pay-per-read pricing. Price comparison and history charts are relational and read-heavy, which makes them harder to build and more expensive to run.

## System diagram

```
                ┌──────────────────────────────┐
  Users ───────▶│  Next.js on Vercel           │
  (browser,     │  • pages (catalog, shoe,     │
   phone)       │    watchlist, alerts)        │
                │  • API routes / server       │
                │    actions                   │
                │  • Better Auth (login)       │
                └──────────────┬───────────────┘
                               │ SQL (Drizzle)
                               ▼
                ┌──────────────────────────────┐
                │  Neon Postgres               │
                │  users · shoes · sources ·   │
                │  listings · price_points ·   │
                │  watchlist · alerts          │
                └──────────────▲───────────────┘
                               │ writes prices, reads watchlists
                ┌──────────────┴───────────────┐
                │  Price worker (always on)    │
                │  • scheduler / job queue     │
                │  • one adapter per source    │──▶ eBay Browse API
                │  • dedupe: each shoe fetched │──▶ StockX API / aggregator
                │    once, not once per user   │──▶ X (Twitter) API
                │  • fires alerts on drops     │──▶ retailer feeds
                └──────────────┬───────────────┘
                               ▼
                     Email / push notifications
```

## Data model (first draft)

| Table | Purpose | Key columns |
|---|---|---|
| `user`, `session`, `account` | Managed by Better Auth | id, name, email |
| `shoes` | One row per sneaker model and colorway | id, slug, name, brand, sku (style code), retail_price, image_url, description |
| `sources` | Where prices come from | id, slug (`stockx`, `ebay`, …), name, kind (`resale` / `retail` / `social`) |
| `listings` | A shoe on a specific source | id, shoe_id, source_id, url, external_id |
| `price_points` | Price history, **written only when a price changes** | listing_id, size, price_cents, currency, observed_at |
| `watchlist` | What each user follows (replaces old *favorites*) | user_id, shoe_id, size, target_price_cents |
| `alerts` | Notifications sent to users (replaces old *notifications*) | user_id, shoe_id, kind, message, read_at |
| `reviews` | Carried over from the original site | user_id, shoe_id, rating, comment |

Prices are stored in **cents as integers** to avoid floating-point rounding errors.

### What happened to the old features
| Original (PHP) | New |
|---|---|
| Product catalog | Shoe catalog with lowest price across sources |
| Favorites | Watchlist with optional target price |
| Notifications page | Price-drop and restock alerts |
| Reviews | Kept |
| Cart, checkout, promo codes | Removed. StepX links out to where you buy |
| Light/dark mode | Kept, without a flash on page load |

## Data sources

| Source | Access | Status |
|---|---|---|
| eBay | Official Browse API (free developer account) | Planned first |
| StockX | Official API (approval needed) or a licensed aggregator | Planned |
| GOAT / Flight Club | Licensed aggregator (e.g. KicksDB) | Planned |
| X (Twitter) restock accounts | X API (paid) | Later |
| Retailers (Nike, Foot Locker, …) | Feeds / affiliate networks | Later |

**Rule:** use official or licensed APIs only. Scraping sites against their terms gets blocked and puts the project at risk.

## Scaling principles

1. **Fetch per shoe, not per user.** 500 users watching one shoe costs one price check.
2. **Store changes only.** A new `price_points` row only when the price moves; roll old history up into daily highs and lows.
3. **Keep the web app thin.** Vercel serves pages; heavy and scheduled work runs in the worker.
4. **Cache public pages.** Catalog and shoe pages are cached (Next.js Cache Components) and refreshed when the worker records new prices.
5. **Respect rate limits.** Each source adapter has its own schedule and limits.

## Environments and deploys

| Branch | Deploys to |
|---|---|
| `overhaul` | Vercel **preview** URL that updates on every push |
| `main` | Vercel **production** (after the overhaul is merged) |

Secrets (database URL, API keys) live in Vercel's Environment Variables and a local `.env.local`, which is never committed. See `.env.example`.

## Cost plan

| Stage | Setup | Approx. cost |
|---|---|---|
| Building | Vercel Hobby, Neon free, worker run locally | $0 |
| Public launch | Vercel Pro, Neon paid (sleep off), small always-on worker, uptime monitoring | ~$45–60/mo + data API costs |

## Roadmap

1. **Foundation:** Next.js app, StepX branding, dark mode, catalog and shoe pages, deployed to Vercel. ← *current*
2. **Database:** Neon + Drizzle, move the catalog into Postgres.
3. **Accounts:** Better Auth sign up and login, profile page.
4. **Watchlist:** follow shoes, set target prices.
5. **First price source:** eBay adapter and worker, price history charts.
6. **Alerts:** email first, then push.
7. **More sources:** StockX / aggregator, X restock accounts, retailers.
