export const SITE_TITLE =
  "Faizi Ahmed | Full-Stack Web Developer (MERN & Next.js)";

export const SITE_DESCRIPTION =
  "Explore Faizi Ahmed's portfolio: Full-Stack Web Developer & Team Lead building production MERN, Next.js, Three.js, and Linux VPS web applications.";

/**
 * Resolve the canonical base URL for SEO metadata, sitemap, robots, and JSON-LD.
 * Prefers explicit env vars, then request headers (so VPS/Coolify deployments
 * never emit localhost), falling back to localhost:3000.
 */
export function getSiteUrl(headersList) {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }

  if (headersList) {
    const host =
      headersList.get("x-forwarded-host") || headersList.get("host");
    if (host) {
      const proto =
        headersList.get("x-forwarded-proto") ||
        (host.startsWith("localhost") || host.startsWith("127.0.0.1")
          ? "http"
          : "https");
      return `${proto}://${host}`.replace(/\/+$/, "");
    }
  }

  return "http://localhost:3000";
}
