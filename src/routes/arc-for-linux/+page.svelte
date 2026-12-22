<script>
	import Page from '$lib/Page.svelte';
	import { faqLd, latest } from '$lib/site.js';

	const questions = [
		['Is there an Arc browser for Linux?', 'Arc itself never shipped for Linux, and it shut down on 22 December 2026. YARC is a free, open-source browser with the same kind of sidebar, Spaces, command bar and split view, and it runs on Linux.'],
		['Which Linux packages does YARC have?', 'An AppImage for any x86-64 distribution, a .deb with an apt repository for Debian, Ubuntu 22.04 and newer and Mint, and a PKGBUILD for Arch Linux and Omarchy.'],
		['How does YARC update on Linux?', 'With the apt repository it updates with the rest of your system. With the Arch package, run yarc-update. With the AppImage, a pill in the sidebar says a new version is out and you download the new file.'],
		['Can I bring my Arc data from a Mac to Linux?', "Yes. Copy the folder ~/Library/Application Support/Arc from the Mac, run Import from Arc in YARC and pick Use a Different Copy. Boosts are not in that folder: import them into YARC on the Mac first, then move them with sync or as files."],
		['Do Chrome extensions work in YARC on Linux?', 'Yes. Extensions install from the Chrome Web Store, per profile. Manifest V2 extensions are not supported.'],
		['Does Netflix work in YARC on Linux?', "No. YARC has no Widevine, so Netflix, Disney+ and the Spotify web player don't play."]
	];
</script>

<Page
	title="Arc browser for Linux: YARC Browser (AppImage, deb, Arch)"
	description="Arc never came to Linux. YARC is a free, open-source browser with Arc's sidebar, Spaces and command bar. AppImage, .deb with apt repository, Arch package."
	path="/arc-for-linux"
	name="Arc for Linux"
	chip="AppImage · apt · Arch"
	heading="The Arc browser Linux never got."
	lede="Arc was made for macOS and later Windows, never for Linux. YARC is a free, open-source, Chromium-based browser with Arc's sidebar, Spaces, command bar and split view, and Linux gets the same browser as the other two."
	ld={[faqLd(questions)]}
	related={['/open-source-chromium-arc', '/arc-for-windows', '/migrate-from-arc', '/features']}
>
	<section class="band">
		<div class="wrap">
			<figure>
				<img class="shot" src="/media/command-bar.gif" alt="Typing in the YARC command bar to switch to an open tab" width="1088" height="688" />
				<figcaption>The command bar. Recorded on a Mac; the Linux version has the same one, on <kbd>Ctrl+T</kbd>.</figcaption>
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Install</h2>

			<h3>Debian, Ubuntu (22.04+), Mint</h3>
			<p>Add YARC's apt repository once, and it updates with the rest of your system.</p>
			<pre><code>sudo curl -fLo /etc/apt/sources.list.d/yarc.sources https://github.com/yenebeb/yarc/releases/latest/download/yarc.sources && sudo apt update && sudo apt install yarc</code></pre>
			<p>Or download <code>YARC-&lt;version&gt;-amd64.deb</code> from <a href={latest}>the newest release</a> and install that one file.</p>

			<h3 style="margin-top: 28px">Arch Linux, Omarchy</h3>
			<p>A package with a launcher entry. It needs <code>base-devel</code>. Run <code>yarc-update</code> to get a new version.</p>
			<pre><code>curl -LO https://github.com/yenebeb/yarc/releases/latest/download/PKGBUILD && makepkg -si</code></pre>

			<h3 style="margin-top: 28px">Any distribution: AppImage</h3>
			<p>Download <code>YARC-&lt;version&gt;-x86_64.AppImage</code> from <a href={latest}>the newest release</a>, make it executable and run it.</p>
			<pre><code>chmod +x YARC-*-x86_64.AppImage && ./YARC-*-x86_64.AppImage</code></pre>
			<p>On Ubuntu 24.04 and newer you may need to allow unprivileged user namespaces for Chromium's sandbox.</p>
			<p>To make YARC your default browser, press <kbd>Ctrl+T</kbd> and run <strong>Make YARC the Default Browser</strong>.</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What you get on Linux</h2>
			<ul class="grid">
				<li><h3>The whole browser</h3><p>Sidebar, Spaces with their own profiles, command bar, split view, Peek, Little Window, Canvases and Bends.</p></li>
				<li><h3>Chrome extensions</h3><p>From the Chrome Web Store, per profile. Ads and trackers are blocked without one.</p></li>
				<li><h3>Open source</h3><p>GPL-3.0-or-later. Read it, build it, package it for your distribution.</p></li>
				<li><h3>Nothing collected</h3><p>No telemetry, no account, no YARC servers.</p></li>
				<li><h3>Sync without a company</h3><p>End-to-end encrypted, through a folder you already sync, your own WebDAV server, a cloud drive or your own network.</p></li>
				<li><h3>Tested on Linux</h3><p>The end-to-end tests drive the real app on Linux and Windows before a release goes out.</p></li>
			</ul>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Updates</h2>
			<table>
				<tbody>
					<tr><td>apt repository</td><td><code>sudo apt update && sudo apt upgrade</code>, with the rest of your system.</td></tr>
					<tr><td>Arch package</td><td><code>yarc-update</code></td></tr>
					<tr><td>AppImage</td><td>An <strong>Update Available</strong> pill in the sidebar links the new file. The AppImage doesn't replace itself.</td></tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Bringing Arc along from a Mac or a Windows PC</h2>
			<p>
				Arc kept your sidebar in a folder on the computer it ran on. Copy that folder to your Linux machine
				(on a Mac it is <code>~/Library/Application Support/Arc</code>), press <kbd>Ctrl+T</kbd>, run
				<strong>Import from Arc</strong> and pick <strong>Use a Different Copy…</strong>. Your spaces, profiles,
				favorites, pinned tabs, folders, Today tabs, archive and history appear in the sidebar.
			</p>
			<p><a href="/migrate-from-arc">The migration, step by step</a></p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What to know first</h2>
			<table>
				<tbody>
					<tr><td>x86-64 only</td><td>There is no Arm build for Linux yet.</td></tr>
					<tr><td>No Netflix, Disney+ or Spotify web</td><td>YARC has no Widevine.</td></tr>
					<tr><td>Not on the AUR, Flathub or Snap</td><td>The Arch package is a PKGBUILD from the release page.</td></tr>
					<tr><td>No phone app</td><td>YARC is desktop only.</td></tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Questions</h2>
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>
</Page>
