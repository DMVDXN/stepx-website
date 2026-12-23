import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Favorites" };

export default function Page() {
  return (
    <ComingSoon
      title="Favorites"
      description="Save the shoes you love. You'll also be able to set a target price and get notified when it drops."
    />
  );
}
