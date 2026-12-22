<script>
	import { onMount } from 'svelte';
	import { pages } from '$lib/site.js';

	const repo = 'https://github.com/yenebeb/yarc';
	const latest = `${repo}/releases/latest`;
	const site = 'https://yarc.app/';
	const ogImage = 'https://yarc.app/og.png';
	const title = 'YARC Browser: the free, open-source Arc alternative for Mac, Windows and Linux';
	const description =
		"Arc shut down on 22 December 2026. YARC is a free, open-source Arc alternative with the sidebar, spaces and command bar you know. Import your Arc spaces in one step, and export everything if you ever leave.";

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'YARC',
		alternateName: ['YARC Browser', 'Arc Shell'],
		description,
		url: site,
		downloadUrl: latest,
		applicationCategory: 'BrowserApplication',
		operatingSystem: 'macOS 13 or newer, Windows 10, Windows 11, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		isAccessibleForFree: true,
		license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
		image: ogImage,
		screenshot: 'https://yarc.app/media/harbour-voyage-return.webp',
		featureList: [
			'Vertical sidebar with favorites, pinned tabs, folders and Today tabs',
			'Spaces with their own profiles',
			'Command bar',
			'Split view',
			'Little Window',
			'Peek',
			'Canvases: capture parts of pages onto a board',
			'Floating video player',
			'Imports Arc spaces, profiles, favorites, pinned tabs, folders, archive and history',
			'Built-in ad and tracker blocking',
			'Chrome Web Store extensions',
			'End-to-end encrypted sync through a place you choose',
			'Export Everything: bookmarks, history, extensions and Bends',
			'No telemetry, no account, no servers'
		],
		author: { '@type': 'Person', name: 'Yenebeb Schwarze', url: 'https://yenebeb.nl' },
		sameAs: [repo]
	};
	const ldTag = (data) =>
		'<script type="application/ld+json">' +
		JSON.stringify(data).replace(/</g, '\\u003c') +
		'<' +
		'/script>';

	const builds = [
		{ id: 'mac-arm64', label: 'Apple Silicon Mac', match: /-arm64\.dmg$/ },
		{ id: 'mac-x64', label: 'Intel Mac', match: /-x64\.dmg$/ },
		{ id: 'win-x64', label: 'Windows', match: /Setup-.*-x64\.exe$/ },
		{ id: 'win-arm64', label: 'Windows on ARM', match: /Setup-.*-arm64\.exe$/ },
		{ id: 'linux', label: 'Linux', match: /\.AppImage$/ }
	];
	const osNames = { 'mac-arm64': 'Mac', 'win-x64': 'Windows', linux: 'Linux' };

	let links = {};
	let version = '';
	let primary = { label: 'Download', href: latest };

	function detectOs() {
		const ua = navigator.userAgent;
		if (/iPhone|iPad|Android/.test(ua)) return null;
		if (/Mac/.test(ua)) return 'mac-arm64';
		if (/Win/.test(ua)) return 'win-x64';
		if (/Linux/.test(ua)) return 'linux';
		return null;
	}

	async function loadRelease() {
		try {
			const res = await fetch('https://api.github.com/repos/yenebeb/yarc/releases/latest');
			if (!res.ok) return;
			const release = await res.json();
			for (const b of builds) {
				const asset = release.assets?.find((a) => b.match.test(a.name));
				if (asset) links[b.id] = asset.browser_download_url;
			}
			version = release.tag_name;
			const os = detectOs();
			if (os && links[os]) primary = { label: `Download for ${osNames[os]}`, href: links[os] };
		} catch (e) {}
	}

	const fleet = [
		[85, 272, 0.46, '#c9cfdb', 0.4, 'Chrome'],
		[200, 300, 0.58, '#e8b4a0', 1.3, 'Brave'],
		[450, 262, 0.36, '#d9d4c7', 2.1, 'Safari'],
		[640, 258, 0.34, '#b8c4d8', 0.9, 'Edge'],
		[760, 280, 0.5, '#e6c3a8', 1.7, 'Firefox'],
		[880, 310, 0.66, '#9fb3a6', 0.2, 'Zen'],
		[990, 268, 0.42, '#d0c8e6', 2.5, 'Dia']
	];
	const syncPlaces = ['Google Drive', 'OneDrive', 'Dropbox', 'iCloud Drive', 'Your own server', 'Same network, no cloud'];
	let syncPlace = 0;
	let run = 0;
	const features = [
		{ title: 'Sidebar', text: 'Favorites, pinned tabs, folders and Today tabs in one column.', key: '⌘S', img: '/media/sidebar.webp', alt: 'YARC browser with its vertical sidebar of favorites, a pinned tab and Today tabs next to a Wikipedia page' },
		{ title: 'Spaces', text: 'A colour and a profile each: separate logins, history and extensions.', key: '⌃1–9', img: '/media/spaces.gif', alt: 'Switching from the Personal space to the Work space in the YARC sidebar' },
		{ title: 'Command bar', text: 'Open a tab, search, switch to an open tab or run a command.', key: '⌘T', img: '/media/command-bar.gif', alt: 'Typing in the YARC command bar to switch to an open tab' },
		{ title: 'Split view', text: 'Drag a tab onto the page. Up to four tabs, side by side or stacked.', key: '⌃⇧=', img: '/media/split-view.gif', alt: 'Dragging a tab onto the page to open two tabs in split view' },
		{ title: 'Peek', text: 'Links from pinned tabs open in a card over the page.', key: '⌘O', img: '/media/peek.gif', alt: 'A link from a favorite opening in a Peek card over the page' },
		{ title: 'Canvases', text: 'Capture part of a page onto a board, and play it live.', key: '⌘⇧2', img: '/media/canvases.gif', alt: 'Capturing part of a page onto a canvas, then pressing play to see it live' },
		{ title: 'Little Window', text: 'Links from other apps open small, out of the way.', key: '⌘⌥N', img: '/media/little-window.webp', alt: 'A Little Window showing a page with its Open in Personal button' },
		{ title: 'Floating player', text: 'Video keeps playing in front of your apps when you leave its tab.', key: 'auto', img: '/media/floating-player.webp', alt: 'A video keeps playing in a floating player after leaving its tab' }
	];

	const extras = [
		'Ads and trackers blocked out of the box',
		'Chrome Web Store extensions, per profile',
		'Pinned tabs remember their page',
		'Today tabs archive themselves after 12 hours, or when you choose',
		'Several windows, all with the same sidebar',
		'Open in Chrome for the odd site that needs it'
	];

	const harbour = [
		['Morning', 'harbour-morning'],
		['Noon', 'harbour-noon'],
		['Evening', 'harbour-evening'],
		['Night', 'harbour-night']
	];

	const alternatives = [
		['You need a phone browser', 'YARC is desktop only. byearc lists the Arc-style browsers that run on iPhone, iPad and Android.'],
		['You watch Netflix, Disney+ or Spotify in the browser', "YARC has no Widevine, so those don't play. Firefox, Brave and Chrome play them."],
		["You'd rather use Firefox's engine", 'Zen has a sidebar and workspaces, built on Firefox.'],
		['You want AI built into the browser', 'Dia, from the people who made Arc.'],
		['You live in Chrome Sync', 'Google only lets Chrome use it. Stay with Chrome, or import from it once.']
	];

	const faq = [
		{ q: 'Can I sign in to Google?', a: "Yes, including company SSO. Only sites that demand managed Google Chrome won't work; use Open in Chrome for those." },
		{ q: 'Does it sync between my computers?', a: 'Yes: your spaces, pinned tabs, favorites, settings and history, end-to-end encrypted, through Google Drive, OneDrive, Dropbox, iCloud Drive, your own server or straight over your network. Today tabs and canvases stay on each computer. Chrome Sync is Chrome-only, so use Import from Chrome once instead.' },
		{ q: 'Why Electron?', a: "It's real Chromium, so sites and Chrome extensions work as in Chrome, without a one-person project maintaining a fork. Memory use is about the same as Chrome's." },
		{ q: 'Do I need an ad-blocker extension?', a: "No, blocking is built in. If you'd rather use your own, Manifest V3 blockers like uBlock Origin Lite block too." },
		{ q: 'Will it keep working after Arc shuts down?', a: "Yes. YARC doesn't need Arc, an Arc account or any Browser Company servers." },
		{ q: 'Which systems does it run on?', a: 'macOS 13 or newer (Apple Silicon and Intel), Windows 10 and 11 (x64 and ARM), and Linux (experimental) as an AppImage or a .deb.' },
		{ q: 'Who makes YARC?', a: 'One person, in their spare time. YARC is free, open source under GPL-3.0-or-later, and not affiliated with The Browser Company.' }
	];
	const faqLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
	};

	const wave = (y, a) => {
		let d = `M0 ${y} Q12.5 ${y - a} 25 ${y}`;
		for (let x = 50; x <= 400; x += 25) d += ` T${x} ${y}`;
		return d + ' V80 H0Z';
	};

	let lightbox = null;
	let iconClicks = 0;
	$: secret = iconClicks >= 5;

	onMount(() => {
		loadRelease();
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const cycle = calm ? 0 : setInterval(() => (syncPlace = (syncPlace + 1) % syncPlaces.length), 2400);
		return () => {
			clearInterval(cycle);
		};
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={site} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="YARC Browser" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={site} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="YARC Browser on its Harbour background at sunset" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content="YARC Browser on its Harbour background at sunset" />
	{@html ldTag(jsonLd)}
	{@html ldTag(faqLd)}
</svelte:head>

<svelte:window on:keydown={(e) => e.key === 'Escape' && (lightbox = null)} />

{#snippet sea()}
	<div class="sea" aria-hidden="true">
		<svg class="back" viewBox="0 0 400 80" preserveAspectRatio="none"><path d={wave(22, 22)} /></svg>
		<svg class="front" viewBox="0 0 400 80" preserveAspectRatio="none">
			<path d={wave(40, 18)} />
			<path class="crest" d={wave(40, 18)} vector-effect="non-scaling-stroke" />
		</svg>
	</div>
{/snippet}

<div class="page" style="--space:#7c6cf2">
	<nav class="band">
		<div class="wrap row">
			<button class="mark" on:click={() => iconClicks++} aria-label="YARC">
				<img src="/icon.svg" alt="" width="32" height="32" />YARC
			</button>
			{#each pages as [href, label]}<a {href}>{label}</a>{/each}
			<a href={repo} target="_blank" rel="noopener">GitHub</a>
		</div>
		{#if secret}
			<p class="wrap secret"><strong>Yen Arc</strong>: you found it. Built by Yen, so it's Yen's Arc too.</p>
		{/if}
	</nav>

	<header class="band hero-band">
		<div class="wrap hero">
			<h1><span class="chip">The open-source Arc alternative</span>Your browser, your data, free to change ships.</h1>
			<div>
				<p class="lede">
					YARC is a free, open-source browser with a sidebar, spaces and a command bar. No account, no
					servers, nothing to lock you in. Step aboard, look around, and sail on whenever you like.
				</p>
				<div class="cta">
					<a class="btn main" href={primary.href} rel="noopener">{primary.label}</a>
					<a class="btn" href={repo} target="_blank" rel="noopener">Read the source</a>
				</div>
				<p class="fine">
					{#if version}
						{version}:
						{#each builds.filter((b) => links[b.id]) as b}<a href={links[b.id]}>{b.label}</a>{/each}
					{:else}
						macOS, Windows and Linux · free · GPL-3.0
					{/if}
				</p>
			</div>
		</div>

		<div class="scene">
			{#key run}
			<div class="harbor">
				<svg class="fleet" viewBox="0 0 1040 650" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
					<defs>
						<linearGradient id="deep" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#2531a6" />
							<stop offset="1" stop-color="#161052" />
						</linearGradient>
						<linearGradient id="arcsail" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0" stop-color="#ff5f6d" />
							<stop offset="1" stop-color="#4f6bff" />
						</linearGradient>
						<clipPath id="above"><rect x="-200" y="-400" width="400" height="402" /></clipPath>
					</defs>
					<rect x="-200" y="250" width="1440" height="420" fill="url(#deep)" />
					<line x1="-200" y1="250" x2="1240" y2="250" stroke="#ffbe32" stroke-opacity=".35" />
					{#each fleet as [x, y, k, sail, d, name]}
						<g transform="translate({x} {y}) scale({k})">
							<g class="bob" style="animation-delay:-{d}s">
								<path d="M-62 0 H62 L46 20 H-46 Z" fill="#3a2a1a" />
								<line x1="0" y1="0" x2="0" y2="-118" stroke="#cfc6b4" stroke-width="3" />
								<path d="M5 -108 V-10 H72 Z" fill={sail} />
								<path d="M-5 -96 V-10 H-52 Z" fill={sail} opacity=".75" />
								<rect x="1" y="-150" width={name.length * 15 + 16} height="30" rx="2" fill="#f4f3f8" />
								<text x="9" y="-128" font-size="22" font-weight="700" fill="#1d1b22" font-family="Inter, sans-serif">{name}</text>
								<line x1="0" y1="-118" x2="0" y2="-152" stroke="#cfc6b4" stroke-width="3" />
							</g>
						</g>
					{/each}
					<g transform="translate(330 300) scale(0.7)" clip-path="url(#above)">
						<g class="sink">
							<path d="M-62 0 H62 L46 20 H-46 Z" fill="#3a2a1a" />
							<line x1="0" y1="0" x2="0" y2="-152" stroke="#cfc6b4" stroke-width="3" />
							<path d="M5 -108 V-10 H72 Z" fill="url(#arcsail)" />
							<path d="M-5 -96 V-10 H-52 Z" fill="url(#arcsail)" opacity=".8" />
							<path d="M14 -18 Q30 -70 56 -22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" />
							<rect x="1" y="-150" width="58" height="30" rx="2" fill="#f4f3f8" />
							<text x="9" y="-128" font-size="22" font-weight="700" fill="#1d1b22" font-family="Inter, sans-serif">Arc</text>
						</g>
					</g>
					<g transform="translate(520 262)">
						<g class="yarc">
							<g class="bob">
								<path d="M-34 22 Q-44 30 -58 27 M34 22 Q44 30 58 27" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" fill="none" />
								<path d="M-42 -6 Q0 -14 42 -6 L15 26 Q0 32 -15 26 Z" fill="#2d2014" />
								<path d="M-42 -6 Q0 -14 42 -6" stroke="#ffbe32" stroke-width="3" fill="none" />
								<line x1="0" y1="-6" x2="0" y2="-170" stroke="#e8dcc0" stroke-width="3.5" />
								<path d="M-58 -134 Q0 -144 58 -134 Q67 -82 58 -30 Q0 -20 -58 -30 Q-67 -82 -58 -134 Z" fill="#fff8ec" />
								<line x1="-64" y1="-136" x2="64" y2="-136" stroke="#e8dcc0" stroke-width="3" />
								<line x1="-62" y1="-28" x2="62" y2="-28" stroke="#e8dcc0" stroke-width="3" />
								<image href="/icon.svg" x="-40" y="-122" width="80" height="80" />
								<rect x="1" y="-188" width="36" height="22" fill="#0d0b21" stroke="#ffbe32" stroke-width="1.5" />
								<circle cx="19" cy="-180" r="4.5" fill="#fff" />
								<path d="M10 -171 L28 -175 M10 -175 L28 -171" stroke="#fff" stroke-width="2.2" />
							</g>
						</g>
					</g>
				</svg>
			<picture>
				<source media="(prefers-reduced-motion: reduce)" srcset="/media/site-demo-poster.webp" />
				<img class="browser" src="/media/site-demo.webp" width="1280" height="809" decoding="async" alt="YARC on a Mac: the Harbour start page, the command bar finding a tab, a page, the Work space, and the boats coming home at sunset" />
			</picture>
			</div>
			{/key}
			{@render sea()}
			<p class="hint">
				Recorded from YARC on a Mac. The boats take an afternoon to come home; here they do it in six seconds.
				<button class="again" on:click={() => run++}>Sail in again</button>
			</p>
		</div>
	</header>

	<section class="band data" id="data">
		<div class="wrap data-grid">
			<div>
				<h2>Your data, your terms.</h2>
				<p class="intro">
					This is the part we care about most. YARC has no account, no telemetry and no server of its own, so
					there is nothing for us to collect, sell or lose.
				</p>
				<dl class="promises">
					<dt>Nothing collected</dt>
					<dd>Nothing is counted, logged or reported, not even crashes. YARC only goes online by itself to check for updates and refresh its ad-blocking lists.</dd>
					<dt>Sync on your terms</dt>
					<dd>Spaces, pinned tabs, favorites, settings and history move between your computers end-to-end encrypted, through a place you pick. That place only ever sees encrypted files.</dd>
					<dt>Free to come, free to go</dt>
					<dd>Import from Arc, Zen, Chrome, Edge, Brave or any bookmarks file. <em>Export Everything</em> hands it all back in one folder: bookmarks for any browser, your history, extensions and Bends.</dd>
				</dl>
			</div>
			<div class="sync-map" aria-label="Sync between your own computers through a place you choose">
				<div class="device">💻<b>Your Mac</b></div>
				<div class="lane"><i></i><i class="up"></i><span>🔒 encrypted</span></div>
				<div class="places">
					<b>A place you choose</b>
					<ul>
						{#each syncPlaces as place, i}<li class:on={i === syncPlace}>{place}</li>{/each}
					</ul>
					<s>YARC server</s><small>doesn't exist</small>
				</div>
				<div class="lane"><i></i><i class="up"></i><span>🔒 encrypted</span></div>
				<div class="device">🖥️<b>Your PC</b></div>
			</div>
		</div>
	</section>

	<section class="band" id="harbour">
		<div class="wrap">
			<h2>A harbour to come home to.</h2>
			<p class="intro">
				Give a space the Harbour background and its sky follows your day, from first light to the
				lighthouse at night. Captain keeps watch from the pier, or takes the boat out.
			</p>
			<div class="days">
				{#each harbour as [time, file]}
					<figure>
						<img src="/media/{file}.webp" alt="YARC's start page on the Harbour background, {time.toLowerCase()}" width="1280" height="800" loading="lazy" decoding="async" />
						<figcaption>{time}</figcaption>
					</figure>
				{/each}
			</div>
		</div>
	</section>

	<section class="band" id="features">
		<div class="wrap">
			<h2>Just a browser. Plus the good parts.</h2>
			<div class="feat">
				{#each features as f}
					<button class="row-btn" on:click={() => (lightbox = f)}>
						<span><strong>{f.title}</strong><span class="muted">{f.text}</span><span class="see">See it</span></span>
						<kbd>{f.key}</kbd>
					</button>
				{/each}
			</div>
			<ul class="extras">
				{#each extras as e}<li>{e}</li>{/each}
			</ul>
		</div>
	</section>

	<section class="band" id="others">
		<div class="wrap">
			<h2>When another ship suits you better.</h2>
			<p class="intro">
				We'd love you to stay, but only if YARC suits you. If one of these matters to you, sail elsewhere
				with our blessing.
			</p>
			<table class="alt">
				<tbody>
					{#each alternatives as [when, go]}
						<tr><td>{when}</td><td>{go}</td></tr>
					{/each}
				</tbody>
			</table>
			<p class="note">
				Want to see them all? <a href="https://byearc.com" target="_blank" rel="noopener">byearc</a> compares
				about 90 Arc-style browsers feature by feature, YARC included.
			</p>
		</div>
	</section>

	<section class="band" id="arc">
		<div class="wrap">
			<h2>Coming from Arc?</h2>
			<p class="intro">
				Arc went down on 22 December 2026. Its files stay on disk, so importing still works, even from a
				copy of the folder.
			</p>
			<ol class="steps">
				<li><strong>Install YARC</strong><span class="muted">From the <a href="/download">download page</a>.</span></li>
				<li><strong>Press ⌘/Ctrl+T, type "Import from Arc"</strong><span class="muted">Spaces, profiles, favorites, pinned tabs, folders, Today tabs, archive and history.</span></li>
				<li><strong>Carry on</strong><span class="muted">Same shortcuts, same sidebar. Little Arc is called Little Window.</span></li>
			</ol>
			<p class="note">
				Your Boosts come over as Bends. Not imported: passwords, Easels, Notes and extensions.
				<a href="/import-from-arc">What moves over, and what doesn't</a>.
			</p>
		</div>
	</section>

	<section class="band" id="faq">
		<div class="wrap two">
			<h2>Questions</h2>
			<dl>
				{#each faq as item}
					<dt>{item.q}</dt>
					<dd>{item.a}</dd>
				{/each}
			</dl>
		</div>
	</section>

	<section class="band closing">
		<div class="wrap">
			<h2>Open waters ahead.</h2>
			<div class="cta">
				<a class="btn main" href={primary.href} rel="noopener">{primary.label}</a>
				<a class="btn" href={repo} target="_blank" rel="noopener">GitHub</a>
			</div>
			<pre><code>git clone {repo}.git && cd yarc && pnpm install && pnpm dev</code></pre>
		</div>
		{@render sea()}
	</section>

	<footer class="band">
		<div class="wrap row">
			<span>YARC, say it like a pirate. Made by one person in their spare time. GPL-3.0-or-later. Not affiliated with The Browser Company; "Arc" is their trademark.</span>
			<span class="links">{#each pages as [href, label]}<a {href}>{label}</a>{/each}<a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></span>
		</div>
	</footer>
</div>

{#if lightbox}
	<button class="lightbox" on:click={() => (lightbox = null)} aria-label="Close">
		<img src={lightbox.img} alt={lightbox.alt} />
	</button>
{/if}

<style>
	:global(body) {
		background: #0d0b21;
	}

	.page {
		--bg: #0d0b21;
		--ink: #f4f3f8;
		--muted: #a6a3b8;
		--line: #25273a;
		--panel: #141729;
		--gold: #ffbe32;
		--display: 'Space Grotesk', Inter, sans-serif;
		min-height: 100vh;
		background: var(--bg);
		color: var(--ink);
		font: 16px/1.55 Inter, -apple-system, system-ui, sans-serif;
		overflow-x: clip;
	}

	.page * {
		box-sizing: border-box;
		min-width: 0;
	}

	.band {
		padding-block: clamp(28px, 5vw, 72px);
		padding-inline: max(5vw, 16px);
	}

	.wrap {
		max-width: 1180px;
		margin: 0 auto;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 20px;
		flex-wrap: wrap;
	}

	nav.band {
		padding-block: 20px 0;
	}

	nav a,
	footer a {
		color: var(--muted);
		text-decoration: none;
		font-weight: 500;
		font-size: 15px;
	}

	nav a:hover,
	footer a:hover {
		color: var(--ink);
	}

	.mark {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-right: auto;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink);
		font: 700 24px var(--display);
		letter-spacing: -0.02em;
		cursor: pointer;
	}

	.secret {
		margin-top: 8px;
		font-size: 14px;
		color: var(--muted);
	}

	.secret strong {
		color: var(--gold);
	}

	h1,
	h2 {
		font-family: var(--display);
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.02;
		margin: 0;
	}

	h1 {
		font-size: clamp(36px, 5.4vw, 64px);
		max-width: 16ch;
	}

	h2 {
		font-size: clamp(32px, 4.4vw, 52px);
		margin-bottom: 20px;
	}

	.chip {
		display: table;
		margin-bottom: 18px;
		padding: 6px 12px;
		border: 1px solid color-mix(in srgb, var(--gold) 45%, transparent);
		border-radius: 6px;
		background: color-mix(in srgb, var(--gold) 12%, transparent);
		color: var(--gold);
		font: 600 14px/1.3 Inter, system-ui, sans-serif;
		letter-spacing: 0;
	}

	.hero-band {
		padding-top: clamp(24px, 4vw, 48px);
	}

	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		gap: 24px 48px;
		align-items: end;
	}

	.lede {
		font-size: 18px;
		color: var(--muted);
		max-width: 46ch;
		margin: 0 0 20px;
	}

	.cta {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
	}

	.btn {
		display: inline-block;
		padding: 13px 22px;
		border-radius: 4px;
		font-weight: 600;
		text-decoration: none;
		border: 1.5px solid var(--ink);
		color: var(--ink);
	}

	.btn.main {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--bg);
	}

	.btn:hover {
		transform: translateY(-1px);
	}

	.fine {
		font-size: 14px;
		color: var(--muted);
		margin: 12px 0 0;
	}

	.fine a {
		color: var(--muted);
		margin-left: 8px;
	}

	.scene {
		margin-top: clamp(24px, 3vw, 36px);
		display: grid;
		justify-items: center;
	}

	.harbor {
		position: relative;
		width: min(100%, 1040px);
		aspect-ratio: 7 / 5;
	}

	.fleet,
	.harbor + .sea {
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
		mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
	}

	.harbor + .sea {
		background: #161052;
	}

	.fleet {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.bob {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: bob 2.6s ease-in-out infinite alternate;
	}

	@keyframes bob {
		from {
			transform: rotate(-3deg);
		}
		to {
			transform: rotate(3deg) translateY(-4px);
		}
	}

	.yarc {
		animation:
			sail 2.8s cubic-bezier(0.5, 0, 0.3, 1) 0.4s both,
			fade 0.5s ease-in 3s forwards;
	}

	@keyframes sail {
		from {
			transform: scale(0.45);
		}
		to {
			transform: translate(0, 300px) scale(2.1);
		}
	}

	.sink {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: sink 3.2s ease-in 0.8s both;
	}

	@keyframes sink {
		30% {
			transform: rotate(-14deg) translateY(10px);
		}
		to {
			transform: rotate(-32deg) translateY(170px);
		}
	}

	@keyframes fade {
		to {
			opacity: 0;
		}
	}

	.browser {
		position: absolute;
		left: 6%;
		top: 22%;
		width: 88%;
		height: auto;
		animation: rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 2.9s both;
		filter: drop-shadow(0 24px 32px rgb(0 0 0 / 0.45));
	}

.sea {
		position: relative;
		width: min(100%, 1040px);
		height: clamp(56px, 7vw, 88px);
		overflow: hidden;
		margin: 0 auto;
	}

	.sea svg {
		position: absolute;
		inset: 0;
		width: 200%;
		height: 100%;
		animation: drift 16s linear infinite;
	}

	.sea .back {
		animation-duration: 26s;
		animation-direction: reverse;
		fill: #2531a6;
	}

	.sea .front {
		fill: #1c1a78;
	}

	.sea .crest {
		fill: none;
		stroke: var(--gold);
		stroke-opacity: 0.7;
		stroke-width: 1.5;
	}

	@keyframes drift {
		to {
			transform: translateX(-50%);
		}
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(25%) scale(0.92);
		}
	}

	.again {
		display: block;
		margin: 6px auto 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--gold);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.hint {
		font-size: 14px;
		color: var(--muted);
		text-align: center;
		margin-top: 14px;
	}

	.muted {
		display: block;
		color: var(--muted);
	}

	.feat {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 48px;
	}

	.row-btn {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 16px 0;
		border: 0;
		border-top: 1px solid var(--line);
		background: none;
		color: var(--ink);
		font: inherit;
		text-align: left;
		cursor: zoom-in;
	}

	.row-btn strong {
		display: block;
	}

	.row-btn .muted {
		font-size: 15px;
		margin-top: 2px;
	}

	.see {
		display: inline-block;
		margin-top: 6px;
		font-size: 14px;
		font-weight: 600;
		color: var(--gold);
		opacity: 0;
		transition: opacity 0.2s;
	}

	.row-btn:hover .see,
	.row-btn:focus-visible .see {
		opacity: 1;
	}

	kbd,
	code {
		font: 500 13px ui-monospace, SFMono-Regular, Menlo, monospace;
		white-space: nowrap;
		padding: 3px 8px;
		border-radius: 6px;
		background: var(--panel);
		border: 1px solid var(--line);
	}

	kbd {
		align-self: start;
	}

	.extras {
		list-style: none;
		padding: 0;
		margin: 24px 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 8px 24px;
		color: var(--muted);
		font-size: 15px;
	}

	.extras li::before {
		content: '+ ';
		color: var(--gold);
	}

	.intro {
		color: var(--muted);
		max-width: 60ch;
		margin: -8px 0 24px;
		font-size: 17px;
	}

	.data {
		background: linear-gradient(180deg, transparent, #10182e 30%, #10182e 70%, transparent);
	}

	.data-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		gap: 48px;
		align-items: stretch;
	}

	.promises {
		margin: 0;
	}

	.promises dt {
		font-size: 20px;
		font-weight: 700;
		color: var(--gold);
		border: 0;
		padding: 0;
		margin-top: 20px;
	}

	.promises dd {
		margin: 4px 0 0;
		color: var(--ink);
		opacity: 0.85;
	}

	.sync-map {
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
		min-height: 420px;
		text-align: center;
	}

	.device {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 18px;
		border-radius: 12px;
		background: var(--panel);
		border: 1px solid var(--line);
		font-size: 22px;
	}

	.device b {
		font-size: 16px;
	}

	.lane {
		position: relative;
		flex: 1;
		min-height: 60px;
		width: 2px;
		background: repeating-linear-gradient(180deg, var(--gold) 0 6px, transparent 6px 12px);
	}

	.lane span {
		position: absolute;
		left: 14px;
		top: 50%;
		transform: translateY(-50%);
		white-space: nowrap;
		font-size: 13px;
		color: var(--muted);
	}

	.lane i {
		position: absolute;
		left: -5px;
		width: 12px;
		height: 12px;
		border-radius: 3px;
		background: var(--gold);
		box-shadow: 0 0 12px var(--gold);
		animation: down 2.4s ease-in-out infinite;
	}

	.lane i.up {
		background: #8fb3ff;
		box-shadow: 0 0 12px #8fb3ff;
		animation-name: up;
		animation-delay: 1.2s;
	}

	@keyframes down {
		0% {
			top: 0;
			opacity: 0;
		}
		15%,
		85% {
			opacity: 1;
		}
		100% {
			top: calc(100% - 12px);
			opacity: 0;
		}
	}

	@keyframes up {
		0% {
			top: calc(100% - 12px);
			opacity: 0;
		}
		15%,
		85% {
			opacity: 1;
		}
		100% {
			top: 0;
			opacity: 0;
		}
	}

	.places {
		width: 100%;
		padding: 18px;
		border-radius: 14px;
		border: 1.5px solid var(--gold);
		background: color-mix(in srgb, var(--gold) 6%, transparent);
	}

	.places ul {
		list-style: none;
		padding: 0;
		margin: 12px 0;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
	}

	.places li {
		padding: 5px 12px;
		border-radius: 99px;
		background: var(--panel);
		border: 1px solid var(--line);
		font-size: 14px;
		transition: background 0.4s, color 0.4s, border-color 0.4s;
	}

	.places li.on {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--bg);
		font-weight: 600;
	}

	.places s {
		color: var(--muted);
		font-weight: 600;
	}

	.places small {
		display: block;
		color: var(--muted);
		font-size: 13px;
	}

	.alt {
		width: 100%;
		border-collapse: collapse;
	}

	.alt td {
		padding: 16px 8px 16px 0;
		border-top: 1px solid var(--line);
		vertical-align: top;
	}

	.alt td:first-child {
		font-weight: 600;
		width: 38%;
	}

	.alt td:last-child {
		color: var(--muted);
	}

	.steps {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
		counter-reset: s;
	}

	.steps li {
		counter-increment: s;
	}

	.steps li::before {
		content: counter(s);
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--space);
		color: #fff;
		font-weight: 700;
		margin-bottom: 12px;
		transition: background 0.5s;
	}

	.steps .muted {
		font-size: 15px;
		margin-top: 4px;
	}

	.steps a,
	.note a {
		color: var(--gold);
	}

	.note {
		color: var(--muted);
		font-size: 15px;
		margin: 32px 0 0;
		max-width: 75ch;
	}

	.two {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		gap: 48px;
	}

	dl {
		margin: 0;
	}

	dt {
		font-weight: 600;
		padding-top: 16px;
		border-top: 1px solid var(--line);
	}

	dd {
		margin: 4px 0 16px;
		color: var(--muted);
	}

	.closing {
		text-align: center;
		padding-bottom: 0;
	}

	.closing .cta {
		justify-content: center;
	}

	.closing .sea {
		width: 100%;
		max-width: none;
		margin-top: 40px;
	}

	pre {
		margin: 24px auto 0;
		max-width: 100%;
		overflow-x: auto;
		color: var(--muted);
	}

	footer {
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 14px;
	}

	footer .row {
		justify-content: space-between;
	}

	.days {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 12px;
	}

	.days figure {
		margin: 0;
	}

	.days img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 10px;
		border: 1px solid var(--line);
	}

	.days figcaption {
		margin-top: 8px;
		font-size: 14px;
		color: var(--muted);
	}

	footer .links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 16px;
	}

	.lightbox {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.85);
		border: none;
		padding: 2rem;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: zoom-out;
		z-index: 10;
	}

	.lightbox img {
		max-width: 100%;
		max-height: 100%;
		border-radius: 12px;
	}

	@media (max-width: 760px) {
		.days {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.hero,
		.feat,
		.data-grid,
		.steps,
		.two {
			grid-template-columns: minmax(0, 1fr);
		}

		.two {
			gap: 0;
		}

		nav a {
			display: none;
		}

		.harbor {
			aspect-ratio: 6 / 5;
		}

		.browser {
			left: 2%;
			top: 26%;
			width: 96%;
		}

		.alt td {
			display: block;
			width: auto !important;
			padding: 4px 0;
		}

		.alt tr td:first-child {
			padding-top: 16px;
		}

		.alt tr td:last-child {
			border-top: 0;
			padding-bottom: 16px;
		}

		.see {
			opacity: 1;
		}

		.lightbox {
			padding: 0.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sea svg,
		.lane i,
		.bob,
		.sink,
		.browser {
			animation: none;
		}

		.yarc {
			display: none;
		}
	}
</style>
