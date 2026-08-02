import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "glass" | "emerald";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center px-3 py-1 rounded-full text-[9px] font-semibold tracking-[0.2em] uppercase transition-colors";

  const variants = {
    default: "bg-surface-container text-on-surface-variant border border-outline-variant/20",
    secondary: "bg-secondary/10 text-secondary font-bold",
    outline: "border border-outline-variant/30 text-on-surface-variant bg-white/50 backdrop-blur-sm",
    glass: "glass-morphic text-white border-white/20",
    emerald: "bg-secondary text-white border-none shadow-sm",
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </div>
  );
}
