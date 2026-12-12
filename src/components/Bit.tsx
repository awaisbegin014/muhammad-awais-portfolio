"use client";

import { useEffect, useRef } from "react";

export type Mood = "idle" | "busy" | "happy" | "sad";

const eyes: Record<Mood, string> = {
  idle: "M44 37v12M76 37v12",
  busy: "M38 43h12M70 43h12",
  happy: "M37 47q7-11 14 0M69 47q7-11 14 0",
  sad: "M37 41q7 11 14 0M69 41q7 11 14 0",
};

/** Bit's drawing, 120 by 170, for placing inside another SVG. */
export function BitFigure({ mood = "idle" }: { mood?: Mood }) {
  const face = useRef<SVGGElement>(null);

  // Bit watches the pointer.
  useEffect(() => {
    const look = (event: PointerEvent) => {
      if (!face.current) return;
      const box = face.current.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(distance / 40, 5);
      face.current.style.setProperty("--look-x", `${(x / distance) * reach}px`);
      face.current.style.setProperty("--look-y", `${(y / distance) * reach}px`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <g stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M60 18V7" />
      <circle className="bit-antenna" cx="60" cy="6" r="5" fill="var(--color-accent)" />
      <path className="bit-arm" d="M22 92Q4 102 12 124" strokeWidth="7" stroke="var(--color-soft)" />
      <path className="bit-arm" d="M98 92Q116 102 108 124" strokeWidth="7" stroke="var(--color-soft)" style={{ animationDelay: "-1.5s" }} />
      <path d="M44 134v20M76 134v20" strokeWidth="7" stroke="var(--color-soft)" />
      <path d="M34 160h20v-8H34zM66 160h20v-8H66z" fill="var(--color-ink)" />
      <path d="M12 34h8v18h-8zM100 34h8v18h-8z" fill="var(--color-deep)" />
      <rect x="20" y="18" width="80" height="54" rx="10" fill="var(--color-light)" />
      <rect x="28" y="26" width="64" height="38" rx="6" fill="var(--color-ink)" />
      <g ref={face} className="bit-eyes">
        <path className="bit-blink" d={eyes[mood]} stroke="var(--color-light)" strokeWidth="6" />
      </g>
      <path d="M50 72h20v8H50z" fill="var(--color-deep)" />
      <rect x="24" y="80" width="72" height="56" rx="9" fill="var(--color-light)" />
      <rect x="36" y="92" width="48" height="22" rx="4" fill="var(--color-card)" strokeWidth="2" />
      <path d="M43 98l6 5-6 5M56 108h16" strokeWidth="2.5" stroke="var(--color-accent)" />
      <path d="M38 124h6M50 124h6" stroke="var(--color-deep)" strokeWidth="5" />
    </g>
  );
}

export function Bit({ mood, className = "w-28" }: { mood?: Mood; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-2 -2 124 166" className={`h-auto shrink-0 ${className}`}>
      <BitFigure mood={mood} />
    </svg>
  );
}
