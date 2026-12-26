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
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.deepEqual(urls.sort(), Array.from(pages.keys(), (p) => site + p).sort());
const home = pages.get('/');
const titles = new Set();
for (const [path, html] of pages) {
	assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path);
	assert.doesNotMatch(html, /noindex|%%[A-Z]+%%|---import /);
	assert.equal(html.match(/<h1\b/g)?.length, 1, path);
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
		assert.ok(
			schemas.some((s) => s['@type'] === (path === '/' ? 'SoftwareApplication' : 'BreadcrumbList')),
			path
		);
	}
	for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
		const url = new URL(href, site + path);
		if (url.origin !== site) continue;
		const dest = pages.get(url.pathname);
		assert.ok(dest || existsSync('dist' + url.pathname), path + ' → ' + href);
		if (dest && url.hash) assert.ok(dest.includes('id="' + url.hash.slice(1) + '"'), path + ' → ' + href);
	}
	const localMedia = new RegExp(`(?:["'(,\\s]|${site.replaceAll('.', '\\.')})(\\/media\\/[\\w.-]+)`, 'g');
	for (const [, file] of html.matchAll(localMedia)) assert.ok(existsSync('dist' + file), path + ' → ' + file);
}
const comparison = pages.get('/vs/linux');
assert.ok(comparison);
const browsers = [...comparison.matchAll(/data-browser="([^"]+)"/g)].map(([, name]) => name);
assert.equal(browsers.length, 26);
const incomplete = comparison.match(/<ul class="limits"[^>]*>(.*?)<\/ul>/s)?.[1];
assert.equal(incomplete?.match(/data-browser=/g)?.length, 5);
assert.equal(new Set(browsers).size, browsers.length);
assert.match(comparison, /property="og:type" content="article"/);
assert.ok(read('llms.txt').includes(site + '/vs/linux'));
for (const { source, destination } of JSON.parse(readFileSync('vercel.json', 'utf8')).redirects)
	assert.ok(!existsSync('dist' + source) && existsSync('dist' + destination), source + ' → ' + destination);
for (const alias of ['features', 'arc', 'data', 'others', 'faq'])
	assert.ok(home.includes('id="' + alias + '"'));
assert.equal((home.match(/<dt>/g) ?? []).length, 34);
console.log('Verified links, metadata, structured data and sitemap across ' + pages.size + ' static pages.');
