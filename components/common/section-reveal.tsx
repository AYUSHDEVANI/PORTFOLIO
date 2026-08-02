"use client";

import { useLayoutEffect, useRef, ReactNode, CSSProperties } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
}

/**
 * Scroll-triggered reveal wrapper.
 *
 * Content is FULLY VISIBLE by default (server-rendered, no inline opacity).
 * After mount, JS "arms" the element (adds `reveal-armed`, which sets
 * opacity 0) and reveals it on intersection (adds `reveal-visible`).
 *
 * If JS fails, hydration breaks, or framer-motion bugs out, the content
 * simply stays visible — it can never be stuck hidden.
 */
export function SectionReveal({
  children,
  className,
  delay = 0,
  once = true,
  amount = 0.1,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.classList.add("reveal-armed");

    let observer: IntersectionObserver | undefined;
    const reveal = () => el.classList.add("reveal-visible");

    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal();
              if (once) observer?.disconnect();
            } else if (!once) {
              el.classList.remove("reveal-visible");
            }
          });
        },
        { threshold: amount, rootMargin: "0px 0px -60px 0px" }
      );
      observer.observe(el);
    } catch {
      reveal();
    }

    // Safety net: never leave content hidden regardless of observer behavior.
    const fallback = setTimeout(reveal, 3000);

    return () => {
      observer?.disconnect();
      clearTimeout(fallback);
    };
  }, [once, amount]);

  const style: CSSProperties | undefined = delay
    ? { transitionDelay: `${delay}s` }
    : undefined;

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
