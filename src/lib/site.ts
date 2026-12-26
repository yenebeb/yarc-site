export const repo = 'https://github.com/yenebeb/yarc';
export const latest = `${repo}/releases/latest`;
export const site = 'https://yarc.app';
export const websiteId = `${site}/#website`;
export const appId = `${site}/#app`;
export const authorId = `${site}/#author`;

// A browser shrinks a video more roughly than a picture: on a plain screen the full size breaks up small text.
// A picture as wide as the page needs the full size sooner than one beside text.
export const onPlainScreen = (wide: boolean) =>
	`(max-width: 600px), (max-resolution: ${wide ? 1.1 : 1.4}dppx)`;

export const pages = [
	['/features', 'Features'],
	['/import-from-arc', 'Import from Arc'],
	['/arc-alternative', 'Arc alternative'],
	['/faq', 'Questions'],
	['/whats-new', "What's new"],
	['/download', 'Download']
];

// Footer links, and the pool the "Related pages" blocks draw from. Kept out of the top nav.
export const more = [
	['/migrate-from-arc', 'Migrate from Arc'],
	['/arc-for-mac', 'Arc for Mac'],
	['/arc-for-windows', 'Arc for Windows'],
	['/arc-for-linux', 'YARC for Linux'],
	['/arc-boosts-alternative', 'Boosts alternative'],
	['/arc-easels-alternative', 'Easels alternative'],
	['/open-source-chromium-arc', 'Open-source Chromium'],
	['/vs', 'Compare browsers'],
	['/vs/linux', 'Arc alternatives for Linux'],
	['/vs/zen', 'YARC vs Zen'],
	['/vs/dia', 'YARC vs Dia'],
	['/vs/vivaldi', 'YARC vs Vivaldi'],
	['/vs/brave', 'YARC vs Brave'],
	['/vs/ardia', 'YARC vs Ardia'],
	['/vs/cra', 'YARC vs Cra']
];

const blurbs: Record<string, string> = {
	'/features': 'Every feature, with a picture.',
	'/import-from-arc': "What moves over from Arc and what doesn't.",
	'/migrate-from-arc': 'The move from Arc, step by step.',
	'/arc-alternative': "Arc's features and their names in YARC.",
	'/arc-for-mac': 'Install on macOS 13+ (Apple silicon and Intel), Homebrew and ⌘ shortcuts.',
	'/arc-for-windows': 'Install on Windows 10 and 11, with the Ctrl shortcuts.',
	'/arc-for-linux': 'AppImage, .deb with an apt repository, and an Arch package.',
	'/arc-boosts-alternative': "Bends: zap, restyle and script a site. Arc's Boosts import.",
	'/arc-easels-alternative': 'Canvases: capture parts of pages onto a board and play them live.',
	'/open-source-chromium-arc': 'GPL-3.0, Chromium, Spaces and a command bar.',
	'/vs': 'YARC next to Zen, Dia, Vivaldi, Brave, Ardia and Cra.',
	'/vs/linux': 'Why we built YARC for Linux and how it compares with four other Arc alternatives.',
	'/vs/zen': 'Chromium or Firefox underneath.',
	'/vs/dia': "The Browser Company's own successor to Arc.",
	'/vs/vivaldi': 'A full browser suite with a closed UI, or open-source and Arc-like.',
	'/vs/brave': 'Open-source Chromium with Shields and Leo AI, compared.',
	'/vs/ardia': 'Another Arc replacement, compared.',
	'/vs/cra': 'A Mac-only Arc replacement, compared.',
	'/whats-new': 'Release notes, newest first.',
	'/faq': 'Short answers.',
	'/download': 'Installers for macOS, Windows and Linux.'
};

