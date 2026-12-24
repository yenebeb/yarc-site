import { repo } from './site.ts';

export const systems = [
	{
		name: 'macOS',
		icon: 'apple',
		installers: [
			{
				platform: 'macOS 13+, Apple silicon',
				suffix: '-arm64.dmg',
				label: 'Apple silicon',
				note: '(M1 or newer)'
			},
			{ platform: 'macOS 13+, Intel', suffix: '-x64.dmg', label: 'Intel' }
		]
	},
	{
		name: 'Windows',
		icon: 'win',
		installers: [
			{ platform: 'Windows 10 and 11', suffix: '-x64.exe', label: 'x64' },
			{ platform: 'Windows on Arm', suffix: '-arm64.exe', label: 'Arm' }
		]
	},
	{
		name: 'Linux',
		icon: 'linux',
		installers: [
			{ platform: 'Linux, AppImage', suffix: '-x86_64.AppImage', label: 'AppImage' },
			{ platform: 'Debian and Ubuntu', suffix: '-amd64.deb', label: '.deb' }
		]
	}
];
export const files = systems.flatMap((system) => system.installers);

export const linuxCommands = {
	apt: 'sudo curl -fLo /etc/apt/sources.list.d/yarc.sources https://github.com/yenebeb/yarc/releases/latest/download/yarc.sources && sudo apt update && sudo apt install yarc',
	arch: 'curl -fLO https://github.com/yenebeb/yarc/releases/latest/download/PKGBUILD && makepkg -si'
} as const;

interface Asset {
	name: string;
	browser_download_url: string;
}
export interface InstallerRelease {
	tag_name: string;
	assets: Asset[];
}

// Keep the link to GitHub's latest release if an installer is missing or unexpected.
export function installers({ tag_name: version, assets }: InstallerRelease) {
	const links = new Map<string, string>();
	if (typeof version !== 'string' || !/^v\d+\.\d+\.\d+$/.test(version) || !Array.isArray(assets))
		return links;
	for (const { suffix } of files) {
		const prefix = suffix.endsWith('.exe') ? 'YARC-Setup-' : 'YARC-';
		const name = prefix + version.slice(1) + suffix;
		const url = repo + '/releases/download/' + version + '/' + name;
		if (assets.some((a) => a.name === name && a.browser_download_url === url)) links.set(suffix, url);
	}
	return links;
}
