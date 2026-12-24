import { files, installers, type InstallerRelease } from './downloads.ts';
import { repo } from './site.ts';

// Build once a day from the public API. A rate limit must not prevent publishing the website.
const api = 'https://api.github.com/repos/yenebeb/yarc/releases';
const changelog = 'https://github.com/yenebeb/yarc/releases/latest/download/changelog.json';

interface Release {
	tag_name: string;
	published_at: string;
	draft: boolean;
	prerelease: boolean;
	html_url: string;
	body: string | null;
}

async function get<T>(request: typeof fetch, url: string): Promise<T> {
	const response = await request(url, {
		headers: { accept: 'application/json' },
		signal: AbortSignal.timeout(15000)
	});
	if (!response.ok) throw new Error(`${url}: ${response.status}`);
	return response.json();
}

export interface DesktopRelease {
	version: string;
	date: string;
	url: string;
}

export interface ReleaseNotes {
	version: string;
	date: string;
	publishedAt: string;
	url: string;
	notes: string[];
}

let cachedDesktop: Promise<DesktopRelease | undefined> | undefined;
let cachedReleases: Promise<ReleaseNotes[]> | undefined;

// Only name a release if the same tag has every installer in the download picker.
async function fetchDesktopRelease(request: typeof fetch): Promise<DesktopRelease | undefined> {
	try {
		const release = await get<Release & InstallerRelease>(request, api + '/latest');
		if (release.draft || release.prerelease || typeof release.published_at !== 'string') return;
		if (installers(release).size !== files.length) return;
		const published = new Date(release.published_at);
		if (!Number.isFinite(published.getTime())) return;
		return {
			version: release.tag_name.slice(1),
			date: published.toISOString().slice(0, 10),
			url: repo + '/releases/tag/' + release.tag_name
		};
	} catch {
		// The page still links to GitHub when release metadata is unavailable.
		return;
	}
}

export function desktopRelease(request?: typeof fetch): Promise<DesktopRelease | undefined> {
	if (request) return fetchDesktopRelease(request);
	cachedDesktop ??= fetchDesktopRelease(fetch);
	return cachedDesktop;
}

// Use human PR titles if the release has no curated notes.
function changes(body: string | null) {
	return ((body ?? '').split("## What's Changed")[1] ?? '')
		.split(/\n(?:\*\*Full Changelog|## )/)[0]
		.split('\n')
		.flatMap((line) => {
			const match = line.match(/^\* (.+) by @(\S+) in \S+$/);
			return match && !match[2].includes('[bot]') ? [match[1]] : [];
		});
}

async function fetchReleases(request: typeof fetch): Promise<ReleaseNotes[]> {
	try {
		const releases = await get<Release[]>(request, api + '?per_page=30');
		const notes: Record<string, string[]> = await get<Record<string, string[]>>(request, changelog).catch(
			() => ({})
		);
		return releases
			.filter((r) => !r.draft && !r.prerelease)
			.map((r) => {
				const version = r.tag_name.replace(/^v/, '');
				const curated = notes[version];
				const published = new Date(r.published_at);
				const date = r.published_at.slice(0, 10);
				const publishedAt = Number.isFinite(published.getTime())
					? published.toISOString().replace(/\.\d{3}Z$/, 'Z')
					: `${date}T00:00:00Z`;
				return {
					version,
					date,
					publishedAt,
					url: r.html_url,
					notes: Array.isArray(curated) && curated.length ? curated : changes(r.body)
				};
			});
	} catch (error) {
		console.warn('Building without release notes', error instanceof Error ? error.message : error);
		return [];
	}
}

export function loadReleases(request?: typeof fetch): Promise<ReleaseNotes[]> {
	if (request) return fetchReleases(request);
	cachedReleases ??= fetchReleases(fetch);
	return cachedReleases;
}
