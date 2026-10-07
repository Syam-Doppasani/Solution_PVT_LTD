import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WhiteSea Labs — Engineered Software & AI Solutions",
    short_name: "WhiteSea Labs",
    description:
      "We engineer digital solutions for modern businesses. From custom web and mobile applications to AI systems, workflow automation, and browser tools, we craft technology around your operations.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF9",
    theme_color: "#0A0A0C",
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
