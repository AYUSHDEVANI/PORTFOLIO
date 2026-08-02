import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const baseClasses =
  "w-full bg-transparent border-0 border-b border-black/10 focus:border-secondary focus:ring-0 focus:outline-none transition-colors py-4 text-xl placeholder:text-black/20";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

/**
 * Bottom-border minimalist input matching the Stitch contact form.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="group space-y-2">
        <label
          htmlFor={id}
          className="text-secondary block text-[9px] font-semibold tracking-[0.3em] uppercase"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={id}
          className={cn(baseClasses, error && "border-error focus:border-error", className)}
          suppressHydrationWarning
          {...props}
        />
        {error && <p className="text-error mt-1 text-[11px]">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

/**
 * Bottom-border minimalist textarea matching the Stitch contact form.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="group space-y-2">
        <label
          htmlFor={id}
          className="text-secondary block text-[9px] font-semibold tracking-[0.3em] uppercase"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={id}
          className={cn(
            baseClasses,
            "resize-none",
            error && "border-error focus:border-error",
            className
          )}
          suppressHydrationWarning
          {...props}
        />
        {error && <p className="text-error mt-1 text-[11px]">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
