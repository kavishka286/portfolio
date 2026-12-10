import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://portfolio-w89k.vercel.app/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
