const root = document.querySelector<HTMLElement>('#yarc')!;
const find = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
const all = <T extends Element = HTMLElement>(selector: string) =>
	Array.from(root.querySelectorAll<T>(selector));
const nav = find('#navigation'),
	menu = find('.menu'),
	cta = find('.cta'),
	options = find('#options');
function closeMenu() {
	nav.classList.remove('open');
	menu.setAttribute('aria-expanded', 'false');
}
function closePicker() {
	options.hidden = true;
	cta.setAttribute('aria-expanded', 'false');
}
menu.onclick = () => {
	closePicker();
	menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
	if (nav.classList.contains('open')) nav.querySelector('a')!.focus({ preventScroll: true });
};
cta.onclick = () => {
	closeMenu();
	options.hidden = !options.hidden;
	cta.setAttribute('aria-expanded', String(!options.hidden));
};
document.addEventListener('click', (e) => {
	if (!(e.target as Element).closest('.chooser') || (e.target as Element).closest('#options a'))
		closePicker();
	if (!(e.target as Element).closest('.menu')) closeMenu();
});
document.addEventListener('focusin', (e) => {
	if (!(e.target as Element).closest('.chooser')) closePicker();
	if (!(e.target as Element).closest('.menu,nav')) closeMenu();
});
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape') {
		if (!options.hidden) {
			closePicker();
			cta.focus();
		}
		if (nav.classList.contains('open')) {
			closeMenu();
			menu.focus();
		}
		stop();
	}
});
const images = all<HTMLImageElement>('.screen img'),
	buttons = all('.scenes [aria-pressed]'),
	captions = all('.captions p');
const tour = find('.tour'),
	control = find('#control');
const hours = find('.hours'),
	clocks = all('[data-at]'),
	backdrops = all('[data-backdrop]');
const start = images[4],
	intro = captions[4],
	mark = find<HTMLImageElement>('#appmark');
