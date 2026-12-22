<script>
	import Page from '$lib/Page.svelte';
	import { faqLd, repo } from '$lib/site.js';

	const questions = [
		['Is there an open-source Chromium browser with workspaces and a command bar?', 'Yes. YARC is open source under GPL-3.0-or-later and built on Chromium. It has Spaces, each with its own profile, and a command bar that opens tabs, searches, switches to an open tab and runs commands. It is not the only one: Ardia and Cra are open-source Chromium browsers with those features too.'],
		['Which licence does YARC use?', 'GPL-3.0-or-later. You can read the code, change it, build it and share your version under the same licence.'],
		['Is YARC a Chromium fork?', "No. YARC is built on Electron, which ships Chromium unchanged. That is how a one-person project gets Chromium's security fixes within about a day of Electron publishing them, without rebasing a fork on every Chrome release."],
		['Do Chrome Web Store extensions work?', 'Yes, per profile. Manifest V3 ad blockers such as uBlock Origin Lite work. Manifest V2 extensions are not supported.'],
		['Does YARC send telemetry?', 'No. There is no telemetry, no account and no YARC server, and nothing is counted or reported, not even crashes. On its own YARC only goes online to check for updates and to refresh its ad-blocking lists.'],
		['How can YARC sync without a server?', "Each computer writes encrypted files into a place you choose: Google Drive, OneDrive, Dropbox, iCloud Drive, any folder you already sync, your own WebDAV server, or directly to your other computers on the same network. The key comes from a sync password that never leaves your computers, so the place that holds the files only sees encrypted data."]
	];
</script>

<Page
	title="Open-source Chromium browser with Spaces: YARC Browser"
	description="YARC is a GPL-3.0 Chromium browser with Spaces, a command bar and split view. Chrome Web Store extensions, no telemetry, no account, sync without a server."
	path="/open-source-chromium-arc"
	name="Open-source Chromium"
	chip="GPL-3.0 · Chromium"
	heading="Open-source Chromium, with Spaces and a command bar."
	lede="Most open-source Chromium browsers look like Chrome: a tab strip and a bookmarks bar. YARC is one that works like Arc instead, with a sidebar, Spaces and a command bar, and every line of it is on GitHub under GPL-3.0."
	ld={[faqLd(questions)]}
	related={['/features', '/vs/ardia', '/vs/cra', '/vs/zen', '/arc-for-linux', '/whats-new']}
>
	<section class="band">
		<div class="wrap split">
			<div>
				<h2>Spaces</h2>
				<p>
					Each space has its own colour and its own profile, so logins, history and extensions stay apart: work
					in one, personal in another. Swipe on the sidebar or press a shortcut to switch.
				</p>
				<h2 style="margin-top: 32px">Command bar</h2>
				<p>
					One box, on <kbd>⌘T</kbd> or <kbd>Ctrl+T</kbd>. It opens a tab, searches, switches to a tab that is
					already open, and runs commands such as Import from Arc or Export Everything.
				</p>
				<p><a href="/features">Every feature, with pictures</a></p>
			</div>
			<img class="shot" src="/media/spaces.gif" alt="Switching from the Personal space to the Work space in the YARC sidebar" width="1088" height="688" />
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What is under it</h2>
			<table>
				<tbody>
					<tr><td>Licence</td><td>GPL-3.0-or-later. The <a href={repo}>whole browser is on GitHub</a>, with its tests and its release pipeline.</td></tr>
					<tr><td>Engine</td><td>Chromium, through Electron. Sites behave as in Chrome, and Google sign-in and company SSO work.</td></tr>
					<tr><td>Security fixes</td><td>Electron ships Chromium's security fixes as patch releases, usually within a day or two of Chrome. YARC merges and releases them automatically.</td></tr>
					<tr><td>Extensions</td><td>From the Chrome Web Store, per profile. Manifest V3 ad blockers work; Manifest V2 extensions don't.</td></tr>
					<tr><td>Ad blocking</td><td>Built in, on by default.</td></tr>
					<tr><td>Platforms</td><td>macOS 13+, Windows 10 and 11, Linux, from one codebase.</td></tr>
				</tbody>
			</table>
			<p><a href="https://github.com/yenebeb/yarc/blob/main/docs/why-electron.md">Why Electron, what it costs, and the memory measurements</a></p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>No telemetry, no account</h2>
			<p>
				YARC has no servers to send anything to. Nothing is counted or reported, not even crashes, and there is
				no account to make. On its own it goes online for two things: to check for updates, and to refresh its
				ad-blocking lists. Your data is in one folder on your computer, and <strong>Export Everything</strong>
				writes it out as files other browsers and tools read.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Sync without a YARC server</h2>
			<p>
				Your spaces, pinned tabs, favorites, settings, history and Bends can sync between your computers. There
				is no YARC server in between, so you choose where the files live:
			</p>
			<ul>
				<li><strong>A cloud drive YARC signs in to:</strong> Google Drive, OneDrive or Dropbox. YARC only gets its own app folder there.</li>
				<li><strong>A folder another app already syncs:</strong> iCloud Drive, Syncthing, anything.</li>
				<li><strong>Your own server,</strong> over WebDAV.</li>
				<li><strong>No server at all:</strong> directly between computers on the same network.</li>
			</ul>
			<p>
				Everything is sealed with AES-256-GCM before it leaves your computer. The key is derived from your sync
				password with scrypt, and the password is never stored or sent. Each computer writes only its own files,
				so two computers never edit the same file. Today tabs and canvases stay on each computer, and incognito
				windows never sync.
			</p>
			<p><a href="https://github.com/yenebeb/yarc/blob/main/docs/history-sync.md">How sync works, in full</a></p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>The trade-offs</h2>
			<table>
				<tbody>
					<tr><td>No Widevine</td><td>Netflix, Disney+ and the Spotify web player don't play. Stock Electron has no Widevine module.</td></tr>
					<tr><td>A little behind Chrome</td><td>New Chromium versions arrive a few weeks later than in Chrome. Security fixes don't wait for that.</td></tr>
					<tr><td>Not signed by Apple or Microsoft</td><td>The first launch needs one extra click. Updates are signed with YARC's own key and checked before they install.</td></tr>
					<tr><td>Desktop only</td><td>There is no phone app.</td></tr>
					<tr><td>One maintainer</td><td>YARC is one person's spare-time project with contributors. Every change is a reviewed pull request.</td></tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Other open-source browsers like this</h2>
			<p>
				YARC is not alone, and one of the others may suit you better. As of December 2026:
				<a href="/vs/ardia">Ardia</a> (GPL-3.0, Chromium) is strongest on the Mac, <a href="/vs/cra">Cra</a> (MIT,
				Chromium) is for the Mac only, and <a href="/vs/zen">Zen</a> (MPL 2.0) is built on Firefox, not Chromium.
				Each comparison page lists its sources.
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
