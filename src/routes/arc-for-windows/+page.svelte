<script>
	import Page from '$lib/Page.svelte';
	import { faqLd, latest } from '$lib/site.js';

	const shortcuts = [
		['New tab (command bar)', 'Ctrl+T'],
		['Edit the address', 'Ctrl+L or Alt+D'],
		['Show or hide the sidebar', 'Ctrl+S'],
		['Copy the page address', 'Ctrl+Shift+C'],
		['Pin or unpin a tab', 'Ctrl+D'],
		['Close a tab (a pinned tab only unloads)', 'Ctrl+W'],
		['Reopen a closed tab', 'Ctrl+Shift+T'],
		['Clear Today tabs', 'Ctrl+Shift+K'],
		['Next or previous space', 'Ctrl+Alt+→ or Ctrl+Alt+←'],
		['Switch to space 1–9', 'Alt+1–9'],
		['Go to sidebar item 1–9', 'Ctrl+1–9'],
		['Add a split view', 'Ctrl+Shift+='],
		['New Little Window', 'Ctrl+Alt+N'],
		['Capture part of a page to a canvas', 'Ctrl+Shift+2'],
		['Recent-tab switcher', 'Ctrl+Tab'],
		['Settings', 'Ctrl+,']
	];
	const questions = [
		['Is there an Arc browser for Windows?', 'Arc had a Windows version, and it stopped working with the rest of Arc on 22 December 2026. YARC is a free, open-source browser for Windows 10 and 11 that works the way Arc did: a sidebar with pinned tabs and folders, Spaces, a command bar, split view and Peek.'],
		['Can YARC import my data from Arc for Windows?', "Yes. Press Ctrl+T and run Import from Arc. YARC reads the files Arc for Windows left on your computer: spaces, profiles, favorites, pinned tabs, folders, Today tabs, the archive and history. Arc for Windows never had Boosts, so there are none to bring from it."],
		['Why does Windows show a SmartScreen warning?', "YARC's installer isn't signed with a Microsoft certificate yet, so SmartScreen says \"Windows protected your PC\". Click More info, then Run anyway. The warning doesn't appear when you install with winget."],
		['Does YARC run on Windows on Arm?', 'Yes. There is an x64 installer and an Arm installer, both for Windows 10 and 11.'],
		['Does YARC update itself on Windows?', 'Yes. It checks at startup and every hour, downloads a new version in the background and installs it when you quit. Each update is signed and checked before it installs.'],
		['Can I watch Netflix in YARC on Windows?', "No. YARC has no Widevine, so Netflix, Disney+ and the Spotify web player don't play. Open in Chrome (Ctrl+Alt+O) sends such a page to Chrome."]
	];
</script>

<Page
	title="Arc browser for Windows 10 and 11: YARC Browser"
	description="Arc for Windows shut down on 22 December 2026. YARC is a free, open-source browser with Arc's sidebar, Spaces and command bar for Windows 10 and 11."
	path="/arc-for-windows"
	name="Arc for Windows"
	chip="Windows 10 and 11 · x64 and Arm"
	heading="An Arc browser for Windows."
	lede="Arc for Windows stopped working on 22 December 2026. YARC is a free, open-source, Chromium-based browser that keeps Arc's sidebar, Spaces, command bar and split view, and it runs on Windows 10 and 11, on x64 and on Arm."
	ld={[faqLd(questions)]}
	related={['/migrate-from-arc', '/arc-for-linux', '/arc-alternative', '/features']}
>
	<section class="band">
		<div class="wrap">
			<figure>
				<img class="shot" src="/media/spaces.gif" alt="Switching from the Personal space to the Work space in the YARC sidebar" width="1088" height="688" />
				<figcaption>Spaces in YARC. Recorded on a Mac; the Windows version has the same sidebar.</figcaption>
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What you get on Windows</h2>
			<ul class="grid">
				<li><h3>The whole browser</h3><p>Sidebar, Spaces with their own profiles, command bar, split view, Peek, Little Window, Canvases and Bends. Nothing is left out of the Windows version.</p></li>
				<li><h3>Chrome extensions</h3><p>From the Chrome Web Store, per profile. Manifest V3 ad blockers work, and ads and trackers are blocked without one.</p></li>
				<li><h3>x64 and Arm</h3><p>One installer for each, for Windows 10 and Windows 11.</p></li>
				<li><h3>Updates itself</h3><p>A new version downloads in the background and installs when you quit. Updates are signed and checked first.</p></li>
				<li><h3>No admin rights</h3><p>The installer doesn't ask for them.</p></li>
				<li><h3>Nothing collected</h3><p>No telemetry, no account, no YARC servers. Your data is in <code>%APPDATA%\YARC</code>.</p></li>
			</ul>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Install</h2>
			<h3>With the installer</h3>
			<ol>
				<li>Download <a href={latest}>the newest release</a>: <code>YARC-Setup-&lt;version&gt;-x64.exe</code>, or <code>-arm64.exe</code> for Windows on Arm. The <a href="/download">download page</a> links the right file.</li>
				<li>Run it. YARC isn't signed by Microsoft yet, so SmartScreen says "Windows protected your PC". Click <strong>More info</strong>, then <strong>Run anyway</strong>.</li>
				<li>Open YARC. To make it your default browser, press <kbd>Ctrl+T</kbd> and run <strong>Make YARC the Default Browser</strong>.</li>
			</ol>
			<h3 style="margin-top: 28px">With winget</h3>
			<p>YARC is in the Windows Package Manager's community repository.</p>
			<pre><code>winget install YenebebSchwarze.YARC</code></pre>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Coming from Arc for Windows</h2>
			<p>
				Press <kbd>Ctrl+T</kbd> and run <strong>Import from Arc</strong>. Arc no longer opens, but its files are
				still on your computer, and YARC reads them: your spaces, profiles, favorites, pinned tabs, folders,
				Today tabs, archive and history. Passwords don't come over, and extensions are reinstalled from the
				Chrome Web Store.
			</p>
			<p>
				Did you use Arc on a Mac? Boosts only existed there. Bring them into YARC on that Mac as Bends, then
				move them to Windows with sync or as files.
			</p>
			<p><a href="/migrate-from-arc">The migration, step by step</a> · <a href="/import-from-arc">What moves over and what doesn't</a></p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Shortcuts, with Ctrl</h2>
			<p>Arc's shortcuts work, with <kbd>Ctrl</kbd> where the Mac has <kbd>⌘</kbd>. You can change each one in Settings → Keyboard Shortcuts.</p>
			<table>
				<tbody>{#each shortcuts as [action, keys]}<tr><td>{action}</td><td><kbd>{keys}</kbd></td></tr>{/each}</tbody>
			</table>
			<p>The full list is in the <a href="https://github.com/yenebeb/yarc#keyboard-shortcuts">README</a>.</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>What to know first</h2>
			<table>
				<tbody>
					<tr><td>Not signed by Microsoft</td><td>That is the SmartScreen warning. Code signing is planned.</td></tr>
					<tr><td>No Netflix, Disney+ or Spotify web</td><td>YARC has no Widevine. Open in Chrome sends such a page to Chrome.</td></tr>
					<tr><td>1Password</td><td>The extension fills logins when you sign in to the extension itself. Its Windows desktop app doesn't accept YARC yet.</td></tr>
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
