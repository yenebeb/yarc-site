<script>
	import Page from '$lib/Page.svelte';
	import { repo } from '$lib/site.js';

	let { data } = $props();

	const day = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
</script>

<Page
	title="What's new in YARC Browser: release notes"
	description="Release notes for YARC, the open-source Arc alternative: what changed in each of the latest versions, newest first, with dates."
	path="/whats-new"
	name="What's new"
	chip="Release notes"
	heading="What's new in YARC."
	lede="What changed in each version, newest first. YARC updates itself on macOS and Windows; on Linux a pill in the sidebar tells you a new version is out."
	related={['/download', '/features', '/faq']}
>
	<section class="band">
		<div class="wrap">
			{#if data.releases.length}
				<dl>
					{#each data.releases as release}
						<dt id="v{release.version}"><a href={release.url}>YARC {release.version}</a> <span class="muted">· <time datetime={release.date}>{day(release.date)}</time></span></dt>
						<dd>
							{#if release.notes.length}
								<ul>{#each release.notes as note}<li>{note}</li>{/each}</ul>
							{:else}
								Maintenance: dependency and security updates.
							{/if}
						</dd>
					{/each}
				</dl>
				<p>Older versions are on <a href="{repo}/releases">GitHub</a>.</p>
			{:else}
				<p>The release notes could not be loaded when this page was built. Every version and its notes are on <a href="{repo}/releases">GitHub</a>.</p>
			{/if}
		</div>
	</section>
</Page>
