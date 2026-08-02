"use client";

import { ReactNode } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ParallaxWrapperProps {
  children: ReactNode;
  className?: string;
  /** Pixels of travel when scrolled past (positive = slower/moves up, negative = moves down). */
  offset?: number;
}

/**
 * Subtle background parallax using Framer Motion's scroll-driven transforms.
 * Translates content vertically between -offset and offset as it passes the viewport.
 */
export function ParallaxWrapper({ children, className, offset = 60 }: ParallaxWrapperProps) {
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} style={{ y: y as MotionValue<number> }}>
      {children}
    </motion.div>
  );
}
