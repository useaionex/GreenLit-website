import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { FEATURES } from "../data/features";
import { SITE_CONFIG } from "../data/site";

const STATIC_ROUTES = [
  "/",
  "/features/",
  "/how-it-works/",
  "/pricing/",
  "/guides/",
  "/tools/gtin-checker/",
  "/help/",
  "/about/",
  "/security/",
  "/privacy/",
  "/terms/",
  "/support/",
  "/contact/",
  "/waitlist/",
];

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async () => {
  const guides = await getCollection("guides");
  const urls: Array<{ loc: string; lastmod?: string }> = [];

  for (const path of STATIC_ROUTES) {
    urls.push({ loc: new URL(path, SITE_CONFIG.domain).toString() });
  }

  for (const feat of FEATURES) {
    urls.push({ loc: new URL(`/features/${feat.slug}/`, SITE_CONFIG.domain).toString() });
  }

  for (const guide of guides.sort((a, b) => a.id.localeCompare(b.id))) {
    urls.push({
      loc: new URL(`/guides/${guide.id}/`, SITE_CONFIG.domain).toString(),
      lastmod: guide.data.lastChecked,
    });
  }

  const entries = urls
    .map((entry) => {
      const lastmodTag = entry.lastmod ? `<lastmod>${escapeXml(entry.lastmod)}</lastmod>` : "";
      return `  <url><loc>${escapeXml(entry.loc)}</loc>${lastmodTag}</url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
