"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "@/components/common/theme-provider";

/**
 * Client-side providers container.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
