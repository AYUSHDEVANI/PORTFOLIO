import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Enable premium hover lift + shadow. */
  hoverable?: boolean;
  /** Rounded-[40px] large-card variant. */
  large?: boolean;
}

/**
 * Premium card with Stitch styling: 22px (or 40px) radius, border, premium shadow,
 * and optional hover lift with cubic-bezier(0.16, 1, 0.3, 1).
 */
export function Card({ children, className, hoverable = false, large = false }: CardProps) {
  return (
    <div
      className={cn(
        large ? "rounded-card-xl" : "rounded-card",
        "bg-surface-container border-outline-variant/10 border",
        hoverable && "premium-card",
        !hoverable && "premium-shadow",
        className
      )}
    >
      {children}
    </div>
  );
}
