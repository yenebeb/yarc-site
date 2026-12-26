import { site, pageUpdated } from '@/lib/site.ts';
import { loadReleases } from '@/lib/releases.ts';

const escapeXml = (value: string) =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

export async function GET() {
	const releases = await loadReleases();
	const updatedAt = releases[0]?.publishedAt ?? `${pageUpdated['/whats-new']}T00:00:00Z`;
	const entries = releases
		.map((release) => {
			const href = `${site}/whats-new#v${release.version}`;
			const body = release.notes.length
				? `<ul>${release.notes.map((note) => `<li>${escapeXml(note)}</li>`).join('')}</ul>`
				: '<p>Maintenance: dependency and security updates.</p>';
			return `  <entry>
    <id>${escapeXml(href)}</id>
    <title>${escapeXml(`YARC ${release.version}`)}</title>
    <link rel="alternate" href="${escapeXml(href)}"/>
    <link rel="related" href="${escapeXml(release.url)}"/>
    <updated>${release.publishedAt}</updated>
    <content type="html">${escapeXml(body)}</content>
  </entry>`;
		})
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${site}/whats-new</id>
  <title>YARC Browser release notes</title>
  <subtitle>What changed in each version of YARC Browser, the open-source Arc alternative.</subtitle>
  <link rel="self" type="application/atom+xml" href="${site}/whats-new.xml"/>
  <link rel="alternate" type="text/html" href="${site}/whats-new"/>
  <updated>${updatedAt}</updated>
  <author><name>Yenebeb Schwarze</name><uri>https://yenebeb.nl</uri></author>
${entries}
</feed>\n`,
		{ headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } }
	);
}
