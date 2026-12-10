import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: process.env.VERCEL_ENV === "preview" ? undefined : "/",
      disallow: process.env.VERCEL_ENV === "preview" ? "/" : undefined,
    },
    sitemap: "https://portfolio-w89k.vercel.app/sitemap.xml",
  };
}
