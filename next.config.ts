import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/film", destination: "/", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
          },
        ],
      },
      ...(process.env.NODE_ENV === "production"
        ? ["motion", "hd", "frames", "sequence", "projects"].map((folder) => ({
            source: "/" + folder + "/:path*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=3600, must-revalidate",
              },
            ],
          }))
        : []),
    ];
  },
  turbopack: { root: process.cwd() },
};
export default config;
