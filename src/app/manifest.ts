import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mana Pelli — Surya & Shivani",
    short_name: "Mana Pelli",
    description:
      "శ్రీరస్తు శుభమస్తు · The wedding invitation of Surya and Shivani, on 13 December 2026.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF7F0",
    theme_color: "#28533B",
    lang: "en-IN",
    dir: "ltr",
    categories: ["lifestyle", "events"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
