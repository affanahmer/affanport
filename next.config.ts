
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate static files for GitHub Pages
  output: "export",

  // Your repository name
  basePath: "/affanport",

  // GitHub Pages does not provide Next.js image optimization
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
