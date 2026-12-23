import { site, pages, more } from '@/lib/site.ts';

export function GET() {
	const urls = ['/', ...[...pages, ...more].map(([path]) => path), '/terms.html', '/privacy.html'];
	const xml = urls.map((path) => `  <url><loc>${site}${path}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xml}
</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
