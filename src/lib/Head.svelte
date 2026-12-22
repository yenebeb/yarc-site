<script>
	import { site, ldTag } from '$lib/site.js';

	let { title, description, path, image = '/og.png', imageAlt = 'YARC Browser on its Harbour background at sunset', ld = [] } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={site + path} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="YARC Browser" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={site + path} />
	<meta property="og:image" content={site + image} />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	{#each ld as data}{@html ldTag(data)}{/each}
</svelte:head>
