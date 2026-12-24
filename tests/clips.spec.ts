import { test, expect, type Page } from '@playwright/test';

const clip = (page: Page, name: string) => page.locator('.clip', { has: page.getByAltText(name) });
const isPaused = (page: Page, name: string) =>
	clip(page, name)
		.locator('video')
		.evaluate((video: HTMLVideoElement) => video.paused);
const requestedClips = (page: Page) => {
	const names: string[] = [];
	page.on('request', (request) => {
		const file = new URL(request.url()).pathname.split('/').pop()!;
		if (/\.(webm|mp4)$/.test(file)) names.push(file.replace(/(-small)?\..+/, ''));
	});
	return names;
};
const spaces = 'Going from the Personal space';
const tour = 'A tour of YARC';

test('a clip is loaded and plays only while it is on the screen', async ({ page }) => {
	const requested = requestedClips(page);
	await page.goto('/features');
	const before = await clip(page, spaces).boundingBox();
	await clip(page, spaces).scrollIntoViewIfNeeded();
	await expect.poll(() => isPaused(page, spaces)).toBe(false);
	await expect(clip(page, spaces).locator('> video')).toHaveCSS('opacity', '1');
	expect(requested).toContain('spaces');
	expect(requested).not.toContain('site-demo');
	const after = await clip(page, spaces).boundingBox();
	expect([after!.width, after!.height]).toEqual([before!.width, before!.height]);
	await clip(page, tour).scrollIntoViewIfNeeded();
	await expect.poll(() => isPaused(page, tour)).toBe(false);
	await expect.poll(() => isPaused(page, spaces)).toBe(true);
});
test('the keyboard pauses a clip, and it stays paused after scrolling away and back', async ({ page }) => {
	await page.goto('/features');
	await clip(page, spaces).scrollIntoViewIfNeeded();
	await page.getByRole('button', { name: 'Pause the spaces clip' }).press('Enter');
	expect(await isPaused(page, spaces)).toBe(true);
	await clip(page, tour).scrollIntoViewIfNeeded();
	await expect.poll(() => isPaused(page, tour)).toBe(false);
	await page.getByRole('button', { name: 'Play the spaces clip' }).scrollIntoViewIfNeeded();
	await expect.poll(() => isPaused(page, tour)).toBe(true);
	expect(await isPaused(page, spaces)).toBe(true);
	await page.getByRole('button', { name: 'Play the spaces clip' }).press('Space');
	await expect.poll(() => isPaused(page, spaces)).toBe(false);
});
test.describe('with reduced motion', () => {
	test.use({ contextOptions: { reducedMotion: 'reduce' } });
	test('a clip stays its poster until asked to play', async ({ page }) => {
		const requested = requestedClips(page);
		await page.goto('/features');
		await clip(page, spaces).scrollIntoViewIfNeeded();
		await expect(page.getByAltText(spaces)).toBeVisible();
		await page.getByAltText(spaces).evaluate((poster: HTMLImageElement) => poster.decode());
		await expect(clip(page, spaces).locator('> video')).toHaveCSS('opacity', '0');
		expect(await isPaused(page, spaces)).toBe(true);
		expect(requested).toEqual([]);
		await page.getByRole('button', { name: 'Play the spaces clip' }).click();
		await expect(page.getByRole('button', { name: 'Pause the spaces clip' })).toBeVisible();
		await expect.poll(() => isPaused(page, spaces)).toBe(false);
	});
});
test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });
	test("a clip shows its poster and the browser's own controls", async ({ page }) => {
		const requested = requestedClips(page);
		await page.goto('/arc-for-windows');
		const player = clip(page, spaces).locator('video[controls]');
		await expect(player).toBeVisible();
		await expect(player).toHaveAttribute('poster', '/media/spaces-poster.webp');
		await expect(clip(page, spaces).locator('button')).toBeHidden();
		expect(requested).toEqual([]);
	});
});
