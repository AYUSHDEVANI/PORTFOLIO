import type { Metadata } from "next";

const domain =
  process.env.VERCEL_ENV === "production"
    ? "ayush-devani.vercel.app"
    : process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = new URL(
  process.env.SITE_URL ||
    (domain ? "https://" + domain : "http://localhost:3000"),
);
if (
  !["http:", "https:"].includes(url.protocol) ||
  url.pathname !== "/" ||
  url.search ||
  url.hash ||
  url.username ||
  url.password
)
  throw new Error(
    "Set SITE_URL to the site origin without a path, credentials or query.",
  );
export const origin = url.origin;
export const indexable =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  url.protocol === "https:" &&
  !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const images = [
    {
      url: origin + "/share",
      width: 1200,
      height: 630,
      alt: "Ayush Devani — AI & Machine Learning Engineer",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: origin + path },
    openGraph: {
      type: "website",
      url: origin + path,
      siteName: "Ayush Devani",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
