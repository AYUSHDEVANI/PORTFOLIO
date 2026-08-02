"use client";

/**
 * Fixed noise texture overlay — 3% opacity, pointer-events: none.
 * Adds premium paper-like texture to the entire page.
 */
export function NoiseOverlay() {
  return <div className="noise-overlay" aria-hidden="true" />;
}
