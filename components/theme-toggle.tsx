"use client";

import { useSyncExternalStore } from "react";

type Theme = "night" | "paper";

// The theme lives on <html data-theme>, set before first paint by the inline
// script in app/layout.tsx. This button reads it from there and writes it back.
function readTheme(): Theme {
  return document.documentElement.dataset.theme === "paper" ? "paper" : "night";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

/** Switches between the Night and Paper palettes and remembers the choice. */
export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "night");
  const next: Theme = theme === "night" ? "paper" : "night";
  const label = `Switch to ${next} theme`;

  return (
    <button
      type="button"
      className="theme-btn"
      aria-label={label}
      title={label}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {
          // Storage is blocked: the choice still lasts for this visit.
        }
      }}
    >
      {theme === "night" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
