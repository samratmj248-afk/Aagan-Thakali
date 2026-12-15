import type { MetadataRoute } from "next";
import { siteIsIndexable, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: siteIsIndexable ? "/" : undefined,
      disallow: siteIsIndexable ? ["/admin", "/api/"] : "/",
    },
    sitemap: siteIsIndexable ? new URL("/sitemap.xml", siteUrl).toString() : undefined,
  };
}
