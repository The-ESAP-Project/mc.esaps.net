import { fetchPublishedTextureIds, type LibraryTexture } from "@/lib/library";
import { SITE } from "@/lib/site";

export const prerender = true;

export async function GET() {
	const today = new Date().toISOString().slice(0, 10);
	const lines: string[] = [];

	const entry = (loc: string, changefreq: string, priority: string, lastmod = today) =>
		lines.push(
			"  <url>",
			`    <loc>${loc}</loc>`,
			`    <lastmod>${lastmod}</lastmod>`,
			`    <changefreq>${changefreq}</changefreq>`,
			`    <priority>${priority}</priority>`,
			"  </url>",
		);

	entry(`${SITE.url}/`, "weekly", "1.0");
	entry(`${SITE.url}/textures/`, "daily", "0.8");

	const ids = await fetchPublishedTextureIds(SITE.url);
	if (ids.length > 0) {
		try {
			const response = await fetch(`${SITE.url}/api/v1/pub/texture-library/textures?limit=100`, {
				headers: { Accept: "application/json", "User-Agent": "mc.esaps.net-build" },
			});
			const body = (await response.json()) as {
				data?: { items?: Pick<LibraryTexture, "id" | "updated_at">[] };
			};
			for (const item of body.data?.items ?? []) {
				entry(`${SITE.url}/textures/${item.id}/`, "weekly", "0.6", item.updated_at.slice(0, 10));
			}
		} catch {
			for (const id of ids) entry(`${SITE.url}/textures/${id}/`, "weekly", "0.6");
		}
	}

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...lines,
		"</urlset>",
		"",
	].join("\n");

	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
}
