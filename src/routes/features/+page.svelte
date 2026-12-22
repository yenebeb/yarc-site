<script>
	import Page from '$lib/Page.svelte';

	const shown = [
		['Sidebar', 'Favorites, pinned tabs, folders and Today tabs in one column. Pinned tabs remember their page; ⌘W only unloads them. Hide the sidebar with ⌘S.', 'sidebar.webp', 1600, 1012, 'YARC browser with its vertical sidebar of favorites, a pinned tab and Today tabs next to a page'],
		['Spaces', 'Each space has its own colour, and its own profile with separate logins, history and extensions. Swipe on the sidebar, or press Ctrl+1–9 (Alt+1–9 on Windows), to switch.', 'spaces.gif', 1088, 688, 'Switching from the Personal space to the Work space in the YARC sidebar'],
		['Command bar', '⌘T opens a tab, searches, switches to an open tab or runs a command.', 'command-bar.gif', 1088, 688, 'Typing in the YARC command bar to switch to an open tab'],
		['Split view', 'Drag a tab onto the page. Up to four tabs, side by side or stacked.', 'split-view.gif', 1088, 688, 'Dragging a tab onto the page to open two tabs in split view'],
		['Peek', 'Links from pinned tabs and favorites to other sites open in a card over the page. Shift-click any link to peek it too. Esc closes it, ⌘O keeps it as a tab.', 'peek.gif', 1088, 688, 'A link from a favorite opening in a Peek card over the page'],
		['Canvases', "⌘⇧2 captures part of a page onto a board in your sidebar; ▶ shows a capture live. An alternative to Arc's Easels that works on Windows and Linux too.", 'canvases.gif', 1088, 688, 'Capturing part of a page onto a canvas, then pressing play to see it live'],
		['Bends', "Change a site for good: zap parts of it, restyle it, or give it a small script. Arc's Boosts import as Bends.", 'bends-board.webp', 1600, 1234, "A board in YARC that shows what Bends can do to a page"],
		['Little Window', 'Links from other apps open in a small window. Close it, or keep the page with Open in your space.', 'little-window.webp', 1200, 925, 'A Little Window showing a page with its Open in Personal button'],
		['Floating player', 'Leave a tab while its video plays and it keeps going in a small player in front of all your apps.', 'floating-player.webp', 1600, 1012, 'A video keeps playing in a floating player after leaving its tab'],
		['AI apps, on your terms', "Claude Code, Cursor, Codex and other AI apps can read and use the tabs of the spaces you choose, over MCP, on your computer only. They ask before going to new sites after reading, typing passwords or sending most forms. Off until you turn it on.", 'agents-working.webp', 1600, 1000, 'A bar at the top of the YARC window showing an AI app at work, with Pause and Stop']
	];
	const harbour = [
		['Morning', 'harbour-morning'],
		['Noon', 'harbour-noon'],
		['Evening', 'harbour-evening'],
		['Night', 'harbour-night']
	];
	const more = [
		['Live folders', 'Fill themselves with your GitHub pull requests or any RSS feed, fetched with your own login.'],
		['Today tabs', 'Archive themselves after 12 hours, or 24 hours, 7 days, 30 days, never.'],
		['Ad blocking', 'Ads and trackers are blocked out of the box.'],
		['Chrome extensions', 'From the Chrome Web Store, per profile, Manifest V3 ad blockers included.'],
		['Several windows', 'All with the same sidebar. Incognito windows too.'],
		['Sync', 'Spaces, pinned tabs, favorites, settings and history between your computers, end-to-end encrypted, through a place you choose.'],
		['Import', 'From Arc, Zen, Chrome, Edge and Brave, or a bookmarks file from any browser.'],
		['Export Everything', 'One folder with your bookmarks, history, extensions and Bends, if you ever leave.'],
		['Pinch to zoom', 'And find in page, a Ctrl+Tab switcher, the Library, light and dark themes.'],
		['Open in Chrome', 'For the odd site that needs it.'],
		['Your shortcuts', "Arc's shortcuts work, and you can change every one in Settings."],
		['Signed updates', 'Downloaded in the background on macOS and Windows, installed when you quit.']
	];
</script>

<Page
	title="YARC Browser features: sidebar, Spaces, split view, Peek, Canvases and Bends"
	description="Everything in YARC, the open-source Arc alternative: vertical tabs, Spaces with their own profiles, command bar, split view, Peek, Canvases, Bends, Little Window, sync and the Harbour background."
	path="/features"
	name="Features"
	chip="Features"
	heading="Just a browser. Plus the good parts."
	lede="Real Chromium underneath, so sites and Chrome extensions work as in Chrome. On top: the sidebar, Spaces and command bar you know from Arc, and a few things of YARC's own."
	related={['/arc-boosts-alternative', '/open-source-chromium-arc', '/arc-for-windows', '/arc-for-linux', '/whats-new']}
>
	{#each shown as [name, text, file, width, height, alt], index}
		<section class="band">
			<div class="wrap split" class:flip={index % 2 === 1}>
				<div>
					<h2>{name}</h2>
					<p>{text}</p>
				</div>
				<img class="shot" src="/media/{file}" {alt} {width} {height} loading={index ? 'lazy' : 'eager'} decoding="async" />
			</div>
		</section>
	{/each}

	<section class="band" id="harbour">
		<div class="wrap">
			<h2>Harbour</h2>
			<p>
				A background for a space whose sky follows your day, from first light to the lighthouse at night.
				Captain keeps watch from the pier, or takes the boat out. There is a Sea too.
			</p>
			<div class="days">
				{#each harbour as [time, file]}
					<figure>
						<img class="shot" src="/media/{file}.webp" alt="YARC's start page on the Harbour background, {time.toLowerCase()}" width="1280" height="800" loading="lazy" decoding="async" />
						<figcaption>{time}</figcaption>
					</figure>
				{/each}
			</div>
		</div>
	</section>

	<section class="band">
		<div class="wrap">
			<h2>And also</h2>
			<ul class="grid">
				{#each more as [name, text]}<li><h3>{name}</h3><p>{text}</p></li>{/each}
			</ul>
		</div>
	</section>
</Page>
