import { getBaseUrl } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getBaseUrl();
  const robots = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/api/sitemap
`;

  return new Response(robots, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
