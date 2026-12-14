"use client";

import { PixelIcon } from "./PixelIcon";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
  };
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The switch still works for this visit.
  }
  if (document.startViewTransition) document.startViewTransition(apply);
  else apply();
}

/**
 * Switches between light and dark. Both labels are rendered and CSS shows the
 * right one, because the server can't know which theme the visitor saved.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`flex items-center gap-3 rounded-lg p-2.5 font-medium sm:p-2 transition-colors hover:bg-card/60 noscript:hidden ${className}`}
    >
      <span className="flex items-center gap-3 dark:hidden">
        <PixelIcon name="moon" />
        <span className="max-lg:sr-only">Dark mode</span>
      </span>
      <span className="hidden items-center gap-3 dark:flex">
        <PixelIcon name="sun" />
        <span className="max-lg:sr-only">Light mode</span>
      </span>
    </button>
  );
}
