import test from 'node:test';
import assert from 'node:assert/strict';
import { desktopRelease, loadReleases } from '../src/lib/releases.ts';
import { installers } from '../src/lib/downloads.ts';

const tag_name = 'v1.2.3';
const fileNames = [
	'YARC-1.2.3-arm64.dmg',
	'YARC-1.2.3-x64.dmg',
	'YARC-Setup-1.2.3-arm64.exe',
	'YARC-Setup-1.2.3-x64.exe',
	'YARC-1.2.3-amd64.deb',
	'YARC-1.2.3-x86_64.AppImage'
];
const assets = fileNames.map((name) => ({
	name,
	browser_download_url: 'https://github.com/yenebeb/yarc/releases/download/v1.2.3/' + name
}));

test('binds exactly the official installer for each platform', () => {
	const urls = installers({ tag_name, assets });
	assert.equal(urls.size, 6);
	assert.deepEqual(new Set(urls.values()), new Set(assets.map((asset) => asset.browser_download_url)));
});
test('rejects foreign, mismatched and missing installers', () => {
	const urls = installers({
		tag_name,
		assets: [
			{ ...assets[0], browser_download_url: 'https://example.com/a.dmg' },
			{ ...assets[1], name: assets[0].name },
			assets[3]
		]
	});
	assert.deepEqual([...urls], [['-x64.exe', assets[3].browser_download_url]]);
	assert.equal(installers({ tag_name: 'v1.2.4', assets }).size, 0);
});
const release = {
	tag_name,
	published_at: '2026-12-22T04:30:00Z',
	html_url: 'https://github.com/yenebeb/yarc/releases/tag/v1.2.3',
	body: "## What's Changed\n* Read offline by @alice in https://example.org/1\n* Bump by @dependabot[bot] in https://example.org/2"
};
const sameDayLater = {
	tag_name: 'v1.2.4',
	published_at: '2026-12-22T19:45:12Z',
	html_url: 'https://github.com/yenebeb/yarc/releases/tag/v1.2.4',
	body: "## What's Changed\n* Same-day fix by @alice in https://example.org/3"
};
test('publishes stable releases with curated notes, then human titles if the changelog is missing', async () => {
	for (const curated of [true, false]) {
		const releases = await loadReleases(async (url) =>
			String(url).endsWith('.json')
				? curated
					? Response.json({ '1.2.3': ['Offline reading'], '1.2.4': ['Same-day fix'] })
					: new Response(null, { status: 404 })
				: Response.json([
						sameDayLater,
						release,
						{ ...release, draft: true },
						{ ...release, prerelease: true }
					])
		);
		assert.deepEqual(releases, [
			{
				version: '1.2.4',
				date: '2026-12-22',
				publishedAt: '2026-12-22T19:45:12Z',
				url: sameDayLater.html_url,
				notes: ['Same-day fix']
			},
			{
				version: '1.2.3',
				date: '2026-12-22',
				publishedAt: '2026-12-22T04:30:00Z',
				url: release.html_url,
				notes: [curated ? 'Offline reading' : 'Read offline']
			}
		]);
	}
});
test('allows the release archive link to render if the API is rate limited', async (t) => {
	t.mock.method(console, 'warn', () => {});
	assert.deepEqual(await loadReleases(async () => new Response(null, { status: 429 })), []);
});

test('only credits a joint release when all six official packages match its public tag', async () => {
	const full = { ...release, assets, draft: false, prerelease: false };
	const read = (data: unknown) => desktopRelease(async () => Response.json(data));
	assert.deepEqual(await read(full), { version: '1.2.3', date: '2026-12-22', url: release.html_url });
	for (const missing of assets) {
		assert.equal(await read({ ...full, assets: assets.filter((file) => file !== missing) }), undefined);
	}
	for (const change of [
		{ draft: true },
		{ prerelease: true },
		{ tag_name: 'v1.2.4' },
		{ published_at: null },
		{ published_at: 'invalid' }
	]) {
		assert.equal(await read({ ...full, ...change }), undefined);
	}
	assert.equal(await desktopRelease(async () => new Response(null, { status: 429 })), undefined);
});
