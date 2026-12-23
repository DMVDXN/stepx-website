import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Watchlist" };

export default function Page() {
  return <ComingSoon title="Watchlist" description="Follow the shoes you want and set a target price. It replaces Favorites from the original site." />;
}
