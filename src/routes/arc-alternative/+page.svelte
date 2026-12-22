<script>
	import Page from '$lib/Page.svelte';
	import { faqLd } from '$lib/site.js';

	const same = [
		['Sidebar', 'Sidebar', 'Favorites, pinned tabs, folders and Today tabs in one column.'],
		['Spaces and profiles', 'Spaces and profiles', 'A colour and a profile each: separate logins, history and extensions.'],
		['Command bar', 'Command bar', '⌘T opens a tab, searches, switches to an open tab or runs a command.'],
		['Split view', 'Split view', 'Up to four tabs, side by side or stacked.'],
		['Peek', 'Peek', 'Links from pinned tabs and favorites open in a card over the page.'],
		['Little Arc', 'Little Window', 'Links from other apps open in a small window.'],
		['Boosts', 'Bends', "Zap parts of a site, restyle it, or give it a small script. Arc's Boosts import as Bends."],
		['Easels', 'Canvases', 'Capture part of a page onto a board and play it live, on Windows and Linux too.'],
		['Live folders', 'Live folders', 'They fill themselves with your GitHub pull requests or any RSS feed.'],
		['Auto-archive', 'Today tabs', 'They archive themselves after 12 hours, or 24 hours, 7 days, 30 days, never.'],
		['Picture in picture', 'Floating player', 'A video keeps playing in front of your apps when you leave its tab.'],
		['Arc Sync', 'Sync', 'End-to-end encrypted, through a drive or server you already have. No YARC account.']
	];
	const missing = [
		['A phone app', 'YARC is desktop only.'],
		['Netflix, Disney+ and Spotify in the browser', "YARC has no Widevine, so those don't play."],
		['Notes', 'Not yet.'],
		['Built-in AI', 'None. AI apps you already use can work with your tabs if you turn that on.'],
		['Chrome Sync', 'Google only lets Chrome use it. Import from Chrome once instead.']
	];
	const questions = [
		['What is the best open-source alternative to Arc?', "YARC is a free, open-source, Chromium-based browser built to work the way Arc did: sidebar, Spaces, command bar, split view, Peek and Arc's shortcuts. It imports Arc's spaces, pinned tabs, folders and history, and runs on macOS, Windows and Linux."],
		['Is there an Arc alternative for Windows and Linux?', 'Yes. YARC runs on Windows 10 and 11 and on Linux, with the same sidebar, Spaces and shortcuts as on macOS.'],
		['What happened to Arc?', 'The Browser Company stopped developing Arc to build Dia, and Arc shut down on 22 December 2026. Its files stay on your computer, so YARC can still import them.'],
		['Does YARC use the same shortcuts as Arc?', "Yes. ⌘T, ⌘S, ⌘D, ⌘⇧C and the rest work as they did, and you can change any of them in Settings."]
	];
</script>

<Page
	title="The open-source Arc alternative: YARC Browser for Mac, Windows and Linux"
	description="Arc shut down on 22 December 2026. YARC is a free, open-source browser that works the way Arc did: sidebar, Spaces, command bar, split view, Peek. See what's the same and what isn't."
	path="/arc-alternative"
	name="Arc alternative"
	chip="Arc shut down on 22 December 2026"
	heading="The open-source Arc alternative."
	lede="YARC is a free, open-source, Chromium-based browser for people who loved Arc. It keeps the sidebar, Spaces, the command bar and Arc's shortcuts, on macOS, Windows and Linux, and nobody can take it away: the code is yours to read, change and keep."
	ld={[faqLd(questions)]}
>
	<section class="band">
		<div class="wrap">
			<figure>
				<img class="shot" src="/media/sidebar.webp" alt="YARC browser with its vertical sidebar of favorites, a pinned tab and Today tabs next to a page" width="1600" height="1012" />
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What you know from Arc</h2>
			<table>
				<thead><tr><th>In Arc</th><th>In YARC</th><th></th></tr></thead>
				<tbody>{#each same as [arc, yarc, how]}<tr><td>{arc}</td><td>{#if arc === yarc}The same{:else}<strong>{yarc}</strong>{/if}</td><td>{how}</td></tr>{/each}</tbody>
			</table>
			<p><a href="/features">Every feature, with pictures</a> · <a href="/import-from-arc">Import your Arc sidebar</a> · <a href="/migrate-from-arc">Migrate step by step</a> · <a href="/arc-boosts-alternative">Boosts and Bends</a></p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What YARC adds</h2>
			<ul class="grid">
				<li><h3>Open source</h3><p>GPL-3.0. A browser no one will take away from you.</p></li>
				<li><h3>Nothing collected</h3><p>No telemetry, no account, no YARC servers. Not even crash reports.</p></li>
				<li><h3>Windows and Linux</h3><p>The same browser on all three, Canvases included.</p></li>
				<li><h3>Ad blocking built in</h3><p>Ads and trackers are blocked out of the box.</p></li>
				<li><h3>Export Everything</h3><p>One folder with your bookmarks, history, extensions and Bends, if you ever leave.</p></li>
				<li><h3>Sync without a company</h3><p>Through Google Drive, OneDrive, Dropbox, iCloud Drive, your own server or your own network.</p></li>
			</ul>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What YARC doesn't have</h2>
			<p>Better to know now. If one of these matters to you, another browser will suit you better.</p>
			<table>
				<tbody>{#each missing as [what, note]}<tr><td>{what}</td><td>{note}</td></tr>{/each}</tbody>
			</table>
			<p>
				<a href="https://byearc.com" rel="noopener">byearc</a> compares about 90 Arc-style browsers feature by
				feature, YARC included.
			</p>
			<p>
				<a href="/vs">Head to head</a>, with sources: <a href="/vs/zen">YARC vs Zen</a> · <a href="/vs/dia">YARC vs Dia</a> ·
				<a href="/vs/ardia">YARC vs Ardia</a> · <a href="/vs/cra">YARC vs Cra</a>. By system:
				<a href="/arc-for-windows">Arc for Windows</a> · <a href="/arc-for-linux">Arc for Linux</a>.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Questions</h2>
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>
</Page>
