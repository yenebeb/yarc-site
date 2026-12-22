<script>
	import Page from '$lib/Page.svelte';
	import { faqLd } from '$lib/site.js';

	const questions = [
		['What is YARC?', 'A free, open-source, Chromium-based web browser for macOS, Windows and Linux, made for people who loved Arc. It has a vertical-tab sidebar, Spaces, a command bar, split view and Peek, runs Chrome extensions and blocks ads out of the box.'],
		['What happened when Arc shut down?', "On 22 December 2026 Arc stopped opening; its files stay on disk. YARC imports from those files, so your sidebar can still move over."],
		['Which browser can import my Arc spaces, folders and pinned tabs?', "YARC reads them straight from Arc's own files. Install YARC, press ⌘T (Ctrl+T on Windows) and run Import from Arc. Your spaces, profiles, favorites, pinned tabs, folders, Today tabs, archive and history appear in the sidebar, and your Boosts come over as Bends."],
		['Is there an Arc browser for Windows and Linux?', 'YARC runs on macOS, Windows and Linux (experimental), with the same sidebar, Spaces and shortcuts on all three.'],
		['Is YARC private?', 'It collects nothing: no telemetry, no account, no servers. It only goes online on its own to check for updates and to refresh its ad-blocking lists.'],
		['Is YARC free?', 'Yes. It is open source under GPL-3.0, and Export Everything hands all your data back in one folder.'],
		['Can I sign in to Google?', "Yes, including company SSO. Only sites that demand managed Google Chrome won't work; use Open in Chrome for those."],
		['Does it sync with my Google account, or between my computers?', 'Google only lets Chrome use Chrome Sync, so use Import from Chrome once instead. Your spaces, pinned tabs, favorites, settings and history can sync between your own computers, encrypted, through Google Drive, OneDrive, Dropbox, iCloud Drive, a folder you already sync or your own server. Today tabs and canvases stay on each computer.'],
		['Do Chrome extensions work?', 'Yes, from the Chrome Web Store, per profile. uBlock Origin Lite and Dark Reader are tested, and 1Password fills logins.'],
		['Do I need an ad-blocker extension?', "No, blocking is built in. If you'd rather use your own, Manifest V3 blockers like uBlock Origin Lite block too."],
		['Can I watch Netflix, Disney+ or Spotify?', "Not in YARC: it has no Widevine, which those need. Open in Chrome sends such a page to Chrome."],
		['Why Electron?', "It's real Chromium, so sites and Chrome extensions work as in Chrome, without a one-person project maintaining a fork. Memory use is about the same as Chrome's."],
		['How do I leave YARC?', 'Press ⌘T and run Export Everything. It writes one folder: a bookmarks file every browser imports, your history, a list of your extensions, and your Bends as user styles and userscripts.'],
		['Who makes YARC?', 'One person, in their spare time, with contributors on GitHub. YARC is independent and not affiliated with The Browser Company; "Arc" is their trademark.'],
		['Is YARC the same as the YARC launcher for YARG?', 'No. YARC Browser is a web browser and has nothing to do with the launcher of the rhythm game YARG. It was called Arc Shell until November 2026.']
	];
</script>

<Page
	title="YARC Browser questions and answers"
	description="What YARC is, what it imports from Arc, whether it is private and free, which extensions work, how sync works and who makes it."
	path="/faq"
	name="Questions"
	chip="Questions"
	heading="Asked before boarding."
	lede="Short answers about YARC, the open-source Arc alternative. More detail is in the README on GitHub."
	ld={[faqLd(questions)]}
	related={['/migrate-from-arc', '/arc-for-windows', '/arc-for-linux', '/open-source-chromium-arc', '/vs/zen', '/vs/dia']}
>
	<section class="band">
		<div class="wrap">
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>
</Page>
