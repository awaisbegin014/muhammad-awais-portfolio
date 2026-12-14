"use client";

import { useEffect, useRef } from "react";

/** A short silent clip of a project in use. It plays while on screen, unless the visitor prefers less motion. */
export function DemoClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Browsers can refuse to autoplay, for example to save battery. The controls still work.
        if (entry.isIntersecting) element.play().catch(() => {});
        else element.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      aria-label={label}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      controls
      preload="none"
      className="h-auto w-full dark:brightness-90"
    />
  );
}