export const pageUpdated: Record<string, string> = {
	'/': '2026-12-26',
	'/features': '2026-12-24',
	'/import-from-arc': '2026-12-24',
	'/arc-alternative': '2026-12-24',
	'/faq': '2026-12-24',
	'/whats-new': '2026-12-24',
	'/download': '2026-12-24',
	'/migrate-from-arc': '2026-12-24',
	'/arc-for-mac': '2026-12-25',
	'/arc-for-windows': '2026-12-24',
	'/arc-for-linux': '2026-12-24',
	'/arc-boosts-alternative': '2026-12-24',
	'/arc-easels-alternative': '2026-12-25',
	'/open-source-chromium-arc': '2026-12-24',
	'/vs': '2026-12-25',
	'/vs/linux': '2026-12-23',
	'/vs/zen': '2026-12-22',
	'/vs/dia': '2026-12-22',
	'/vs/vivaldi': '2026-12-25',
	'/vs/brave': '2026-12-25',
	'/vs/ardia': '2026-12-23',
	'/vs/cra': '2026-12-22',
	'/terms.html': '2026-11-29',
	'/privacy.html': '2026-11-29'
};

export const related = (paths: string[]) =>
	paths.map((path) => [path, [...pages, ...more].find(([href]) => href === path)?.[1] ?? path, blurbs[path]]);

const author = {
	'@type': 'Person',
	'@id': authorId,
	name: 'Yenebeb Schwarze',
	url: 'https://yenebeb.nl'
};

export const websiteLd = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': websiteId,
	name: 'YARC Browser',
	alternateName: 'YARC',
	url: `${site}/`,
	inLanguage: 'en',
	description:
		'Official website of YARC Browser, the free, open-source, Chromium-based Arc alternative for macOS, Windows and Linux.',
	publisher: author
};

export interface ReleaseMeta {
	version: string;
	date: string;
}

export const softwareAppLd = (description: string, release?: ReleaseMeta) => ({
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	'@id': appId,
	name: 'YARC',
	alternateName: ['YARC Browser'],
	description,
	url: `${site}/`,
	downloadUrl: latest,
	releaseNotes: `${site}/whats-new`,
	applicationCategory: 'BrowserApplication',
	applicationSubCategory: 'Web Browser',
	operatingSystem: 'macOS 13 or newer, Windows 10, Windows 11, Linux',
	softwareRequirements:
		'macOS 13 or newer (Apple silicon or Intel), Windows 10 or 11 (x64 or Arm), or Linux (x86-64)',
	...(release ? { softwareVersion: release.version, dateModified: release.date } : {}),
	offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
	isAccessibleForFree: true,
	license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
	image: `${site}/og.png`,
	screenshot: `${site}/media/sidebar.webp`,
	featureList: [
		'Vertical sidebar with favorites, pinned tabs, folders and Today tabs',
		'Spaces with their own profiles',
		'Command bar',
		'Split view',
		'Little Window',
		'Peek',
		'Canvases: capture parts of pages onto a board',
		'Bends: per-site zaps, restyling, CSS and sandboxed scripts',
		'Floating video player',
		'Imports Arc spaces, profiles, favorites, pinned tabs, folders, archive and history (plus Boosts on the Mac where you used Arc)',
		'Built-in ad and tracker blocking',
		'Chrome Web Store extensions',
		'End-to-end encrypted sync through a place you choose',
		'Export Everything: bookmarks, history, extensions and Bends',
		'No telemetry, no account, no servers'
	],
	author,
	sameAs: [repo]
});

export const webPageLd = ({
	title,
	description,
	path,
	updated,
	type = 'WebPage'
}: {
	title: string;
	description: string;
	path: string;
	updated?: string;
	type?: 'WebPage' | 'TechArticle';
}) => ({
	'@context': 'https://schema.org',
	'@type': type,
	'@id': `${site}${path}#webpage`,
	url: `${site}${path}`,
	name: title,
	description,
	inLanguage: 'en',
	isPartOf: { '@id': websiteId },
	about: { '@id': appId },
	...(updated ? { dateModified: updated } : {}),
	...(type === 'TechArticle' ? { headline: title, author, publisher: author } : {})
});

// `parent` is an optional [name, path] between the home page and this one.
export const breadcrumbs = (name: string, path: string, parent?: [string, string]) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [['YARC Browser', '/'], ...(parent ? [parent] : []), [name, path]].map(
		([label, href], index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: label,
			item: site + href
		})
	)
});

export const faqLd = (questions: string[][]) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: questions.map(([name, text]) => ({
		'@type': 'Question',
		name,
		acceptedAnswer: { '@type': 'Answer', text }
	}))
});
