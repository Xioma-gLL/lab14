import { BASE_URL, getSitemapEntries } from "@/lib/site-data";

export async function GET() {
  const entries = getSitemapEntries();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url><loc>${BASE_URL}${entry.url}</loc><lastmod>${entry.lastModified}</lastmod></url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
