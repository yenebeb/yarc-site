export const repo = 'https://github.com/yenebeb/yarc';
export const latest = `${repo}/releases/latest`;
export const site = 'https://yarc.app';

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

export const related = (paths: string[]) =>
	paths.map((path) => [path, [...pages, ...more].find(([href]) => href === path)?.[1] ?? path, blurbs[path]]);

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
