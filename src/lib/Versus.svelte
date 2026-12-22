<script>
	import Page from '$lib/Page.svelte';
	import { faqLd } from '$lib/site.js';

	let { other, path, title, description, lede, summary, rows, pickOther, pickYarc, sources, questions, related } = $props();
</script>

<Page {title} {description} {path} name="YARC vs {other}" chip="As of December 2026" parent={['Compare browsers', '/vs']} heading="YARC vs {other}." {lede} ld={[faqLd(questions)]} {related}>
	<section class="band">
		<div class="wrap">
			<h2>In short</h2>
			{#each summary as line}<p>{line}</p>{/each}
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Side by side</h2>
			<table>
				<thead><tr><th></th><th>YARC</th><th>{other}</th></tr></thead>
				<tbody>{#each rows as [what, yarc, theirs]}<tr><td>{what}</td><td data-label="YARC">{yarc}</td><td data-label={other}>{theirs}</td></tr>{/each}</tbody>
			</table>
			<p class="note">
				Checked on 22 December 2026. What this page says about {other} comes from its own website and repository, listed
				under Sources; anything we could not confirm there is left out. Browsers change quickly, so check {other}'s
				site for today's state. <a href="/vs">All comparisons</a>. Found a mistake? <a href="https://github.com/yenebeb/yarc/issues">Tell us</a>.
			</p>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Pick {other} if</h2>
			<ul>{#each pickOther as line}<li>{line}</li>{/each}</ul>
			<h2 style="margin-top: 40px">Pick YARC if</h2>
			<ul>{#each pickYarc as line}<li>{line}</li>{/each}</ul>
			<figure style="margin-top: 32px">
				<img class="shot" src="/media/sidebar.webp" alt="YARC browser with its vertical sidebar of favorites, a pinned tab and Today tabs next to a page" width="1600" height="1012" loading="lazy" decoding="async" />
				<figcaption>YARC, for reference.</figcaption>
			</figure>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Questions</h2>
			<dl>{#each questions as [question, answer]}<dt>{question}</dt><dd>{answer}</dd>{/each}</dl>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>Sources</h2>
			<p>Read on 22 December 2026. YARC's side is from its <a href="https://github.com/yenebeb/yarc">README and docs</a>.</p>
			<ul>{#each sources as [label, href]}<li><a {href} rel="noopener nofollow">{label}</a></li>{/each}</ul>
		</div>
	</section>
</Page>
