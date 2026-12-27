import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site has no server code, so build it to plain files in out/ for Cloudflare to serve
  output: "export",
};

export default nextConfig;
