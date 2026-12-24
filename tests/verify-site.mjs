import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { site } from '../src/lib/site.ts';

const read = (path) => readFileSync('dist/' + path, 'utf8');
const pages = new Map(
	readdirSync('dist', { recursive: true })
		.map((file) => file.replaceAll('\\', '/'))
		.filter((file) => file.endsWith('.html'))
		.map((file) => ['/' + file.replace(/(?:^|\/)index\.html$/, ''), read(file)])
);
const notFound = pages.get('/404.html');
assert.ok(notFound, 'dist/404.html should exist');
assert.match(notFound, /<meta name="robots" content="noindex, follow"/);
assert.doesNotMatch(notFound, /rel="canonical"/);
assert.equal(notFound.match(/<h1\b/g)?.length, 1, '/404.html');
for (const [, href] of notFound.matchAll(/(?:href|src)="([^"]+)"/g)) {
	const url = new URL(href, site + '/404.html');
	if (url.origin !== site) continue;
	assert.ok(pages.has(url.pathname) || existsSync('dist' + url.pathname), '/404.html → ' + href);
}

const indexable = new Map([...pages].filter(([path]) => path !== '/404.html'));
const sitemap = read('sitemap.xml');
const urlEntries = [
	...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod><\/url>/g)
];
assert.equal(urlEntries.length, indexable.size, 'every sitemap URL should have a valid lastmod');
assert.deepEqual(urlEntries.map((m) => m[1]).sort(), Array.from(indexable.keys(), (p) => site + p).sort());

const atom = read('whats-new.xml');
assert.match(atom, /<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom">/);
assert.ok(atom.includes(`${site}/whats-new`));
assert.ok(existsSync('dist/favicon-48.png'));
assert.ok(existsSync('dist/apple-touch-icon.png'));

const home = indexable.get('/');
const titles = new Set();
for (const [path, html] of indexable) {
	assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path);
	assert.doesNotMatch(html, /noindex|%%[A-Z]+%%|---import /);
	assert.equal(html.match(/<h1\b/g)?.length, 1, path);
	assert.doesNotMatch(html, /<h1\b[^>]*>[\s\S]*?class="chip"/, path + ' h1 should not contain chip');
	assert.match(html, /<meta name="description" content="[^"]+"/);
	const title = html.match(/<title>(.+?)<\/title>/)?.[1];
	assert.ok(title && !titles.has(title), path);
	titles.add(title);
	if (path !== '/') assert.ok(home.includes('href="' + path + '"'), path);
	if (!path.endsWith('.html')) {
		const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)].map(
			(match) => JSON.parse(match[1])
		);
		if (path === '/vs/linux') {
			const article = schemas.find((s) => s['@type'] === 'Article');
			assert.equal(article?.mainEntityOfPage, site + path);
			const h1 = html
				.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1]
				.replace(/<[^>]+>/g, '')
				.trim();
			assert.equal(article?.headline, h1);
		}
		if (path === '/') {
			assert.ok(
				schemas.some((s) => s['@type'] === 'WebSite'),
				path
			);
			assert.ok(
				schemas.some((s) => s['@type'] === 'SoftwareApplication'),
				path
			);
			assert.ok(
				schemas.some((s) => s['@type'] === 'FAQPage'),
				path
			);
		} else {
			assert.ok(
				schemas.some((s) => s['@type'] === 'BreadcrumbList'),
				path
			);
			assert.ok(
				schemas.some(
					(s) => s['@type'] === 'WebPage' || s['@type'] === 'TechArticle' || s['@type'] === 'Article'
				),
				path
			);
			assert.ok(html.includes('class="crumb"'), path + ' visible breadcrumb');
			if (path === '/download') {
				assert.ok(
					schemas.some((s) => s['@type'] === 'SoftwareApplication'),
					path
				);
			}
		}
	}
	for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
		const url = new URL(href, site + path);
		if (url.origin !== site) continue;
		const dest = indexable.get(url.pathname);
		assert.ok(dest || existsSync('dist' + url.pathname), path + ' → ' + href);
		if (dest && url.hash) assert.ok(dest.includes('id="' + url.hash.slice(1) + '"'), path + ' → ' + href);
	}
	for (const [file] of html.matchAll(/\/media\/[\w.-]+/g))
		assert.ok(existsSync('dist' + file), path + ' → ' + file);
}
const comparison = indexable.get('/vs/linux');
assert.ok(comparison);
const browsers = [...comparison.matchAll(/data-browser="([^"]+)"/g)].map(([, name]) => name);
assert.equal(browsers.length, 26);
const incomplete = comparison.match(/<ul class="limits"[^>]*>(.*?)<\/ul>/s)?.[1];
assert.equal(incomplete?.match(/data-browser=/g)?.length, 5);
assert.equal(new Set(browsers).size, browsers.length);
assert.match(comparison, /property="og:type" content="article"/);
assert.ok(read('llms.txt').includes(site + '/vs/linux'));
for (const { source, destination, has } of JSON.parse(readFileSync('vercel.json', 'utf8')).redirects) {
	if (has) continue;
	if (source === '/index.html') {
		assert.equal(destination, '/');
		continue;
	}
	assert.ok(!existsSync('dist' + source) && existsSync('dist' + destination), source + ' → ' + destination);
}
for (const alias of ['features', 'arc', 'data', 'others', 'faq'])
	assert.ok(home.includes('id="' + alias + '"'));
assert.equal((home.match(/<dt>/g) ?? []).length, 34);
console.log(
	'Verified links, metadata, structured data, Atom feed, 404 and sitemap across ' +
		indexable.size +
		' indexable pages.'
);
