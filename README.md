# StepX

StepX is a sneaker store: browse shoes, pick a size, add to cart, check out with promo codes, favorite and review pairs. It's being rebuilt on a modern stack, with a new **price comparison** feature that shows what each shoe goes for on StockX, GOAT, eBay and other sites and notifies you when a favorite drops.

> **Looking for the original school project?** The PHP/MySQL version is preserved on the [`original-school-project`](../../tree/original-school-project) branch and the `v1.0-school-project` tag. Its files are also in [`legacy/`](legacy/).

See [ARCHITECTURE.md](ARCHITECTURE.md) for the system design, data model, and roadmap.

## Tech stack

Next.js 16 · TypeScript · Tailwind CSS · Neon Postgres · Drizzle ORM · Better Auth (planned) · hosted on Vercel

## Run locally

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # add your Neon DATABASE_URL (optional for now)
npm run dev                  # http://localhost:3000
```

### Database commands (after DATABASE_URL is set)

```bash
npm run db:generate   # create a migration from src/db/schema.ts
npm run db:migrate    # apply migrations to Neon
npm run db:seed       # load the starter catalog
npm run db:studio     # browse the database in your browser
```

## Credits

Developer: Daniel Onyejiekwe
