const SITE_URL = "https://www.hmtfinancialservices.com";

// /_next/ must stay open: Google needs the styles and scripts there to see the pages properly.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
