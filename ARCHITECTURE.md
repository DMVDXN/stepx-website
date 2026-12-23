# StepX — System Architecture

StepX is a **sneaker store**, being rebuilt from the original PHP/MySQL school project on a modern stack. Every original feature stays: catalog, sizes, cart, checkout, promo codes, favorites, reviews, notifications and profiles.

On top of the store, StepX adds **price tracking**: see what a shoe costs on StockX, GOAT, eBay and other sites next to the StepX price, follow its price history, and get notified when it drops.

The original project is preserved on the `original-school-project` branch and the `v1.0-school-project` tag. Its files are also kept in `legacy/` on the `overhaul` branch as a reference while porting.

---

## Goals

- **Sell sneakers:** browse, pick a size, add to cart, apply promo codes and check out (all original features).
- **Engage users:** favorites, reviews, notifications and an editable profile (all original features).
- **Compare prices** *(addition)*: show current prices from other sites next to the StepX price.
- **Track** *(addition)*: price history charts.
- **Alert** *(addition)*: notify users when a favorited shoe drops below a target price or restocks.
- **Scale** to many users and many shoes without the cost of price checks growing per user.
- **Always on:** no part of the system shuts off from inactivity.
- **$0 budget:** free tiers, free APIs and free tools only, until the project has funding.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Web app (frontend + API) | **Next.js 16** (App Router, TypeScript, Tailwind CSS) | Runs natively on Vercel; one codebase for pages and API routes |
| Hosting | **Vercel** | Automatic deploys from GitHub: every push gets a live URL |
| Database | **Neon** (serverless Postgres) | Never pauses the project (only sleeps compute and wakes on demand); plain Postgres, so no lock-in |
| Database access | **Drizzle ORM** | Tables defined in TypeScript and versioned in git with migrations |
| Auth | **Better Auth** | Free, open source, users stored in our own database, no per-user fees |
| Price worker | **GitHub Actions** scheduled workflow | Free for public repos; runs price and deal checks on a schedule (later, if there's budget: an always-on server) |
| Payments | **Stripe** (test mode first) | Real checkout flow without handling card numbers ourselves |
| Images / uploads | Vercel Blob or Cloudflare R2 | When profile pictures and user uploads are added |
| Push alerts | Firebase Cloud Messaging (later) | Free web and mobile push notifications |
| Email notifications | Resend (free tier) | Price-drop and deal emails |
| Monitoring | UptimeRobot (free tier) | Alerts if the site goes down |

### Why not Supabase or Firebase?
- **Supabase:** free projects pause after about a week of inactivity, which takes the site down until someone restores it by hand.
- **Firebase (Firestore):** a NoSQL database with no joins and pay-per-read pricing. Price comparison and history charts are relational and read-heavy, which makes them harder to build and more expensive to run.

## System diagram

```
                ┌──────────────────────────────┐
  Users ───────▶│  Next.js on Vercel           │
  (browser,     │  Store: catalog, shoe pages, │──▶ Stripe (checkout)
   phone)       │  cart, checkout, favorites,  │
                │  reviews, notifications      │
                │  Addition: price comparison  │
                │  and history charts          │
                │  Better Auth (login)         │
                └──────────────┬───────────────┘
                               │ SQL (Drizzle)
                               ▼
                ┌──────────────────────────────┐
                │  Neon Postgres               │
                │  store: users, shoes, cart,  │
                │  orders, promos, favorites,  │
                │  reviews, notifications      │
                │  tracking: sources,          │
                │  listings, price_points      │
                └──────────────▲───────────────┘
                               │ writes prices, reads favorites
                ┌──────────────┴───────────────┐
                │  Price worker (GH Actions)   │
                │  scheduler / job queue       │──▶ eBay Browse API
                │  one adapter per source      │──▶ StockX API / aggregator
                │  each shoe fetched once,     │──▶ X (Twitter) API
                │  not once per user           │──▶ retailer feeds
                │  creates price-drop          │
                │  notifications               │
                └──────────────┬───────────────┘
                               ▼
                     Email / push notifications
```

## Data model (first draft)

**Store** (from the original site):

| Table | Purpose | Key columns |
|---|---|---|
| `user`, `session`, `account` | Managed by Better Auth (replaces old `users`) | id, name, email |
| `shoes` | One row per sneaker model and colorway (old `products`) | id, slug, name, brand, sku, price_cents, image_url, description |
| `cart_items` | A user's cart | user_id, shoe_id, size, quantity |
| `orders`, `order_items` | Completed checkouts | user_id, total_cents, promo_code, status; order_id, shoe_id, size, quantity, price_cents |
| `promo_codes` | Discounts at checkout | code, discount_type (`amount` / `percent`), discount_value, active, expires_at |
| `favorites` | Saved shoes, plus an optional target price for alerts | user_id, shoe_id, size, target_price_cents |
| `reviews` | Star ratings and comments | user_id, shoe_id, rating, comment |
| `notifications` | Review activity, order updates and price-drop alerts | user_id, shoe_id, kind, message, read_at |

**Price tracking** (addition):

| Table | Purpose | Key columns |
|---|---|---|
| `sources` | Where outside prices come from | id, slug (`stockx`, `ebay`, …), name, kind (`resale` / `retail` / `social`) |
| `listings` | A shoe on a specific source | id, shoe_id, source_id, url, external_id |
| `price_points` | Price history, **written only when a price changes** | listing_id, size, price_cents, currency, observed_at |

Prices are stored in **cents as integers** to avoid floating-point rounding errors.

### Original features in the new stack
| Original (PHP) | New |
|---|---|
| Product catalog and detail pages | Kept, plus a "Compare prices" section and price history chart |
| Sizes, cart, quantity controls | Kept |
| Checkout and promo codes | Kept; real payments through Stripe test mode |
| Favorites | Kept; can also set a target price to get price-drop notifications |
| Reviews | Kept |
| Notifications page | Kept; now also gets price-drop and restock notifications |
| Login, signup, profile | Kept, rebuilt with Better Auth |
| Light/dark mode (bottom-left buttons) | Kept, without a flash on page load |
| Search (was non-functional) | Now works |

## Data sources

| Source | Access | Status |
|---|---|---|
| **Sneaker boutiques on Shopify** (Nice Kicks, Undefeated, Shoe Palace, Lapstone & Hammer, …) | Public product data (`/products/<handle>.js`), checked hourly by GitHub Actions, respecting robots.txt | **Live** for 28 listings across 10 stores (`data/store-listings.json`) |
| eBay | Official Browse API (free developer account) | Planned first |
| StockX | Official API (approval needed) or a licensed aggregator | Planned |
| GOAT / Flight Club | Licensed aggregator (e.g. KicksDB) | Planned |
| X (Twitter) restock accounts | X API (paid) | Later |
| Retailers (Nike, Foot Locker, …) | Feeds / affiliate networks | Later |

**Rule:** use official or licensed APIs only. Scraping sites against their terms gets blocked and puts the project at risk.

## Scaling principles

1. **Fetch per shoe, not per user.** 500 users favoriting one shoe costs one price check.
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

**The budget is $0.** Everything below is free; paid upgrades wait until the project has money behind it.

| Piece | Free option | Limit to watch |
|---|---|---|
| Hosting | Vercel Hobby | Non-commercial use only, so affiliate income waits for a paid plan |
| Database | Neon free tier | ~0.5 GB, so store only price changes |
| Scheduled jobs | GitHub Actions (public repo) | Runs every 5+ minutes at best; timing can drift |
| Price data | StockX API (if approved), StockX 2019 Kaggle dataset, user-submitted prices | Approval for StockX |
| Deals | RSS feeds, Instagram Business Discovery API, "Submit a deal" form | Meta app setup |
| Deal parsing | Rule-based parser (regex + catalog matching) | Messy post formats |
| Email | Resend free tier | Monthly send limit |

**Not used while the budget is $0:** X API read access, paid data aggregators, AI APIs, Vercel Pro, always-on servers.

## Roadmap

**Store (original features first)**
1. **Foundation:** Next.js app, StepX branding, banners, dark mode, catalog, shoe pages and search, deployed to Vercel. ← *current*
2. **Database:** Neon + Drizzle, move the catalog into Postgres.
3. **Accounts:** Better Auth sign up and login, profile page.
4. **Cart:** sizes, add to cart, quantity controls.
5. **Checkout:** promo codes, Stripe test-mode payments, order success page.
6. **Favorites, reviews, notifications.**

**Price tracking (addition)**

7. **First price source:** eBay adapter and worker, "Compare prices" section, price history charts.
8. **Price-drop notifications** for favorites with a target price: on-site first, then email and push.
9. **More sources:** StockX / aggregator, X restock accounts, retailers.

## Saved for later: automatic deals feed

Centralize sneaker sales that are posted across deal pages, so StepX shows them automatically on a **Deals** page and in a **Where to buy** list on each shoe page.

- **Pipeline:** GitHub Actions runs every ~15 minutes → fetch new posts → parse shoe, store, price, old price, code and link → match to the catalog → save new deals, expire old ones → notify users who favorited that shoe.
- **Free automatic sources:** RSS feeds (Sneaker News, Nice Kicks, Slickdeals searches), Reddit deal subreddits (RSS), Instagram Business Discovery API, followed Discord announcement channels, Telegram channels, Bluesky.
- **X (Twitter):** no free automatic route (reading requires the paid API). Follow the same deal pages on Instagram, Telegram or Discord instead.
- **Parser:** rule-based (regex + catalog matching), tested against real example posts. A good piece to write by hand.
- **New table:** `deals` (shoe_id, store, price_cents, was_price_cents, code, url, source, posted_at, expires_at).
