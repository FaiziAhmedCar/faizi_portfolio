import { headers } from "next/headers";
import { getSiteUrl } from "../lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const siteUrl = getSiteUrl(await headers());
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
