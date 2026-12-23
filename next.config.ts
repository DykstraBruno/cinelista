import type { NextConfig } from "next";

// Definida apenas no workflow do GitHub Pages, que serve o site em /<repositório>.
const basePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = basePath ? { output: "export", basePath } : {};

export default nextConfig;
