import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://whitesealabs.com").replace(/\/$/, "");
  const currentDate = new Date();

  return [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/logo.png`,
        `${baseUrl}/developer-workstation.webp`,
        `${baseUrl}/humanoid-robot.jpg`,
      ],
    },
  ];
}
