import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  devIndicators: false,
  turbopack: { root: path.resolve(__dirname, "..") },
};

export default config;
