import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/React-Portfolio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
