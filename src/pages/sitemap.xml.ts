import { site, pages, more, pageUpdated } from '@/lib/site.ts';
import { desktopRelease, loadReleases } from '@/lib/releases.ts';

const newest = (a?: string, b?: string) => (a && (!b || a > b) ? a : b);

export async function GET() {
	const [desktop, releases] = await Promise.all([desktopRelease(), loadReleases()]);
	const latestNotesDate = releases[0]?.date;
	const urls = ['/', ...[...pages, ...more].map(([path]) => path), '/terms.html', '/privacy.html'];
	const xml = urls
		.map((path) => {
			const base = pageUpdated[path];
			const lastmod =
				path === '/whats-new'
					? newest(latestNotesDate, base)
					: path === '/' || path === '/download' || path === '/arc-for-linux'
						? newest(desktop?.date, base)
						: base;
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
