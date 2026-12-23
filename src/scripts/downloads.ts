import { installers } from '../lib/downloads';

async function refresh() {
	try {
		const response = await fetch('https://api.github.com/repos/yenebeb/yarc/releases/latest', {
			signal: AbortSignal.timeout(8000),
			referrerPolicy: 'no-referrer'
		});
		if (!response.ok) return;
		const release = await response.json();
		const links = installers(release);
		if (!links.size) return;
		for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-asset]')) {
			const href = links.get(link.dataset.asset!);
			if (href) link.href = href;
		}
		const version = document.querySelector('[data-version]');
		if (version) version.textContent = release.tag_name;
	} catch {
		// The prerendered links still take the visitor to the latest release.
	}
}
void refresh();
