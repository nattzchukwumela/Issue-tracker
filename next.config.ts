import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  swcMinify: true,
  output: "standalone",
  // Add this to help with potential path issues
  poweredByHeader: false,
};

export default nextConfig;
