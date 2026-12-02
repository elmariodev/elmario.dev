// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://elmario.dev",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Project screenshots live in R2 behind assets.elmario.dev; the build
  // downloads them once and writes resized copies next to the page.
  image: {
    domains: ["assets.elmario.dev"],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Montserrat",
      cssVariable: "--font-montserrat",
      weights: [400, 500, 600, 700, 900],
      styles: ["normal"],
      subsets: ["latin"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Archivo Black",
      cssVariable: "--font-archivo-black",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: [400, 700],
      styles: ["normal"],
      subsets: ["latin"],
      display: "swap",
    },
  ],
});
