import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Notifications" };

export default function Page() {
  return (
    <ComingSoon
      title="Notifications"
      description="Your reviews, order updates, and price-drop alerts for your favorites."
    />
  );
}