const periods = {
	dawn: {
		icon: '/tour/0730.png',
		travel: '/tour/traveldawn.webp',
		harbour: '/tour/harbourdawn.webp',
		sea: '/tour/seadawn.webp',
		time: 'morning',
		scene: 'Captain watches the first boats set out for the day.'
	},
	day: {
		icon: '/tour/1300.png',
		travel: '/tour/travelday.webp',
		harbour: '/tour/harbourday.webp',
		sea: '/tour/seaday.webp',
		time: 'noon',
		scene: 'The boats are out at sea. Captain takes a break on the pier.'
	},
	sunset: {
		icon: mark.src,
		travel: images[0].src,
		harbour: start.src,
		sea: '/tour/seasunset.webp',
		time: 'sunset',
		scene: 'Captain watches the boats return as the sun sets.'
	},
	night: {
		icon: '/tour/2230.png',
		travel: '/tour/travelnight.webp',
		harbour: '/tour/harbournight.webp',
		sea: '/tour/seanight.webp',
		time: 'night',
		scene: 'The lighthouse and the lantern glow under a crescent moon.'
	}
};
let landscape: 'sea' | 'harbour' = 'harbour';
function setTime(when: string) {
	if (!(when in periods)) return;
	const frame = periods[when as keyof typeof periods];
	root.dataset.light = when;
	root.classList.toggle('night', when === 'night');
	mark.src = frame.icon;
	images[0].src = overview.src = frame.travel;
	start.src = frame[landscape];
	const port = landscape === 'harbour';
	start.alt = port
		? 'YARC with the Harbour background at ' + frame.time + '. ' + frame.scene
		: 'The Sea at ' + frame.time + ' in the Travel Space, with the cards hidden.';
	intro.textContent = port
		? 'Harbour · ' + frame.scene
		: when === 'night'
			? 'The Sea · The moon and stars appear as your Space turns dark.'
			: 'The Sea · Let the light follow sunrise and sunset in your time zone.';
	clocks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.at === when)));
	backdrops.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.backdrop === landscape)));
}
clocks.forEach(
	(b) =>
		(b.onclick = () => {
			stop();
			setTime(b.dataset.at!);
		})
);
backdrops.forEach(
	(b) =>
		(b.onclick = () => {
			stop();
			landscape = b.dataset.backdrop === 'sea' ? 'sea' : 'harbour';
			setTime(root.dataset.light!);
		})
);
let timer: number | undefined;
function show(i: number) {
	hours.hidden = i !== 4;

	buttons.forEach((btn, k) => {
		btn.setAttribute('aria-pressed', String(k === i));
		images[k].hidden = captions[k].hidden = k !== i;
	});
}
function stop() {
	clearInterval(timer);
	timer = undefined;
	control.hidden = true;
	tour.querySelector('span')!.textContent = 'Take a tour';
	tour.querySelector('use')!.setAttribute('href', '#play');
}
function go(i: number) {
	stop();
	show(i);
}
function initDemo() {
	const sample = find<HTMLImageElement>('.sample img'),
		stages = [images[0].src, '/tour/lectura.webp', '/tour/asistente.webp', '/tour/pausa.webp'];
	const levels = all('.level button'),
		replies = all('.reply p');
	const hold = find('.hold');
	const descriptions = [
		'The Travel Space before an app has access.',
		'YARC shows the Travel AI demo app reading the guide and forecast, with Pause, Tell and Stop above the page.',
		'The Travel AI demo app placed the Dolomites guide and Ortisei forecast side by side.',
		'The Travel AI demo app is paused with both tabs still visible.'
	];
	function selectLevel(index: number) {
		const paused = index === 3;
		levels.forEach((btn, i) => {
			const active = i === Math.min(2, index);
			btn.setAttribute('aria-pressed', String(active));
			replies[i].hidden = !active;
		});
		hold.hidden = index < 2;
		hold.setAttribute('aria-pressed', String(paused));
		hold.querySelector('span')!.textContent = paused ? 'Resume' : 'Pause';
		hold.querySelector('use')!.setAttribute('href', paused ? '#play' : '#pause');
		replies[2].textContent = paused
			? 'Paused. Your guide and forecast stay in view. The app’s next step will wait.'
			: 'Saturday is sunny at 20°C. The app puts the forecast and guide side by side in YARC.';
		sample.src = stages[index];
		sample.alt = descriptions[index];
	}
	selectLevel(0);
	levels.forEach((btn, i) => (btn.onclick = () => selectLevel(i)));
	hold.onclick = () => selectLevel(hold.getAttribute('aria-pressed') === 'true' ? 2 : 3);
}
initDemo();
const stories = all<HTMLDetailsElement>('.stories details'),
	shots = all<HTMLImageElement>('.photos img');
const preview = find('.photos'),
	overview = images[0].cloneNode() as HTMLImageElement;
