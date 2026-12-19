import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export lets us host on Render.com Static Site ($0/mo, always on, zero cold starts).
  // When adding server-side features (e.g. live RSVP email confirmations / admin API),
  // remove `output: "export"` and deploy as a Render Web Service.
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
