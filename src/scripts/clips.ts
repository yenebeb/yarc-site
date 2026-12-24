const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
const icons = {
	Play: 'M6 4.6c0-1.6 1.7-2.3 3-1.5l12 7.5c1 .66 1 2.14 0 2.8L9 21c-1.3.8-3 .1-3-1.5Z',
	Pause: 'M6 5h4v14H6zM14 5h4v14h-4z'
};
const enoughOnScreen = 0.25;

for (const clip of document.querySelectorAll<HTMLElement>('.clip')) {
	const video = clip.querySelector('video')!;
	const button = clip.querySelector('button')!;
	let asked: 'Play' | 'Pause' | undefined;

	const nextAction = () => (video.paused ? 'Play' : 'Pause');
	const nameButton = () => {
		button.ariaLabel = `${nextAction()} the ${clip.dataset.title} clip`;
		button.querySelector('path')!.setAttribute('d', icons[nextAction()]);
	};
	// A phone that saves power refuses to play; the button then still says Play.
	const play = () => video.play().catch(nameButton);

	video.onplay = video.onpause = nameButton;
	// Browsers place a video up to a pixel away from the poster below it; fading in hides that step.
	video.onplaying = () => video.classList.add('begun');
	button.hidden = false;
	button.onclick = () => {
		asked = nextAction();
		if (asked === 'Play') play();
		else video.pause();
	};
	nameButton();

	new IntersectionObserver(
		(changes) => {
			const onScreen = changes.at(-1)!.intersectionRatio >= enoughOnScreen;
			if (onScreen && (asked ?? (prefersStill.matches ? 'Pause' : 'Play')) === 'Play') play();
			else video.pause();
		},
		{ threshold: enoughOnScreen }
	).observe(clip);
}
