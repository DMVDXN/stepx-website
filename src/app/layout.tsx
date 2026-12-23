import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header } from "@/components/header";
import { ThemeButtons } from "@/components/theme-toggle";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "StepX — Sneaker Price Tracker", template: "%s · StepX" },
  description:
    "Compare sneaker prices across StockX, GOAT, eBay and more. Track price history and get alerts when prices drop.",
};

// Runs before first paint: saved choice first, otherwise the system setting.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8 text-center text-sm text-muted">
          StepX · Sneaker price tracker · Prices shown are for reference until live sources are connected.
        </footer>
        <ThemeButtons />
      </body>
    </html>
  );
}
