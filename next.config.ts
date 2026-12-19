import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 100] },
  // The dev badge would appear in Playwright captures used for pixel comparison.
  devIndicators: false,
  // The project was created with --no-agents-md; stop `next dev` from generating AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
