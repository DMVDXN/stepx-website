"use client";

import { useLayoutEffect } from "react";

function setTheme(theme: "light" | "dark") {
  localStorage.setItem("theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
}

/** Moon and sun buttons stacked in the bottom-left corner, like the original site. */
export function ThemeButtons() {
  // In development, React's Strict Mode remount clears the attribute the inline
  // script set on <html>; re-apply it. No-op in production.
  useLayoutEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const button =
    "grid size-14 place-items-center rounded-full bg-[#ddd] text-black shadow-md transition-colors hover:bg-[#ccc] dark:bg-white dark:hover:bg-[#ddd]";

  return (
    <div className="fixed bottom-5 left-5 z-30 flex flex-col gap-2.5">
      <button type="button" onClick={() => setTheme("dark")} aria-label="Dark mode" title="Dark mode" className={button}>
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </button>
      <button type="button" onClick={() => setTheme("light")} aria-label="Light mode" title="Light mode" className={button}>
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
    </div>
  );
}
