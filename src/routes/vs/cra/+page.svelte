<script>
	import Versus from '$lib/Versus.svelte';
	import { yarc } from '$lib/yarc-facts.js';

	const rows = [
		['Engine', yarc.engine, "Its own Chromium build in a native Mac app, plus Safari's WebKit engine"],
		['Licence', yarc.licence, 'MIT'],
		['Runs on', yarc.platforms, 'macOS 14+ only, Apple silicon and Intel. Windows and Linux are on its roadmap under "Later"'],
		['Phone app', yarc.phone, 'Cra for iPhone, on the App Store'],
		['Extensions', yarc.extensions, 'Chrome Web Store'],
		['Spaces and profiles', 'Spaces, each with its own profile', 'Spaces and profiles'],
		['Split view', 'Up to four tabs', 'Up to four pages'],
		['Peek, command bar, small window', 'Peek, command bar, Little Window', 'Peek, command bar, Little Windows'],
		['Per-site changes and boards', 'Bends and Canvases', 'Boosts and Easels'],
		['Today tabs', 'Archive after 12 hours to 30 days, or never', 'Archive after 12 hours to 30 days'],
		['Import from Arc', yarc.arcImport, 'Spaces, pinned tabs, folders, favorites, the archive, passwords and sign-ins, and the extensions you pick. Not history, Boosts or Easels'],
		['Account', yarc.account, 'None'],
		['Sync', yarc.sync, 'Between your Macs, through your own iCloud'],
		['Collected', yarc.collected, 'A daily count with a random ID, on by default, with a switch to turn it off. Usage stats and crash reports are off until you turn them on'],
		['Netflix and other DRM video', yarc.drm, "Plays, in Safari's engine with Apple's FairPlay"],
		['Signed', yarc.signed, 'Signed and notarized by Apple'],
		['Price', yarc.price, 'Free']
	];
	const questions = [
		['Does Cra run on Windows or Linux?', "No. As of 22 December 2026 Cra is for macOS 14 and later, with an iPhone app. Its roadmap lists Windows and Linux as later work. YARC runs on macOS, Windows and Linux."],
		['Are YARC and Cra both open source?', 'Yes. Cra is MIT-licensed and YARC is GPL-3.0-or-later. Both are built on Chromium and install extensions from the Chrome Web Store.'],
		['Which is better on a Mac?', "If you only use Macs, Cra has real advantages: it is a native Mac app signed and notarized by Apple, Netflix and Spotify play in it, it imports your Arc passwords, and it has an iPhone app. YARC also runs on macOS 13, and brings your Arc history and Boosts along."],
		['Which imports more from Arc?', "They differ. Cra imports passwords and sign-ins and can reinstall your extensions; YARC doesn't. YARC imports browsing history and, on the Mac Arc ran on, Boosts as Bends; Cra's site says those stay in Arc."]
	];
</script>

<Versus
	other="Cra"
	path="/vs/cra"
	title="YARC Browser vs Cra, compared (December 2026)"
	description="Cra is an open-source Arc replacement for the Mac and iPhone. YARC is one for Mac, Windows and Linux. A table of the differences, with sources."
	lede="Two open-source, Chromium-based browsers made for people leaving Arc, both free and both without an account. Cra is a native app for the Mac. YARC is the same browser on macOS, Windows and Linux."
	summary={[
		'Cra is the better pick if you only use Macs: it is signed and notarized by Apple, streaming sites play, it imports your Arc passwords and it has an iPhone app.',
		'YARC is the better pick if any of your computers runs Windows or Linux, if you want your Arc history and Boosts to come along, or if you want a browser that sends nothing at all.'
	]}
	{rows}
	pickOther={[
		'All your computers are Macs on macOS 14 or newer.',
		'You want Netflix, Disney+ or Spotify to play in your browser.',
		'You want an app signed and notarized by Apple, with no first-launch warning.',
		'You want your Arc passwords and sign-ins brought over.',
		'You want the same browser on your iPhone.'
	]}
	pickYarc={[
		'You use Windows or Linux, or sync between a Mac and one of those.',
		'You want your Arc history and your Boosts to come along.',
		'You want nothing sent by default, not even a daily count.',
		'You want sync that is not tied to iCloud.',
		'You are on macOS 13.'
	]}
	sources={[
		['Cra: download page (platforms)', 'https://crabrowser.app/download'],
		['Cra: features', 'https://crabrowser.app/features'],
		['Cra: moving from Arc', 'https://crabrowser.app/move-from-arc'],
		['Cra: roadmap (Windows and Linux)', 'https://crabrowser.app/roadmap'],
		['Cra: privacy', 'https://crabrowser.app/privacy'],
		['Cra: repository, README and licence (github.com/crabrowser/cra)', 'https://github.com/crabrowser/cra']
	]}
	{questions}
	related={['/vs/ardia', '/vs/zen', '/vs/dia', '/arc-for-windows']}
/>
