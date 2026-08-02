"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "emerald";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold uppercase tracking-widest transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variants = {
      primary:
        "bg-primary text-on-primary hover:bg-secondary hover:shadow-xl shadow-primary/10",
      secondary:
        "bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant/20",
      outline:
        "border border-primary/10 text-on-surface hover:border-primary bg-transparent",
      ghost:
        "bg-transparent text-on-surface hover:bg-surface-container/50",
      emerald:
        "bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20",
    };

    const sizes = {
      sm: "px-4 py-2 text-[10px]",
      md: "px-6 py-2.5 text-xs",
      lg: "px-10 py-5 text-xs",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
