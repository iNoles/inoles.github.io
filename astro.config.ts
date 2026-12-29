/* eslint-disable */
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import partytown from "@astrojs/partytown";

export default defineConfig({
  site: "https://inoles.github.io",
  image: {
  remotePatterns: [
    { protocol: "https", hostname: "raw.githubusercontent.com" },
    { protocol: "https", hostname: "opengraph.githubassets.com" },
  ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [{
    provider: fontProviders.google(),
    name: "Inter",
    cssVariable: "--font-inter",
  }],
  integrations: [partytown({ config: { forward: ["dataLayer.push", "gtag"] } })],
});
