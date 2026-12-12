import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 90],
  },
  // Keep links to the old section pages working.
  redirects: async () => [
    { source: "/work", destination: "/projects", permanent: true },
    { source: "/experience", destination: "/#experience", permanent: true },
    { source: "/about", destination: "/#skills", permanent: true },
  ],
};

export default nextConfig;
