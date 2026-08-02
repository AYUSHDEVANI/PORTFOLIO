"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useIsDesktop } from "@/hooks/use-media-query";
import { useMousePosition } from "@/hooks/use-mouse-position";

/**
 * Custom cursor for desktop only.
 * Changes size and shows label text on different hover states.
 */
export function CustomCursor() {
  const isDesktop = useIsDesktop();
  const { x, y } = useMousePosition();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorX = useSpring(useMotionValue(0), springConfig);
  const cursorY = useSpring(useMotionValue(0), springConfig);
  const ringX = useSpring(useMotionValue(0), { damping: 30, stiffness: 150 });
  const ringY = useSpring(useMotionValue(0), { damping: 30, stiffness: 150 });

  useEffect(() => {
    cursorX.set(x);
    cursorY.set(y);
    ringX.set(x);
    ringY.set(y);
  }, [x, y, cursorX, cursorY, ringX, ringY]);

  useEffect(() => {
    if (!isDesktop) return;

    const hoverTargets = document.querySelectorAll(
      "a, button, [data-cursor], input, textarea, select"
    );

    const handleEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.setAttribute("data-hover", "true");
      }
      if (ringRef.current) {
        ringRef.current.classList.add("cursor-hover");
      }
    };

    const handleLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.removeAttribute("data-hover");
      }
      if (ringRef.current) {
        ringRef.current.classList.remove("cursor-hover");
      }
    };

    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <>
      {/* Dot */}
      <motion.div ref={cursorRef} className="custom-cursor" style={{ x: cursorX, y: cursorY }}>
        <div className="cursor-dot" />
      </motion.div>

      {/* Ring */}
      <motion.div className="custom-cursor" style={{ x: ringX, y: ringY }}>
        <div ref={ringRef} className="cursor-ring" />
      </motion.div>
    </>
  );
}
