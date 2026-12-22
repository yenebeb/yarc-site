<script>
	import Page from '$lib/Page.svelte';
	import { site } from '$lib/site.js';

	const moves = [
		['Spaces', "In Arc's order, with their names, colours and icons."],
		['Profiles', 'Each space keeps its own logins, history and extensions apart.'],
		['Favorites, pinned tabs and folders', 'Where you left them in the sidebar.'],
		['Today tabs and the archive', 'The tabs you had open, and the ones Arc had put away.'],
		['History', 'Every visit, per profile.'],
		['Boosts', "On the Mac Arc was signed in on. They become Bends, YARC's per-site changes: their zaps, styles, font, text size and colours (colours come close, not identical)."]
	];
	const stays = [
		['Passwords and logins', 'Export your passwords from Arc (arc://settings/passwords → ⋮ → Export) into a password manager.'],
		['Easels', "They live on Arc's servers. YARC has Canvases instead."],
		['Notes', "YARC doesn't have these yet."],
		['Boosts made before 2023', 'The ones with their own folder of files: paste their styles and script into a new Bend.'],
		['Extensions', 'Reinstall them from the Chrome Web Store.']
	];
	const howTo = {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name: 'Import your Arc spaces, folders and pinned tabs into YARC',
		tool: { '@type': 'HowToTool', name: 'YARC Browser' },
		step: [
			{ '@type': 'HowToStep', name: 'Install YARC', text: 'Download YARC for macOS, Windows or Linux and open it.', url: `${site}/download` },
			{ '@type': 'HowToStep', name: 'Run Import from Arc', text: "Press ⌘T (Ctrl+T on Windows) and run Import from Arc. YARC reads Arc's own files, so Arc doesn't have to open." },
			{ '@type': 'HowToStep', name: 'Bring your Boosts', text: 'On the Mac Arc was signed in on, YARC offers your Boosts after the import and turns them into Bends.' }
		]
	};
</script>

<Page
	title="Import your Arc spaces, folders and pinned tabs into YARC"
	description="YARC reads Arc's own files and brings over your spaces, profiles, favorites, pinned tabs, folders, archive, history and Boosts. What moves, what doesn't, and how."
	path="/import-from-arc"
	name="Import from Arc"
	chip="Moving from Arc"
	heading="Bring your Arc sidebar along."
	lede="YARC reads Arc's own files on your computer, so your spaces, folders and pinned tabs move over in one step. Arc doesn't have to open for it: its files stay on disk after the shutdown of 22 December 2026."
	ld={[howTo]}
>
	<section class="band">
		<div class="wrap">
			<h2>How to import</h2>
			<ol class="steps">
				<li><strong>Install YARC</strong><span class="muted">From the <a href="/download">download page</a>.</span></li>
				<li><strong>Press <kbd>⌘T</kbd>, run Import from Arc</strong><span class="muted"><kbd>Ctrl+T</kbd> on Windows. Your sidebar fills itself.</span></li>
				<li><strong>Bring your Boosts</strong><span class="muted">YARC offers them after the import. They are always under Settings › Import &amp; Export › Bring Boosts from Arc…</span></li>
			</ol>
			<p style="margin-top: 24px">Want every step, from what to check first to signing in again? <a href="/migrate-from-arc">Migrate from Arc, step by step</a>. What a Boost becomes: <a href="/arc-boosts-alternative">Boosts and Bends</a>.</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What moves over</h2>
			<table>
				<tbody>{#each moves as [what, how]}<tr><td>{what}</td><td>{how}</td></tr>{/each}</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What doesn't</h2>
			<table>
				<tbody>{#each stays as [what, instead]}<tr><td>{what}</td><td>{instead}</td></tr>{/each}</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap split">
			<div>
				<h2>Moving to another computer</h2>
				<p>
					Copy <code>~/Library/Application Support/Arc</code> from the old Mac, then pick
					<strong>Use a Different Copy…</strong> in the import.
				</p>
				<p>
					That folder doesn't hold your Boosts: bring those over on the Mac Arc ran on, then move the Bends
					with sync or as exported files.
				</p>
				<p>Coming from Zen, Chrome, Edge or Brave? YARC imports from those too, and from any bookmarks file.</p>
			</div>
			<figure>
				<img class="shot" src="/media/harbour-voyage-return.webp" alt="YARC's start page on the Harbour background: Captain sailing home at sunset" width="1586" height="992" loading="lazy" />
				<figcaption>Home port. The Harbour background, at sunset.</figcaption>
			</figure>
		</div>
	</section>
</Page>
