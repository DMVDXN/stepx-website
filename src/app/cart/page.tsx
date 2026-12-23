import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Cart" };

export default function Page() {
  return (
    <ComingSoon
      title="Cart"
      description="Your cart, quantity controls, promo codes and checkout, just like the original StepX."
    />
  );
}
