<script>
	import Page from '$lib/Page.svelte';
	import { faqLd, site } from '$lib/site.js';

	const browsers = [
		['YARC', null, 'Chromium, through Electron', 'GPL-3.0-or-later', 'macOS, Windows, Linux', 'None'],
		['Zen', '/vs/zen', 'Firefox', 'MPL 2.0', 'macOS, Windows, Linux', 'None to browse; a Mozilla account for sync'],
		['Dia', '/vs/dia', 'Chromium', 'Closed source', 'macOS on Apple silicon, Windows', 'An Atlassian account is required'],
		['Ardia', '/vs/ardia', 'Chromium', 'GPL-3.0', 'macOS; Windows and Linux as nightly builds', 'None'],
		['Cra', '/vs/cra', 'Chromium', 'MIT', 'macOS only, plus an iPhone app', 'None']
	];
	const picks = [
		['/vs/zen', 'YARC vs Zen', 'Zen if you want Firefox underneath and Firefox add-ons. YARC if you want Chromium and Chrome Web Store extensions.'],
		['/vs/dia', 'YARC vs Dia', "Dia if you want AI built in, from the company that made Arc. YARC if you want open source, no account and nothing collected."],
		['/vs/ardia', 'YARC vs Ardia', 'Ardia on a Mac if you want a notarized app and streaming sites that play. YARC on Windows and Linux, where Ardia is still a nightly.'],
		['/vs/cra', 'YARC vs Cra', 'Cra if all your computers are Macs. YARC if one of them runs Windows or Linux.']
	];
	const questions = [
		['Which browser replaces Arc?', "It depends on what you need. Dia is The Browser Company's own successor and is built around AI. Zen, Ardia, Cra and YARC are open-source browsers with Arc's sidebar and spaces: Zen on Firefox, the other three on Chromium. Each comparison page says where the other browser is the better pick."],
		['Which Arc alternatives are open source?', 'As of December 2026, YARC (GPL-3.0-or-later), Zen (MPL 2.0), Ardia (GPL-3.0) and Cra (MIT) are open source. Dia is closed source.'],
		['Which Arc alternatives run on Windows and Linux?', "YARC and Zen have regular releases for macOS, Windows and Linux. Ardia's Windows and Linux builds are nightlies as of December 2026. Dia runs on macOS and Windows. Cra is for the Mac and iPhone."],
		['Where do these comparisons come from?', "From each browser's own website and repository, read on 22 December 2026. Every comparison page lists its sources, and anything that could not be confirmed there is left out."]
	];
	const list = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		itemListElement: picks.map(([path, name], index) => ({ '@type': 'ListItem', position: index + 1, name, url: site + path }))
	};
</script>

<Page
	title="YARC Browser compared with Zen, Dia, Ardia and Cra"
	description="Head-to-head comparisons of YARC with Zen, Dia, Ardia and Cra, the browsers Arc users move to: engine, licence, platforms, account. With sources."
	path="/vs"
	name="Compare browsers"
	chip="As of December 2026"
	heading="YARC, compared."
	lede="Arc users have several places to go, and YARC is not the right one for everybody. These pages put YARC next to each of the others, say where the other browser is the better pick, and list the sources."
	ld={[list, faqLd(questions)]}
	related={['/arc-alternative', '/open-source-chromium-arc', '/arc-for-windows', '/arc-for-linux']}
>
	<section class="band">
		<div class="wrap">
			<h2>The comparisons</h2>
			<ul class="grid">
				{#each picks as [href, label, text]}<li><h3><a {href}>{label}</a></h3><p>{text}</p></li>{/each}
			</ul>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>At a glance</h2>
			<table>
				<thead><tr><th></th><th>Engine</th><th>Licence</th><th>Runs on</th><th>Account</th></tr></thead>
				<tbody>
					{#each browsers as [name, href, engine, licence, runsOn, account]}
						<tr>
							<td>{#if href}<a {href}>{name}</a>{:else}{name}{/if}</td>
							<td data-label="Engine">{engine}</td>
							<td data-label="Licence">{licence}</td>
							<td data-label="Runs on">{runsOn}</td>
							<td data-label="Account">{account}</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<p class="note">
				Checked on 22 December 2026 against each browser's own website and repository; the sources are on each
				comparison page. For many more browsers, <a href="https://byearc.com" rel="noopener">byearc</a> compares
				about 90 Arc-style browsers feature by feature.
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
