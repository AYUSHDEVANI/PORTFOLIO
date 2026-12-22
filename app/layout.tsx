import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/latin-400-italic.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { preload } from "react-dom";
import { origin, indexable } from "./site";

export const viewport: Viewport = {
  themeColor: "#050709",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: "Ayush Devani" }],
  robots: { index: indexable, follow: indexable },
  description:
    "Ayush Devani, AI/ML engineer based in Ahmedabad. Explore projects in multimodal search, AI agents and retrieval, from industrial maintenance to meeting notes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  preload("/hd/poster.webp?v=2", { as: "image", fetchPriority: "high" });
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={[GeistSans.variable, GeistMono.variable].join(" ")}>
        {children}
      </body>
    </html>
  );
}
