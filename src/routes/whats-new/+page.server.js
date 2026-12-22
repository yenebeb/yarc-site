// Release notes, fetched once at build time (the page is prerendered) from the public GitHub API, without a token.
// If GitHub can't be reached or rate-limits the build, the page is built with a short fallback instead.
const api = 'https://api.github.com/repos/yenebeb/yarc/releases?per_page=30';
const changelog = 'https://github.com/yenebeb/yarc/releases/latest/download/changelog.json';

const get = async (fetch, url) => {
	const response = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
	if (!response.ok) throw new Error(`${url}: ${response.status}`);
	return response.json();
};

// "* Title by @someone in https://github.com/yenebeb/yarc/pull/1" lines under "## What's Changed".
const changes = (body = '') =>
	(body.split("## What's Changed")[1] ?? '')
		.split(/\n(?:\*\*Full Changelog|## )/)[0]
		.split('\n')
		.map((line) => line.match(/^\* (.+) by @(\S+) in \S+$/))
		.filter((match) => match && !match[2].includes('[bot]'))
		.map((match) => match[1]);

export async function load({ fetch }) {
	try {
		const releases = await get(fetch, api);
		// The newest release carries the notes of every version in a user's words; PR titles are the fallback.
		const notes = await get(fetch, changelog).catch(() => ({}));
		return {
			releases: releases
				.filter((release) => !release.draft && !release.prerelease)
				.map((release) => {
					const version = release.tag_name.replace(/^v/, '');
					return { version, date: release.published_at.slice(0, 10), url: release.html_url, notes: notes[version]?.length ? notes[version] : changes(release.body) };
				})
		};
	} catch (error) {
		console.warn(`whats-new: building without release notes (${error.message})`);
		return { releases: [] };
	}
}
