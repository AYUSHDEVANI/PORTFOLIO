"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { charRevealContainer, charRevealItem } from "@/lib/animations";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "characters" | "words";
  delay?: number;
}

/**
 * Splits text into characters or words and reveals them with a stagger.
 * Respects prefers-reduced-motion (renders plain text).
 */
export function AnimatedText({
  text,
  className,
  as: Tag = "p",
  mode = "characters",
  delay = 0,
}: AnimatedTextProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens = mode === "characters" ? text.split("") : text.split(" ");

  return (
    <motion.div
      className={className}
      variants={charRevealContainer}
      initial="hidden"
      animate="visible"
      custom={delay}
      aria-label={text}
    >
      {tokens.map((token, index) => (
        <span key={index} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={charRevealItem}
            transition={{ delay: delay + index * (mode === "characters" ? 0.015 : 0.04) }}
          >
            {token}
            {mode === "words" && index < tokens.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
