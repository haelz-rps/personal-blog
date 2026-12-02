import type { NextConfig } from "next";

// No GitHub Pages o site fica em um subcaminho (ex.: /personal-blog).
// O workflow informa o prefixo; localmente fica vazio.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
