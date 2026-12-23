// Database tables for StepX. See ARCHITECTURE.md, "Data model".
// Store tables come from the original site; tracking tables are the price-tracking addition.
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
  boolean,
} from "drizzle-orm/pg-core";

export const sourceKind = pgEnum("source_kind", ["resale", "retail", "social"]);

export const shoes = pgTable("shoes", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  sku: text("sku"),
  priceCents: integer("price_cents").notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ── Store ────────────────────────────────────────────────────────────────

export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    size: text("size").notNull(),
    quantity: integer("quantity").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("cart_user_shoe_size_idx").on(t.userId, t.shoeId, t.size)],
);

export const discountType = pgEnum("discount_type", ["amount", "percent"]);

export const promoCodes = pgTable("promo_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  discountType: discountType("discount_type").notNull(),
  /** Cents for "amount", whole percent for "percent". */
  discountValue: integer("discount_value").notNull(),
  active: boolean("active").notNull().default(true),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  subtotalCents: integer("subtotal_cents").notNull(),
  discountCents: integer("discount_cents").notNull().default(0),
  totalCents: integer("total_cents").notNull(),
  promoCode: text("promo_code"),
  status: text("status").notNull().default("pending"), // "pending" | "paid" | "cancelled"
  stripeSessionId: text("stripe_session_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  shoeId: integer("shoe_id").notNull().references(() => shoes.id),
  size: text("size").notNull(),
  quantity: integer("quantity").notNull(),
  /** Price at the time of purchase, so later price changes don't rewrite history. */
  priceCents: integer("price_cents").notNull(),
});

// ── Price tracking (addition) ────────────────────────────────────────────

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

// ── Favorites, notifications, reviews (original features) ───────────────

/** Saved shoes. A target price turns on price-drop notifications for it. */
export const favorites = pgTable(
  "favorites",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    size: text("size"),
    targetPriceCents: integer("target_price_cents"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("favorites_user_shoe_size_idx").on(t.userId, t.shoeId, t.size)],
);

/** Review activity, order updates, and price-drop / restock alerts. */
export const notifications = pgTable(
  "notifications",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    shoeId: integer("shoe_id").references(() => shoes.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // "review" | "order" | "price_drop" | "restock" | "target_hit"
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    readAt: timestamp("read_at", { withTimezone: true }),
  },
  (t) => [index("notifications_user_idx").on(t.userId, t.createdAt)],
);

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
