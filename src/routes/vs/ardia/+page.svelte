<script>
	import Versus from '$lib/Versus.svelte';
	import { yarc } from '$lib/yarc-facts.js';

	const rows = [
		['Engine', yarc.engine, "Its own Chromium build with Helium's privacy patches, in an app written in Rust. On the Mac it uses WebKit for sites that need it"],
		['Licence', yarc.licence, "GPL-3.0; Ardia's own source files are Apache 2.0"],
		['macOS', 'macOS 13+, Apple silicon and Intel', 'macOS 14+, Apple silicon. The Intel build is a nightly'],
		['Windows', 'Windows 10 and 11, x64 and Arm, in every release', 'Windows 10 and 11, x64 and Arm, as nightly builds. Ardia calls them an early (alpha) build'],
		['Linux', 'x86-64: AppImage, .deb with an apt repository, Arch package, in every release', 'x86-64 nightly builds: tarball, packages for Debian, Fedora and Arch, Flatpak, NixOS'],
		['Extensions', yarc.extensions, 'Chrome Web Store. uBlock Origin is built in'],
		['Spaces', 'Spaces, each with its own profile', 'Profiles: an Arc space becomes an Ardia profile'],
		['Split view', 'Up to four tabs', 'Up to three panes'],
		['Peek, command bar, small window', 'Peek, command bar, Little Window', 'Peek, command bar, Little Ardia'],
		['Per-site changes and boards', 'Bends and Canvases', "We found no equivalent of Boosts or Easels on Ardia's site"],
		['Import from Arc', yarc.arcImport, 'Spaces as profiles, pinned tabs, folders, favorites, split views, link rules, open tabs and the newest 100 archived tabs. Passwords and cookies on the Mac'],
		['Account', yarc.account, 'None'],
		['Sync', yarc.sync, 'Encrypted files in a folder you choose. No Ardia server'],
		['Collected', yarc.collected, 'Crash reports and usage counts are on by default after setup and can be turned off. A daily anonymous "opened today" count is always sent'],
		['Netflix and other DRM video', yarc.drm, 'On the Mac, streaming sites play in WebKit. On Linux, Widevine works'],
		['Signed', yarc.signed, 'Signed and notarized by Apple on the Mac. The Windows installer is not signed yet'],
		['Phone app', yarc.phone, 'Not in the app stores. The iPhone and iPad app is a TestFlight beta, and the Android app is a signed APK downloaded from GitHub'],
		['Price', yarc.price, 'Free, with donations']
	];
	const questions = [
		['Are YARC and Ardia both open source?', "Yes. YARC is GPL-3.0-or-later. Ardia ships under GPL-3.0, with its own source files under Apache 2.0."],
		['Which is better on Windows and Linux?', "As of 22 December 2026, Ardia's Windows and Linux builds are nightlies, and Ardia calls the Windows one an early alpha. YARC's Windows and Linux builds are part of every release and are covered by its end-to-end tests. Ardia has more Linux package formats, a Flatpak among them."],
		['Which is better on a Mac?', "On a Mac, Ardia has things YARC lacks: it is signed and notarized by Apple, and Netflix and other streaming sites play in its WebKit tabs. YARC runs on macOS 13 and on Intel Macs in its regular releases."],
		['Which sends less data?', 'YARC sends nothing about you or your use. Ardia has no account either, but turns crash reports and usage counts on by default after setup, with a switch to turn them off, and always sends a daily anonymous count.']
	];
</script>

<Versus
	other="Ardia"
	path="/vs/ardia"
	title="YARC Browser vs Ardia, compared (December 2026)"
	description="YARC and Ardia are open-source Chromium browsers for Arc users. Ardia is strongest on the Mac; its Windows and Linux builds are nightlies. With sources."
	lede="Two open-source, Chromium-based browsers made for people leaving Arc. Neither needs an account, and both sync without a server of their own. They differ in where they are finished and in what they send home."
	summary={[
		'Ardia is the better pick on a Mac if you want a signed and notarized app, streaming sites that play, your Arc passwords imported, or a phone app you can try as a beta.',
		'YARC is the better pick on Windows and Linux today, and if you want a browser that sends nothing at all, or want your Arc history and Boosts to come along.'
	]}
	{rows}
	pickOther={[
		'You are on a Mac and want Netflix, Disney+ or Spotify to play in your browser.',
		"You want an app signed and notarized by Apple, with no first-launch warning.",
		'You want your Arc passwords and cookies brought over on the Mac.',
		'You want a phone app and are fine with a TestFlight beta on iPhone or an APK on Android.',
		'You want a Flatpak, rpm or NixOS package on Linux.',
		'You want uBlock Origin itself built in.'
	]}
	pickYarc={[
		'You are on Windows or Linux and want a regular release, not a nightly.',
		'You want nothing sent by default: no usage counts, no crash reports, no daily count.',
		'You want your Arc history and Boosts to come along.',
		'You use Bends or Canvases, the answers to Boosts and Easels.',
		'You are on macOS 13.'
	]}
	sources={[
		['Ardia: home page and FAQ', 'https://ardia.dev/'],
		['Ardia: downloads', 'https://ardia.dev/downloads'],
		['Ardia: install guide (signing, Windows alpha)', 'https://ardia.dev/docs/install'],
		['Ardia: release notes', 'https://ardia.dev/release-notes/'],
		['Ardia: moving from Arc', 'https://ardia.dev/arc/'],
		['Ardia: sync', 'https://ardia.dev/docs/sync'],
		['Ardia: spaces and profiles', 'https://ardia.dev/docs/spaces-and-profiles'],
		['Ardia: privacy', 'https://ardia.dev/privacy/'],
		['Ardia: repository and licence (github.com/ardia-browser/ardia)', 'https://github.com/ardia-browser/ardia']
	]}
	{questions}
	related={['/vs/cra', '/vs/zen', '/vs/dia', '/arc-for-windows']}
/>
