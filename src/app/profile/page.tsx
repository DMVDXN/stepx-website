import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Profile" };

export default function Page() {
  return <ComingSoon title="Profile" description="View and edit your name, email and alert settings." />;
}
