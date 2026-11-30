import type { NextConfig } from "next";

/**
 * Site statique (dossier out/) : servi par n'importe quel hébergeur, l'API est appelée depuis le navigateur.
 * trailingSlash : chaque page devient un dossier avec index.html (/events/detail/), ce que tout hébergeur sait servir.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
