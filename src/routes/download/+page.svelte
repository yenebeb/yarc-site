<script>
	import { onMount } from 'svelte';
	import Page from '$lib/Page.svelte';
	import { latest } from '$lib/site.js';

	const files = [
		['macOS 13+, Apple silicon', '-arm64.dmg', 'M1 or newer'],
		['macOS 13+, Intel', '-x64.dmg', ''],
		['Windows 10 and 11', '-x64.exe', ''],
		['Windows on Arm', '-arm64.exe', ''],
		['Linux, AppImage', '-x86_64.AppImage', 'Experimental'],
		['Debian and Ubuntu', '-amd64.deb', 'Experimental']
	];
	let version = $state('');
	let links = $state({});

	onMount(async () => {
		const release = await (await fetch('https://api.github.com/repos/yenebeb/yarc/releases/latest')).json();
		for (const [, suffix] of files) {
			const asset = release.assets?.find((file) => file.name.endsWith(suffix) && file.browser_download_url.startsWith(`${latest.replace('/latest', '')}/download/`));
			if (asset) links[suffix] = asset.browser_download_url;
		}
		version = release.tag_name ?? '';
	});
</script>

<Page
	title="Download YARC Browser for macOS, Windows and Linux"
	description="Download the newest YARC, the free and open-source Arc alternative: macOS (Apple silicon and Intel), Windows 10 and 11, Linux AppImage and .deb. How to install and update."
	path="/download"
	name="Download"
	chip="Free · GPL-3.0"
	heading="Download YARC."
	lede="For macOS, Windows and Linux. No account, nothing to sign up for."
>
	<section class="band">
		<div class="wrap">
			<h2>{version ? `The newest version, ${version}` : 'Pick your computer'}</h2>
			<table>
				<tbody>
					{#each files as [platform, suffix, note]}
						<tr>
							<td>{platform}</td>
							<td><a href={links[suffix] ?? latest}>Download <code>{suffix.slice(1)}</code></a></td>
							<td>{note}</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<p>
				Which Mac? Apple menu → About This Mac: <em>Chip</em> means Apple silicon, <em>Processor</em> means Intel.
				<a href={latest}>All files of the newest release</a>.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>The first launch</h2>
			<p>YARC isn't signed by Apple or Microsoft yet, so the first launch needs one extra click.</p>
			<table>
				<tbody>
					<tr><td>macOS</td><td>Drag YARC to Applications and open it once. Then go to System Settings → Privacy &amp; Security and click <strong>Open Anyway</strong>.</td></tr>
					<tr><td>Windows</td><td>When SmartScreen says "Windows protected your PC", click <strong>More info → Run anyway</strong>. No admin rights needed.</td></tr>
					<tr><td>Linux</td><td><code>chmod +x</code> the AppImage and run it. On Ubuntu 24.04+ you may need to allow unprivileged user namespaces for Chromium's sandbox.</td></tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>From a package manager</h2>
			<h3>Debian, Ubuntu (22.04+), Mint</h3>
			<p>Add YARC's apt repository once, and it updates with the rest of your system.</p>
			<pre><code>sudo curl -fLo /etc/apt/sources.list.d/yarc.sources https://github.com/yenebeb/yarc/releases/latest/download/yarc.sources && sudo apt update && sudo apt install yarc</code></pre>
			<h3 style="margin-top: 28px">Arch Linux, Omarchy</h3>
			<p>Needs <code>base-devel</code>. Run <code>yarc-update</code> to get a new version.</p>
			<pre><code>curl -LO https://github.com/yenebeb/yarc/releases/latest/download/PKGBUILD && makepkg -si</code></pre>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Updates</h2>
			<p>
				YARC checks for a new version at startup and every hour; you can turn that off in Settings. On macOS and
				Windows an update downloads in the background and installs when you quit. Updates are signed and checked
				before they install. On Linux a pill in the sidebar tells you a new version is out.
			</p>
			<p>
				Coming from Arc? <a href="/import-from-arc">Bring your sidebar along</a>. More on
				<a href="/arc-for-windows">Windows</a> and <a href="/arc-for-linux">Linux</a>, and
				<a href="/whats-new">what's new in each version</a>.
			</p>
		</div>
	</section>
</Page>
