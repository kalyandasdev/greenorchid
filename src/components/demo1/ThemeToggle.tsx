"use client";

import { useSyncExternalStore } from "react";
import { D1_ROOT_ID, D1_THEME_KEY } from "./theme";

type Theme = "dark" | "light";

function readTheme(): Theme {
  return document.getElementById(D1_ROOT_ID)?.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const root = document.getElementById(D1_ROOT_ID);
  if (!root) return () => {};
  const mo = new MutationObserver(onChange);
  mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/** Sun / moon button that switches Demo 1 between its dark and bright colour themes. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    const root = document.getElementById(D1_ROOT_ID);
    if (!root) return;
    root.dataset.theme = next;
    try {
      localStorage.setItem(D1_THEME_KEY, next);
    } catch {
      /* storage unavailable: the choice just isn't remembered */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next === "light" ? "bright" : "dark"} colours`}
      title={next === "light" ? "Bright colours" : "Dark colours"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-d1-text/20 text-d1-accent-soft transition-colors hover:border-d1-accent hover:bg-d1-accent hover:text-d1-on-accent ${className}`}
    >
      {theme === "dark" ? (
        // sun: switch to bright
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" strokeLinecap="round" />
        </svg>
      ) : (
        // moon: switch to dark
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
