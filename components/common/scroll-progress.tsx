"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/**
 * Thin emerald progress bar at the very top of the viewport.
 * Tracks scroll position from 0% to 100%.
 */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div className="scroll-progress-bar" style={{ scaleX: progress }} aria-hidden="true" />
  );
}
