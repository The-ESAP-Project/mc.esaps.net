export const prerender = true;

export function GET() {
	const lastmod = new Date().toISOString();
	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		"  <url>",
		"    <loc>https://mc.esaps.net</loc>",
		`    <lastmod>${lastmod}</lastmod>`,
		"    <changefreq>weekly</changefreq>",
		"    <priority>1.0</priority>",
		"  </url>",
		"</urlset>",
		"",
	].join("\n");

	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
}
