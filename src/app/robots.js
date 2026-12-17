import { headers } from "next/headers";
import { getSiteUrl } from "../lib/seo";

export const dynamic = "force-dynamic";

export default async function robots() {
  const siteUrl = getSiteUrl(await headers());
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
