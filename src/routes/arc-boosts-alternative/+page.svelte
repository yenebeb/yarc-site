<script>
	import Page from '$lib/Page.svelte';
	import { faqLd } from '$lib/site.js';

	const compare = [
		['Where it applies', 'One exact site', 'One or more sites, a site with its subdomains, a path, or every site'],
		['Conditions', 'None', 'Chosen Spaces, light or dark appearance, incognito windows'],
		['Zaps', 'Hide', 'Hide, blur until hovered, or dim'],
		['When a site is redesigned', 'A zap stops working without a word', 'YARC remembers what the element was, says the zap is lost and offers Pick Again'],
		['Colours', 'A colour wheel that also tints photos and video', 'Two colours and an amount, brightness and contrast. Photos and video are left alone unless you say otherwise'],
		['Scripts', 'JavaScript; a Boost with a script could not be shared', 'A script in its own sandbox. It can be shared, and always arrives switched off'],
		['Sharing', "A link on Arc's server", 'A .bend file you send however you like. No server'],
		['Getting them out', 'No export', 'Export as user styles (Stylus) and userscripts (Tampermonkey, Violentmonkey)'],
		['Where they live', "On Arc's server, with an Arc account", 'Plain files on your computer. They sync with the rest of YARC, encrypted'],
		['Platforms', 'macOS only', 'macOS, Windows and Linux']
	];
	const brought = [
		['The site and the name', 'The same'],
		['On or off', 'As it was in Arc'],
		['Zaps', 'The same'],
		['Your CSS', 'The same'],
		['Font', 'The same on a Mac; on Windows and Linux the nearest font'],
		['Letter case and text size', 'The same'],
		['Light or dark', 'The same'],
		['Colours', 'Close, not identical. Imported colours leave photos and video alone'],
		['JavaScript', 'Comes over switched off. Turn it on in the editor after reading it']
	];
	const questions = [
		['What replaces Arc Boosts?', "In YARC, Bends. A Bend is a per-site change to how a page looks and behaves: zaps that hide parts of the page, a look (colours, font, text size), your own CSS and a small script. Arc's Boosts import as Bends."],
		['Can I import my Arc Boosts?', "Yes, on the Mac Arc was signed in on. After Import from Arc, YARC offers your Boosts; they are also under Settings › Import & Export › Bring Boosts from Arc. Arc stored Boosts on its server and kept only a cached copy on that Mac, so the copy can be incomplete, and a copied Arc folder doesn't contain them."],
		['Do Bends work on Windows and Linux?', 'Yes. Arc for Windows never had Boosts. Bends work in YARC on macOS, Windows and Linux, and sync between them.'],
		['Is a Bend script safe?', "A script runs in its own sandbox and gets the page and nothing more: no YARC or extension APIs. A script that arrives from a file, an import or sync is always off until you turn it on yourself on that computer, and it is switched off again if it changes somewhere else. YARC lists what a script appears able to do, but that quick read can miss things, so read a script before you turn it on."],
		['Can I import Boosts made before 2023?', "Those were small extensions in a folder. YARC's Import in Library › Bends takes the zip or the folder's manifest.json, or you can paste the styles and script into a new Bend."],
		['Can I use my user styles and userscripts?', 'Yes. Library › Bends › Import takes .user.css and .user.js files and site##selector hiding rules. A userscript runs without GM_ functions.']
	];
</script>

<Page
	title="Arc Boosts alternative: Bends in YARC Browser"
	description="Bends are YARC's answer to Arc's Boosts: zap parts of a page, change its look, add CSS and a sandboxed script. Your Arc Boosts import as Bends."
	path="/arc-boosts-alternative"
	name="Boosts alternative"
	chip="Boosts become Bends"
	heading="An alternative to Arc's Boosts."
	lede="A Bend changes a site for good: hide the parts you don't want, give it your colours and font, add your own styles or a small script. Bends are YARC's answer to Arc's Boosts, and the Boosts you made in Arc import as Bends."
	ld={[faqLd(questions)]}
	related={['/migrate-from-arc', '/import-from-arc', '/features', '/arc-alternative']}
>
	<section class="band">
		<div class="wrap">
			<figure>
				<img class="shot" src="/media/bends-board.webp" alt="A board in YARC that shows what Bends can do to a page" width="1600" height="1234" />
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What a Bend holds</h2>
			<ul class="grid">
				<li><h3>Zaps</h3><p>Pick an element on the page and hide it, blur it until you hover, or dim it. "Zap all like this" takes its siblings too.</p></li>
				<li><h3>Look</h3><p>Light or dark, two colours and how strongly they wash the page, brightness, contrast, font, text size and letter case.</p></li>
				<li><h3>Styles</h3><p>Your own CSS, typed in YARC or in your own editor: YARC applies each save.</p></li>
				<li><h3>A script</h3><p>A small script that runs when the page is ready, in its own sandbox, with its own console in the editor.</p></li>
				<li><h3>When</h3><p>Which sites, which Spaces, light or dark, incognito or not, and in which order when several Bends match a page.</p></li>
				<li><h3>Versions</h3><p>The last 20 saved versions of each Bend are kept, so you can go back.</p></li>
			</ul>
			<p style="margin-top: 20px">
				Start one from the command bar with <strong>Bend This Site</strong> or <strong>Zap Something</strong>;
				typing "boost" finds them too. The Bend button in the address field lists this site's Bends, with
				<strong>Hold to See the Original</strong> and <strong>Reload Without Bends</strong>.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Boosts and Bends, side by side</h2>
			<table>
				<thead><tr><th></th><th>Arc's Boosts</th><th>YARC's Bends</th></tr></thead>
				<tbody>{#each compare as [what, boost, bend]}<tr><td>{what}</td><td data-label="Boosts">{boost}</td><td data-label="Bends">{bend}</td></tr>{/each}</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Bringing your Boosts over</h2>
			<ol>
				<li>Use the Mac that Arc was signed in on. Arc kept Boosts on its server, and only that Mac has a copy.</li>
				<li>Press <kbd>⌘T</kbd> and run <strong>Import from Arc</strong>. When the copy holds Boosts, YARC offers them afterwards. They are always under <strong>Settings › Import &amp; Export › Bring Boosts from Arc…</strong></li>
				<li>Choose <strong>This Space</strong> or <strong>All Spaces</strong>. Importing again updates the Bends you already brought; it doesn't duplicate them.</li>
				<li>On another computer, Windows and Linux included, get the Bends through sync or as exported files.</li>
			</ol>
			<table>
				<thead><tr><th>In the Boost</th><th>In the Bend</th></tr></thead>
				<tbody>{#each brought as [what, how]}<tr><td>{what}</td><td>{how}</td></tr>{/each}</tbody>
			</table>
			<p>
				YARC never asks Arc's server for anything. Arc trimmed its copy, so a Boost can be missing from it, and a
				shared Boost you never installed in Arc isn't there.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What a Bend can never do</h2>
			<p>
				In 2024 a flaw in the server that stored Arc's Boosts let a Boost run its script in someone else's
				browser (CVE-2024-45489). Bends have no server and no account, and these rules hold however a Bend
				arrives:
			</p>
			<ul>
				<li>A Bend can't switch its own script on: not from a file, a link, an import or sync.</li>
				<li>A script gets the page and nothing more. It can't reach YARC or extension APIs.</li>
				<li>A shared Bend's styles load nothing from other sites unless you allow the host by name.</li>
				<li>Bends don't run on YARC's own pages, extension pages or the extension store.</li>
				<li>Bends don't run in incognito windows unless you turn that on for the Bend.</li>
			</ul>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Questions</h2>
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>
</Page>
