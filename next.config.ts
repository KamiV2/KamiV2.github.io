import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML/CSS/JS site to ./out, which
// the GitHub Actions workflow publishes to GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /simple -> /simple/index.html, which Pages serves as-is
  images: { unoptimized: true }, // no image optimization server on Pages
};

export default nextConfig;
