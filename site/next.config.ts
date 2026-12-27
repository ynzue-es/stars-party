import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Le site importe les icônes, photos et illustrations de l'app au lieu de les recopier : la racine est le dépôt.
  turbopack: {
    root: path.resolve(__dirname, ".."),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Tout le site est statique : exporté en fichiers, servi tel quel, sans serveur Node en production.
  output: "export",
  // Pas d'optimiseur d'images sans serveur : les photos et captures sont déjà réduites.
  images: { unoptimized: true },
};

export default nextConfig;
