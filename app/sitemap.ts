import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://whitesealabs.com";
  const paths = ["", "/services", "/our-work", "/about", "/why-us", "/book-a-call"];
  return paths.map((path) => ({
    url: base + path,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/book-a-call" ? 0.8 : 0.7,
  }));
}
