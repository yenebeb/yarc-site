<script>
	import Head from '$lib/Head.svelte';
	import { repo, pages, breadcrumbs } from '$lib/site.js';

	let { title, description, path, name, chip, heading, lede, ld = [], children } = $props();
</script>

<Head {title} {description} {path} ld={[breadcrumbs(name, path), ...ld]} />

<div class="doc">
	<nav class="band">
		<div class="wrap row">
			<a class="mark" href="/"><img src="/icon.svg" alt="" width="32" height="32" />YARC</a>
			{#each pages as [href, label]}<a {href} aria-current={href === path ? 'page' : undefined}>{label}</a>{/each}
			<a href={repo}>GitHub</a>
		</div>
	</nav>

	<header class="band">
		<div class="wrap">
			<h1>{#if chip}<span class="chip">{chip}</span>{/if}{heading}</h1>
			<p class="lede">{lede}</p>
		</div>
	</header>

	<main>{@render children()}</main>

	<section class="band closing">
		<div class="wrap">
			<h2>Step aboard.</h2>
			<div class="cta">
				<a class="btn main" href="/download">Download YARC</a>
				<a class="btn" href={repo}>Read the source</a>
			</div>
		</div>
	</section>

	<footer class="band">
		<div class="wrap row">
			<span>YARC, say it like a pirate. Made by one person in their spare time. GPL-3.0-or-later. Not affiliated with The Browser Company; "Arc" is their trademark.</span>
			<span class="links">
				{#each pages as [href, label]}<a {href}>{label}</a>{/each}
				<a href="/privacy.html">Privacy</a>
				<a href="/terms.html">Terms</a>
			</span>
		</div>
	</footer>
</div>
