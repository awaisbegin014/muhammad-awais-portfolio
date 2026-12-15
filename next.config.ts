import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 90],
  },
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // Keep links to the old projects section working.
  redirects: async () => [{ source: "/work", destination: "/projects", permanent: true }],
};

export default nextConfig;
