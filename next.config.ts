import type { NextConfig } from "next";

/** Site statique (out/) : servi par n'importe quel hébergeur, l'API est appelée depuis le navigateur. */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
