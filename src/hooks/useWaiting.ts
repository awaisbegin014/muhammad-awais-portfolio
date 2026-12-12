"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True while an element is still below the screen, so its entrance can play
 * when it arrives. Starts false: without JavaScript everything stays visible.
 */
export function useWaiting(element: RefObject<HTMLElement | null>, threshold = 0.35) {
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (!element.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setWaiting(!entry.isIntersecting && entry.boundingClientRect.top > 0);
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element, threshold]);

  return waiting;
}
