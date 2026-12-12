import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 90],
  },
  // Keep links to the old projects section working.
  redirects: async () => [{ source: "/work", destination: "/projects", permanent: true }],
};

export default nextConfig;
