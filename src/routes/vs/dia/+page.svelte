<script>
	import Versus from '$lib/Versus.svelte';
	import { yarc } from '$lib/yarc-facts.js';

	const rows = [
		['Made by', yarc.who, 'The Browser Company, the makers of Arc, now part of Atlassian'],
		['Engine', yarc.engine, 'Chromium'],
		['Source', `Open, ${yarc.licence}`, 'Closed. Its terms of use forbid attempts to obtain the source code'],
		['Runs on', yarc.platforms, 'macOS 14+ on Apple silicon, and Windows. Its site mentions no Linux version'],
		['Account', yarc.account, 'An Atlassian account is required to use Dia'],
		['Price', yarc.price, 'Free without AI. AI plans at $10 and $100 a month, after a 14-day trial'],
		['AI', yarc.ai, 'Built in: chat, Skills, a Morning Brief and more. Requests go through Atlassian\'s AI Gateway to model providers'],
		['Collected', yarc.collected, "Product analytics that can't be turned off. Some content data is used to improve Dia by default, with a setting to turn that off"],
		['Sidebar and spaces', 'Sidebar, Spaces with their own profiles, pinned tabs, folders', 'Sidebar, Profiles (Arc\'s Spaces), pinned tabs, Favorites, Folders'],
		['Split view and Peek', 'Split view up to four tabs, Peek', 'Splits, Peek'],
		['Import from Arc', yarc.arcImport, 'Passwords, history, tabs, Profiles, Folders, bookmarks and extensions, while Arc is still installed'],
		['Sync', yarc.sync, 'End-to-end encrypted, through your account'],
		['Phone app', yarc.phone, 'None found on its site']
	];
	const questions = [
		['Is Dia the new Arc?', "Dia is The Browser Company's successor to Arc. Arc for macOS and Windows stopped working on 22 December 2026, and arc.net sends Arc users to Dia. Dia is built around AI; YARC is a browser that keeps working the way Arc did."],
		['Is Dia open source?', 'No. Dia is a closed-source product, and its terms of use forbid attempts to obtain its source code. YARC is open source under GPL-3.0-or-later.'],
		['Do I need an account for Dia?', "Yes. Dia's security page says you need an Atlassian account to use it. YARC has no account."],
		['Does Dia run on Linux?', "Dia's site lists macOS and Windows. YARC runs on macOS, Windows and Linux."],
		['Which imports more from Arc?', "They differ. Dia brings passwords and extensions, which YARC doesn't. YARC brings the archive and, on the Mac Arc ran on, your Boosts as Bends."]
	];
</script>

<Versus
	other="Dia"
	path="/vs/dia"
	title="YARC Browser vs Dia: two successors to Arc (December 2026)"
	description="Dia is The Browser Company's closed-source AI browser and needs an Atlassian account. YARC is open source with no account. The differences, with sources."
	lede="Dia is where The Browser Company sends Arc users: a Chromium browser built around AI, from the company that made Arc. YARC is an independent, open-source browser that keeps Arc's way of working."
	summary={[
		'Dia is the better pick if you want AI built into the browser, a company behind it, and an import that brings your Arc passwords and extensions.',
		'YARC is the better pick if you want open source, no account, nothing collected, Linux, or a browser without AI in it.'
	]}
	{rows}
	pickOther={[
		'You want AI in the browser: chat with your tabs, Skills, a daily brief.',
		'You want your Arc passwords and extensions brought over for you.',
		"You want a product with a company's support and security team behind it.",
		"You already have an Atlassian account and don't mind signing in to browse."
	]}
	pickYarc={[
		'You want to read, change and keep the code of your browser.',
		'You want no account and no analytics.',
		'You use Linux, an Intel Mac or macOS 13.',
		'You want your Boosts to come along, and a browser with no AI unless you connect one yourself.'
	]}
	sources={[
		['Dia: home page (platforms)', 'https://www.diabrowser.com/'],
		['Dia: students page (macOS 14+, Apple silicon)', 'https://www.diabrowser.com/students'],
		['Dia: security page (Chromium, Atlassian account, data)', 'https://www.diabrowser.com/security'],
		['Dia: pricing', 'https://www.diabrowser.com/pricing'],
		['Dia: terms of use', 'https://www.diabrowser.com/termsofuse'],
		['Dia: Mac changelog', 'https://www.diabrowser.com/changelog/mac'],
		['Dia: Windows changelog', 'https://www.diabrowser.com/changelog/windows'],
		["arc.net (Arc's end, import into Dia)", 'https://arc.net/']
	]}
	{questions}
	related={['/vs/zen', '/vs/ardia', '/vs/cra', '/arc-alternative']}
/>
