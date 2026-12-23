// Build once a day from the public API. A rate limit must not prevent publishing the website.
const api = 'https://api.github.com/repos/yenebeb/yarc/releases?per_page=30';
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

export async function loadReleases(request = fetch) {
	try {
		const releases = await get<Release[]>(request, api);
		const notes: Record<string, string[]> = await get<Record<string, string[]>>(request, changelog).catch(
			() => ({})
		);
		return releases
			.filter((r) => !r.draft && !r.prerelease)
			.map((r) => {
				const version = r.tag_name.replace(/^v/, '');
				const curated = notes[version];
				return {
					version,
					date: r.published_at.slice(0, 10),
					url: r.html_url,
					notes: Array.isArray(curated) && curated.length ? curated : changes(r.body)
				};
			});
	} catch (error) {
		console.warn('Building without release notes', error instanceof Error ? error.message : error);
		return [];
	}
}
