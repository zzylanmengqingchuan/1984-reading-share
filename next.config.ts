import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/1984-reading-share",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
