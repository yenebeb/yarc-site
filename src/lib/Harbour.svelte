<script>
	// Where YARC's own Harbour puts things late on an afternoon (its harbour-clock.ts), on a 1586 by 992 scene.
	const WIDTH = 1586;
	const HEIGHT = 992;
	const HORIZON = 644;
	const sun = { left: 1327, top: 257, width: 626 };
	const boats = [
		{ hull: 1, left: 534, waterline: 872, scale: 0.92, wake: 0.5, from: { left: 887, waterline: 659, scale: 0.155 } },
		{ hull: 2, left: 710, waterline: 764, scale: 0.611, wake: 0.6, from: { left: 1023, waterline: 651, scale: 0.094 } },
		{ hull: 3, left: 944, waterline: 789, scale: 0.589, wake: 0.87, from: { left: 1154, waterline: 650, scale: 0.077 } }
	];
	const across = (units) => (units * 100) / WIDTH;
	const down = (units) => (units * 100) / HEIGHT;
	const size = (units) => `min(${across(units)}%, ${down(units)}cqh)`;
</script>

<div class="harbour" aria-hidden="true">
	<img class="layer" alt="" src="/harbour/sky-sunset.svg" />
	<img class="sun" alt="" src="/harbour/sun.svg" style="left:{across(sun.left)}%; top:{down(sun.top)}%; width:{size(sun.width)}" />
	<img class="gulls" alt="" src="/harbour/gulls.svg" style="left:{across(100)}%; top:{down(260)}%; width:{size(260)}" />
	<img class="layer" alt="" src="/harbour/bay-sunset.svg" />
	<img class="ripples" alt="" src="/harbour/ripples.svg" />
	<img class="path" alt="" src="/harbour/path-sunset.svg" style="left:{across(sun.left)}%; top:{down(HORIZON)}%; width:{across(832)}%; height:{down(HEIGHT - HORIZON)}%" />
	<img class="layer" alt="" src="/harbour/shore-sunset.svg" />
	{#each boats as boat, index}
		<div
			class="boat"
			style="left:{across(boat.left)}%; top:{down(boat.waterline)}%; width:{size(256 * boat.scale)}; --from-x:{across(boat.from.left - boat.left)}cqw; --from-y:{down(boat.from.waterline - boat.waterline)}cqh; --from-scale:{boat.from.scale / boat.scale}"
		>
			<div class="hull" style="animation-delay:{-index * 1.4}s">
				<img class="wake" alt="" src="/harbour/wake-in-breeze.svg" style="scale:{boat.wake}" />
				<img class="layer" alt="" src="/harbour/sailing-{boat.hull}.svg" />
			</div>
		</div>
	{/each}
	<div class="pier">
		<img class="layer" alt="" src="/harbour/pier-sunset.svg" />
		<img class="captain" alt="" src="/harbour/watch-breeze.svg" />
	</div>
</div>

<style>
	.harbour,
	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.harbour {
		container-type: size;
		overflow: hidden;
		pointer-events: none;
	}

	img,
	.boat,
	.pier {
		position: absolute;
		display: block;
	}

	.sun,
	.boat {
		translate: -50% -50%;
	}

	.ripples {
		bottom: 0;
		width: 100%;
		height: 35.081%;
	}

	.path {
		translate: -50%;
		opacity: 0.8;
		animation: glint 3s steps(18) infinite alternate;
	}

	.gulls {
		animation: flight 36s steps(216) infinite;
	}

	.pier {
		bottom: 0;
		left: 0;
		width: min(25.221cqw, 40.323cqh);
		aspect-ratio: 400 / 322;
	}

	.captain {
		left: 53.434%;
		top: 17.4%;
		width: 45.5%;
	}

	.boat {
		aspect-ratio: 256 / 88;
		animation: sail-in 28s cubic-bezier(0.3, 0, 0.2, 1) backwards;
	}

	.hull {
		position: relative;
		width: 100%;
		height: 100%;
		scale: -1 1;
		animation: swell 4s steps(24) infinite alternate;
	}

	.wake {
		width: 212.5%;
		top: -50%;
		left: -56.25%;
		transform-origin: 36.765% 50%;
		opacity: 0;
		animation: settle 28s ease-in backwards;
	}

	@keyframes sail-in {
		from {
			transform: translate(var(--from-x), var(--from-y)) scale(var(--from-scale));
		}
	}

	@keyframes settle {
		from,
		80% {
			opacity: 1;
		}
	}

	@keyframes swell {
		from {
			transform: translateY(-1.5%) rotate(-0.6deg);
		}
		to {
			transform: translateY(1.5%) rotate(0.6deg);
		}
	}

	@keyframes glint {
		from {
			transform: scaleX(0.98);
		}
		to {
			transform: scaleX(1.025);
		}
	}

	@keyframes flight {
		0% {
			translate: 60% 10%;
			opacity: 0;
		}
		15%,
		85% {
			opacity: 0.85;
		}
		100% {
			translate: -60% -12%;
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.boat,
		.hull,
		.wake,
		.path,
		.gulls {
			animation: none;
		}
	}
</style>
