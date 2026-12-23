// Loads the starter catalog and price sources into the database.
// Run with: npm run db:seed
import { config } from "dotenv";
config({ path: ".env.local" });
import { db } from "./index";
import * as schema from "./schema";
import { shoes, sources } from "../lib/catalog";

async function main() {
  await db()
    .insert(schema.sources)
    .values(sources.map((s) => ({ slug: s.slug, name: s.name, kind: s.kind })))
    .onConflictDoNothing();

  await db()
    .insert(schema.shoes)
    .values(
      shoes.map((s) => ({
        slug: s.slug,
        name: s.name,
        brand: s.brand,
        sku: s.sku,
        priceCents: s.priceCents,
        imageUrl: s.image,
        description: s.description,
      })),
    )
    .onConflictDoNothing();

  console.log(`Seeded ${sources.length} sources and ${shoes.length} shoes.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
