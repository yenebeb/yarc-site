export const repo = 'https://github.com/yenebeb/yarc';
export const latest = `${repo}/releases/latest`;
export const site = 'https://yarc.app';

export const pages = [
	['/features', 'Features'],
	['/import-from-arc', 'Import from Arc'],
	['/arc-alternative', 'Arc alternative'],
	['/faq', 'Questions'],
	['/download', 'Download']
];

export const ldTag = (data) =>
	'<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '<' + '/script>';

export const breadcrumbs = (name, path) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [
		{ '@type': 'ListItem', position: 1, name: 'YARC Browser', item: `${site}/` },
		{ '@type': 'ListItem', position: 2, name, item: site + path }
	]
});

export const faqLd = (questions) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: questions.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }))
});