overview.setAttribute('aria-hidden', 'true');
overview.loading = 'lazy';
preview.append(overview);
// Keep other answers in place. The last one opened owns the preview.
const opened = new Set(stories.filter((item) => item.open));
stories.forEach((item) =>
	item.addEventListener('toggle', () => {
		stop();
		if (item.open) opened.add(item);
		else opened.delete(item);
		const current = [...opened].at(-1);
		stories.forEach((story, i) => {
			story.toggleAttribute('data-preview', story === current);
			shots[i].setAttribute('aria-hidden', String(story !== current));
		});
		overview.setAttribute('aria-hidden', String(!!current));
		const label = current ? current.querySelector('summary')!.textContent.trim() : 'Travel Space';
		preview.setAttribute('aria-label', 'Enlarge the ' + label + ' screenshot');
	})
);
const viewer = find<HTMLDialogElement>('#viewer');
all('.enlarge').forEach(
	(button) =>
		(button.onclick = () => {
			stop();
			const img = button.querySelector<HTMLImageElement>('img:not([hidden]):not([aria-hidden=true])')!,
				big = viewer.querySelector('img')!;
			big.src = img.src;
			big.alt = img.alt;
			viewer.style.setProperty('--viewer-limit', Math.round(window.innerHeight * 0.88) + 'px');
			viewer.showModal();
		})
);
viewer.onclick = () => viewer.close();
function initCatalog() {
	const catalog = find<HTMLDetailsElement>('#catalog'),
		browse = find('.browse'),
		input = find<HTMLInputElement>('#query');
	const groups = all('.index section'),
		count = find('.matches'),
		jump = find('.jump');
	function filter() {
		const terms = input.value.toLowerCase().trim().split(/\s+/);
		const aiSearch = terms.some((term) => ['ai', 'mcp', 'codex', 'claude', 'cursor', 'ia'].includes(term));
		jump.hidden = !aiSearch;
		jump.textContent = aiSearch ? find('#ai summary').textContent.trim() + ' ↓' : '';
		let total = 0;
		for (const group of groups) {
			let matches = 0;
			const topic = group.querySelector('h3')!.textContent.toLowerCase();
			for (const item of group.querySelectorAll<HTMLElement>('dl>div')) {
				const copy =
					topic +
					' ' +
					item.querySelector('dt')!.textContent.toLowerCase() +
					' ' +
					item.querySelector('dd')!.textContent.toLowerCase();
				item.hidden = aiSearch || !terms.every((term) => copy.includes(term));
				if (!item.hidden) matches++;
			}
			group.hidden = !matches;
			total += matches;
		}
		count.textContent = aiSearch
			? ''
			: total
				? total + (total === 1 ? ' feature' : ' features')
				: 'No matches. Try “tabs”, “sync” or “video”.';
	}
	jump.onclick = () => {
		const ai = find<HTMLDetailsElement>('#ai');
		ai.open = true;
		catalog.open = false;
		input.value = '';
		ai.querySelector('summary')!.focus({ preventScroll: true });
		ai.scrollIntoView({ block: 'start' });
	};
	input.oninput = filter;
	catalog.addEventListener('toggle', () => {
		browse.setAttribute('aria-expanded', String(catalog.open));
		find('.browse span').textContent = catalog.open ? 'Close feature guide' : 'Explore features';
		if (catalog.open) filter();
	});
	function closeIndex() {
		catalog.open = false;
		input.value = '';
		browse.focus({ preventScroll: true });
		find('#more').scrollIntoView({ block: 'start' });
	}
	browse.onclick = (e) => {
		e.preventDefault();
		if (catalog.open) return closeIndex();
		stop();
		catalog.open = true;
		filter();
		input.focus({ preventScroll: true });
		catalog.scrollIntoView({ block: 'start' });
	};
	find('.collapse').onclick = closeIndex;
	input.onkeydown = (e) => {
		if (e.key === 'Escape' && !input.value) closeIndex();
	};
}
initCatalog();
buttons.forEach((b, i) => {
	b.onclick = () => go(i);
	b.onkeydown = (e) => {
		if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
		const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
		go(next);
		buttons[next].focus();
	};
});
control.onclick = () => {
	stop();
	find('.scenes [aria-pressed=true]').focus({ preventScroll: true });
};
tour.onclick = () => {
	if (timer) {
		stop();
		return;
	}
	closePicker();
	show(0);
	let index = 0;
	control.hidden = false;
	tour.querySelector('span')!.textContent = 'Pause tour';
	tour.querySelector('use')!.setAttribute('href', '#pause');
	find('.theater').scrollIntoView({ block: 'center' });
	timer = window.setInterval(() => {
		if (++index >= buttons.length) {
			stop();
			return;
		}
		show(index);
	}, 3300);
};
document.addEventListener('visibilitychange', () => {
	if (document.hidden) stop();
});

let iconClicks = 0;
find('header .brand').addEventListener('click', () => {
	if (++iconClicks === 5) find('#secret').hidden = false;
});
