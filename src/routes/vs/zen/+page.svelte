<script>
	import Versus from '$lib/Versus.svelte';
	import { yarc } from '$lib/yarc-facts.js';

	const rows = [
		['Engine', yarc.engine, 'Firefox'],
		['Licence', yarc.licence, 'MPL 2.0'],
		['Runs on', yarc.platforms, 'macOS, Windows (x64 and Arm), Linux (x86-64 and aarch64 tarballs, Flathub)'],
		['Extensions', yarc.extensions, "Firefox add-ons from addons.mozilla.org. Chrome Web Store extensions are for Chromium browsers and don't install"],
		['Spaces', 'Spaces, each with its own profile', 'Workspaces (called Spaces in recent release notes), with Firefox container tabs to keep logins apart'],
		['Split view', 'Up to four tabs', 'Split View'],
		['Link preview', 'Peek', 'Glance'],
		['Small window for links from other apps', 'Little Window', 'Little Zen'],
		['Per-site changes', 'Bends: zaps, look, styles and a script', 'Boosts, and Zen Mods for the browser itself'],
		['Live folders', 'GitHub pull requests and RSS feeds', 'GitHub issues, pull requests and RSS feeds'],
		['Import from Arc', yarc.arcImport, 'Spaces and Profiles from Arc and Dia, built in since October 2026'],
		['Sync', yarc.sync, 'Firefox Sync, with a Mozilla account'],
		['Account', yarc.account, 'None to browse; a Mozilla account for sync'],
		['Collected', yarc.collected, 'Its privacy policy says it collects no telemetry and no crash reports'],
		['Netflix and other DRM video', yarc.drm, "Zen's FAQ says DRM video doesn't play on Windows and macOS because Zen has no Widevine licence yet. Its pre-release notes say builds are now signed for Widevine"],
		['Phone app', yarc.phone, 'None, and none planned according to its FAQ'],
		['Price', yarc.price, 'Free, funded by donations']
	];
	const questions = [
		['What is the main difference between YARC and Zen?', 'The engine. Zen is built on Firefox and takes Firefox add-ons. YARC is built on Chromium and takes Chrome Web Store extensions, and sites behave in it as they do in Chrome.'],
		['Can Zen install Chrome extensions?', "Zen's documentation names addons.mozilla.org as its source of extensions. Chrome Web Store extensions are made for Chromium browsers. Many extensions exist for both."],
		['Do both import from Arc?', "Yes. Zen imports Spaces and Profiles from Arc. YARC imports spaces, profiles, favorites, pinned tabs, folders, Today tabs, the archive and history, and Boosts on the Mac Arc ran on."],
		['Which one plays Netflix?', "As of 22 December 2026, neither is a safe choice for Netflix. YARC has no Widevine. Zen's FAQ says DRM video doesn't play on Windows and macOS, and its pre-release notes say a fix is on the way."]
	];
</script>

<Versus
	other="Zen"
	path="/vs/zen"
	title="YARC Browser vs Zen Browser, compared (December 2026)"
	description="YARC and Zen are both free, open-source browsers with a sidebar and Spaces. Zen is built on Firefox, YARC on Chromium. The differences, with sources."
	lede="Two free, open-source browsers that Arc users move to. Both have a sidebar, spaces, split view and an Arc import. They differ most in what is underneath: Zen is Firefox, YARC is Chromium."
	summary={[
		'Zen is the better pick if you want Firefox underneath, Firefox add-ons and Firefox Sync. It has been around longer, has Arm builds for Linux and a Flatpak, and has a store of mods for the browser itself.',
		"YARC is the better pick if you want Chromium: Chrome Web Store extensions, sites that behave as in Chrome, Arc's own shortcuts, and an Arc import that also brings your history and Boosts."
	]}
	{rows}
	pickOther={[
		'You want Firefox, not Chromium, under your browser.',
		'Your extensions are Firefox add-ons, or you sync with a Mozilla account.',
		'You run Linux on Arm, or want a Flatpak. YARC has neither.',
		'You want to restyle the browser itself with Zen Mods.'
	]}
	pickYarc={[
		'You want Chrome Web Store extensions and sites that behave as in Chrome.',
		"You want Arc's shortcuts and names to carry over with little relearning.",
		'You want your Arc history and Boosts to come along, not only spaces and tabs.',
		'You want sync that needs no account at all.'
	]}
	sources={[
		['Zen: repository and licence (github.com/zen-browser/desktop)', 'https://github.com/zen-browser/desktop'],
		['Zen: download page', 'https://zen-browser.app/download/'],
		['Zen: release notes', 'https://zen-browser.app/release-notes/'],
		['Zen: FAQ (DRM, mobile)', 'https://docs.zen-browser.app/faq'],
		['Zen: extensions', 'https://docs.zen-browser.app/user-manual/extensions'],
		['Zen: privacy policy', 'https://zen-browser.app/privacy-policy/']
	]}
	{questions}
	related={['/vs/ardia', '/vs/dia', '/vs/cra', '/open-source-chromium-arc']}
/>
