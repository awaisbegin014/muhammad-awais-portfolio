"use client";

import { useEffect, useRef, useState } from "react";

import { accents } from "@/data/theme";

function chooseAccent(name: string) {
  document.documentElement.dataset.accent = name;
  try {
    localStorage.setItem("accent", name);
  } catch {
    // Storage can be blocked. The color still changes for this visit.
  }
}

/** Lets a visitor pick the accent color. It stays open while they try a few. */
export function AccentPicker() {
  const [open, setOpen] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={picker}
      className="relative noscript:hidden"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`grid size-11 place-items-center rounded-lg transition-colors hover:bg-card/60 sm:size-10 ${open ? "bg-card" : ""}`}
      >
        <span className="size-4.5 rounded-full bg-accent" />
        <span className="sr-only">Accent color</span>
      </button>
      {open && (
        <fieldset className="absolute right-0 top-full z-20 mt-1 rounded-lg border-2 border-edge bg-light p-0.5 lg:bottom-full lg:top-auto lg:mb-1 lg:mt-0">
          <legend className="sr-only">Accent color</legend>
          {accents.map((accent) => (
            <label key={accent.name} title={accent.label} className="relative grid size-9 cursor-pointer place-items-center">
              <input
                type="radio"
                name="accent"
                value={accent.name}
                // Only rendered after a click, so the page already knows the saved color.
                defaultChecked={accent.name === (document.documentElement.dataset.accent ?? accents[0].name)}
                onChange={() => chooseAccent(accent.name)}
                className="peer sr-only"
              />
              <span
                className="size-4.5 rounded-full ring-ink ring-offset-2 ring-offset-light peer-checked:ring-2 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-accent"
                style={{ background: `var(--accent-${accent.name})` }}
              />
              <span className="sr-only">{accent.label}</span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
