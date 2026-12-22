<script>
	import Page from '$lib/Page.svelte';
	import { faqLd, site } from '$lib/site.js';

	const steps = [
		['Check what you still have', "Arc stopped opening on 22 December 2026, but it left its files on your computer, and those are all YARC needs. Leave Arc installed and don't delete its folder. Two things could only be saved while Arc still ran: an export of your passwords, and exports of your Easels. If you made them, keep those files."],
		['Install YARC', 'Download it for macOS, Windows or Linux. YARC is not signed by Apple or Microsoft yet, so the first launch needs one extra click: Open Anyway on macOS, More info then Run anyway on Windows.', '/download'],
		['Run Import from Arc', "Press ⌘T (Ctrl+T on Windows and Linux), type Import from Arc and press Enter. YARC finds Arc's folder and asks before it reads it. Choose Import."],
		['Look over your sidebar', 'Your spaces are there in Arc\'s order, with their names, colours and icons, each with its own profile. Favorites, pinned tabs and folders are where you left them. The tabs you had open are Today tabs, and the tabs Arc had put away are in the archive.'],
		['Bring your Boosts', 'On the Mac Arc was signed in on, YARC offers your Boosts after the import. Choose This Space or All Spaces. They become Bends. You can do this later under Settings › Import & Export › Bring Boosts from Arc.'],
		['Sign in again and reinstall extensions', 'Logins and passwords do not come over. Sign in on your sites, or import your password export into a password manager. Install your extensions again from the Chrome Web Store, in each space that needs them.'],
		['Make YARC your default browser', 'Press ⌘T (Ctrl+T) and run Make YARC the Default Browser.']
	];
	const over = [
		['Spaces', "In Arc's order, with names, colours and icons"],
		['Profiles', 'Each space keeps its own logins, history and extensions apart'],
		['Favorites', 'At the top of the sidebar'],
		['Pinned tabs and folders', 'Where you left them'],
		['Today tabs', 'The tabs you had open'],
		['Archive', 'The tabs Arc had put away'],
		['History', 'Every visit, per profile'],
		['Boosts', 'As Bends, on the Mac Arc was signed in on: zaps, styles, font, text size and colours (colours come close, not identical)']
	];
	const not = [
		['Passwords and logins', 'Arc had to be open to export them. If you made that export before it closed, import the file into a password manager. Otherwise sign in again, or reset the password on the site.'],
		['Easels', "They lived on Arc's servers. Only the ones you exported from Arc's Library before the shutdown are left. YARC has Canvases for new ones."],
		['Arc Notes', "YARC doesn't have notes yet."],
		['Extensions', 'Reinstall them from the Chrome Web Store.'],
		['Boosts made before 2023', 'The ones with their own folder of files: paste their styles and script into a new Bend.']
	];
	const questions = [
		['Can I still migrate from Arc after the shutdown?', "Yes. Since 22 December 2026 Arc no longer opens, but its files stay on your computer, and YARC imports from those files. Arc doesn't have to run."],
		['How long does the migration take?', 'The import itself is one command. Signing in to your sites again and reinstalling extensions takes the rest of the time.'],
		['Do I need to export anything from Arc first?', "No. YARC reads Arc's own files directly. Passwords and Easels are the exception: they only come along if you exported them from Arc while it still ran."],
		['How do I migrate to a different computer?', 'Copy the folder ~/Library/Application Support/Arc from the old Mac to the new computer. In YARC, run Import from Arc and pick Use a Different Copy. That folder has no Boosts: import those into YARC on the old Mac, then move the Bends with sync or as exported files.'],
		['Does the import work from Arc for Windows?', 'Yes, for spaces, profiles, favorites, pinned tabs, folders, Today tabs, the archive and history. Arc for Windows never had Boosts.'],
		['Is anything sent anywhere during the import?', "No. YARC reads the files on your computer and never contacts Arc's servers. YARC has no servers of its own."],
		['What if I want to leave YARC later?', 'Press ⌘T and run Export Everything. It writes one folder: a bookmarks file every browser imports, your history, a list of your extensions, and your Bends as user styles and userscripts.']
	];
	const howTo = {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name: 'Migrate from Arc to YARC Browser',
		description: 'Move your Arc spaces, profiles, favorites, pinned tabs, folders, Today tabs, archive, history and Boosts into YARC after the Arc shutdown of 22 December 2026.',
		tool: [{ '@type': 'HowToTool', name: 'YARC Browser' }],
		supply: [{ '@type': 'HowToSupply', name: "Arc's files, still on your computer" }],
		step: steps.map(([name, text, path], index) => ({ '@type': 'HowToStep', position: index + 1, name, text, url: `${site}${path ?? `/migrate-from-arc#step-${index + 1}`}` }))
	};
</script>

<Page
	title="Migrate from Arc, step by step: YARC Browser"
	description="A walkthrough for moving from Arc to YARC after the shutdown: what to check first, running Import from Arc, your Boosts, and what to set up again by hand."
	path="/migrate-from-arc"
	name="Migrate from Arc"
	chip="Arc shut down on 22 December 2026"
	heading="Migrate from Arc, step by step."
	lede="Arc no longer opens, but your sidebar is still on your computer. This guide walks through the move to YARC from start to finish. The import is one command; most of the time goes to signing in to your sites again. For the short list of what transfers, see Import from Arc."
	ld={[howTo, faqLd(questions)]}
	related={['/import-from-arc', '/arc-boosts-alternative', '/arc-for-windows', '/arc-alternative']}
>
	<section class="band">
		<div class="wrap">
			<h2>The steps</h2>
			<ol class="steps long">
				{#each steps as [name, text, link], index}
					<li id="step-{index + 1}"><strong>{name}</strong><span class="muted">{text}</span>{#if link}<a href={link}>Download YARC</a>{/if}</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="band">
		<div class="wrap split">
			<div>
				<h2>Before you start</h2>
				<ul>
					<li><strong>Keep Arc's folder.</strong> On a Mac it is <code>~/Library/Application Support/Arc</code>. Uninstalling Arc is fine once the import is done and checked.</li>
					<li><strong>Import on the computer Arc ran on.</strong> That is the simplest, and for Boosts it is the only way: they are in a separate cache that only that Mac has.</li>
					<li><strong>Nothing is changed in Arc's files.</strong> YARC only reads them, so you can run the import again. Use a different copy if the first try wasn't what you wanted.</li>
				</ul>
			</div>
			<figure>
				<img class="shot" src="/media/sidebar.webp" alt="YARC browser with its vertical sidebar of favorites, a pinned tab and Today tabs next to a page" width="1600" height="1012" loading="lazy" decoding="async" />
				<figcaption>After the import: favorites on top, pinned tabs and folders, then Today tabs.</figcaption>
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What comes over</h2>
			<table>
				<tbody>{#each over as [what, how]}<tr><td>{what}</td><td>{how}</td></tr>{/each}</tbody>
			</table>
			<h2 style="margin-top: 48px">What does not, and what to do instead</h2>
			<table>
				<tbody>{#each not as [what, instead]}<tr><td>{what}</td><td>{instead}</td></tr>{/each}</tbody>
			</table>
			<p><a href="/import-from-arc">Import from Arc</a> is the short reference for this list. <a href="/arc-boosts-alternative">Boosts and Bends</a> has the detail on what a Boost becomes.</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Moving to another computer</h2>
			<ol>
				<li>On the old Mac, copy <code>~/Library/Application Support/Arc</code> to a drive or a shared folder.</li>
				<li>On the new computer, run <strong>Import from Arc</strong> in YARC and pick <strong>Use a Different Copy…</strong>, then choose the copied folder.</li>
				<li>Boosts are not in that folder. Import them into YARC on the old Mac, then move the Bends with sync or as exported files.</li>
			</ol>
			<p>What Arc called Little Arc is <strong>Little Window</strong> in YARC, Boosts are <strong>Bends</strong>, and Easels have <strong>Canvases</strong> as their counterpart. <a href="/arc-alternative">All the names, side by side</a>.</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Questions</h2>
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>
</Page>
