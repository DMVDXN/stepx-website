// Database tables for StepX. See ARCHITECTURE.md, "Data model".
// Auth tables (user, session, account) will be added by Better Auth in the accounts step.
import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  uniqueIndex,
  index,
  pgEnum,
} from "drizzle-orm/pg-core";

export const sourceKind = pgEnum("source_kind", ["resale", "retail", "social"]);

export const shoes = pgTable("shoes", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  sku: text("sku"),
  referencePriceCents: integer("reference_price_cents"),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sources = pgTable("sources", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  kind: sourceKind("kind").notNull(),
});

/** A shoe as it appears on one source (e.g. the Black Toe page on StockX). */
export const listings = pgTable(
  "listings",
  {
    id: serial("id").primaryKey(),
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    sourceId: integer("source_id").notNull().references(() => sources.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    externalId: text("external_id"),
  },
  (t) => [uniqueIndex("listings_shoe_source_idx").on(t.shoeId, t.sourceId)],
);

/** Price history. The worker only inserts a row when the price changes. */
export const pricePoints = pgTable(
  "price_points",
  {
    id: serial("id").primaryKey(),
    listingId: integer("listing_id").notNull().references(() => listings.id, { onDelete: "cascade" }),
    size: text("size"),
    priceCents: integer("price_cents").notNull(),
    currency: text("currency").notNull().default("USD"),
    observedAt: timestamp("observed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("price_points_listing_time_idx").on(t.listingId, t.observedAt)],
);

/** Shoes a user follows (replaces the old favorites table). */
export const watchlist = pgTable(
  "watchlist",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    size: text("size"),
    targetPriceCents: integer("target_price_cents"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("watchlist_user_shoe_size_idx").on(t.userId, t.shoeId, t.size)],
);

/** Price-drop and restock notifications (replaces the old notifications page). */
export const alerts = pgTable(
  "alerts",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // "price_drop" | "restock" | "target_hit"
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    readAt: timestamp("read_at", { withTimezone: true }),
  },
  (t) => [index("alerts_user_idx").on(t.userId, t.createdAt)],
);

/** Carried over from the original site. */
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
