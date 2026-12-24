import { site, pages, more, pageUpdated } from '@/lib/site.ts';
import { loadReleases } from '@/lib/releases.ts';

export async function GET() {
	const [latestRelease] = await loadReleases();
	const urls = ['/', ...[...pages, ...more].map(([path]) => path), '/terms.html', '/privacy.html'];
	const xml = urls
		.map((path) => {
			const fallback = pageUpdated[path];
			const lastmod =
				(path === '/whats-new' || path === '/download') && latestRelease?.date
					? latestRelease.date > (fallback ?? '')
						? latestRelease.date
						: fallback
					: fallback;
			return lastmod
				? `  <url><loc>${site}${path}</loc><lastmod>${lastmod}</lastmod></url>`
				: `  <url><loc>${site}${path}</loc></url>`;
		})
		.join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xml}
</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
