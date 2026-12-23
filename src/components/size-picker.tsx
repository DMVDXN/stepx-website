"use client";

import { useState } from "react";

/** Size buttons + Add to Cart, ported from the original product page. */
export function SizePicker({ sizes }: { sizes: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  function addToCart() {
    if (!selected) {
      setMessage("Pick a size first.");
      return;
    }
    // TODO (roadmap step 4): save to the cart_items table once accounts exist.
    setMessage(`Size ${selected} selected. The cart is coming back once accounts are added.`);
  }

  return (
    <div>
      <p className="mb-2 text-sm font-semibold">Select Size</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => {
              setSelected(size);
              setMessage(null);
            }}
            aria-pressed={selected === size}
            className={`rounded-lg px-2 py-2 text-xs font-semibold ring-1 transition-colors ${
              selected === size
                ? "bg-foreground text-background ring-foreground"
                : "bg-surface ring-border hover:ring-foreground"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={addToCart}
        className="mt-5 w-full rounded-full bg-brand py-3 font-semibold text-black transition-colors hover:bg-brand-strong hover:text-white"
      >
        Add to Cart
      </button>
      {message && (
        <p role="status" className="mt-2 text-center text-sm text-muted">
          {message}
        </p>
      )}
    </div>
  );
}
