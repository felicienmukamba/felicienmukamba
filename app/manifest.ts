import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Ingénieur Logiciel, AI Engineer & Fondateur SOSIDE`,
    short_name: site.name,
    description: "Ingénieur logiciel, AI Engineer et fondateur de SOSIDE COMPANY SAS à Bukavu, Sud-Kivu, RDC.",
    start_url: "/",
    display: "standalone",
    background_color: "#100e0c",
    theme_color: "#100e0c",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/brand/fm-mark-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/fm-mark-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/fm-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
