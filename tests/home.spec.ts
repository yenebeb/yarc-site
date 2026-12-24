import { test, expect } from '@playwright/test';

const api = 'https://api.github.com/repos/yenebeb/yarc/releases/latest';
const latest = 'https://github.com/yenebeb/yarc/releases/latest';

test.beforeEach(async ({ page }) => {
	await page.route(api, (route) => route.fulfill({ status: 429 }));
});
test('all four lights, the start page, keyboard navigation and enlarged view', async ({ page }) => {
	await page.goto('/');
	for (const period of ['dawn', 'day', 'night', 'sunset']) {
		await page.locator('header [data-at=' + period + ']').click();
		await expect(page.locator('#yarc')).toHaveAttribute('data-light', period);
		await expect(page.locator('.hours [data-at=' + period + ']')).toHaveAttribute('aria-pressed', 'true');
		await expect(page.locator('.screen img').first()).toHaveAttribute(
			'src',
			new RegExp('travel' + period + '.webp$')
		);
	}
	await page.locator('.tour').click();
	await expect(page.locator('#control')).toBeVisible();
	await page.locator('#control').click();
	await page.keyboard.press('ArrowLeft');
	await page.locator('[data-backdrop=sea]').click();
	await page.locator('.hours [data-at=night]').click();
	await expect(page.locator('.screen img:visible')).toHaveAttribute('src', '/tour/seanight.webp');
	await page.locator('.screen').click();
	await expect(page.locator('dialog img')).toHaveAttribute('src', /seanight.webp$/);
	await page.keyboard.press('Escape');
	await expect(page.locator('dialog')).not.toBeVisible();
});
test('answers grow under the clicked title, and closing restores the previous preview', async ({ page }) => {
	await page.goto('/');
	await page.evaluate(() => document.fonts.ready);
	for (const [row, next] of [
		['#style', '#live'],
		['#faq details:nth-child(2)', '#faq details:nth-child(3)']
	]) {
		const summary = page.locator(row + ' summary');
		const following = page.locator(next + ' summary');
		await summary.evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
		const pos = async () => (await summary.boundingBox())!.y;
		const anchor = await pos();
		const below = (await following.boundingBox())!.y;
		await summary.click();
		await expect.poll(async () => (await following.boundingBox())!.y).toBeGreaterThan(below + 15);
		await expect(page.locator('#boards')).toHaveAttribute('open', '');
		if (row === '#style')
			await expect(page.locator('.photos img[aria-hidden=false]')).toHaveAttribute('src', '/tour/bends.webp');
		await summary.evaluate(async (el) =>
			Promise.all(el.parentElement!.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})))
		);
		expect(Math.abs((await pos()) - anchor)).toBeLessThan(1);
		await summary.click();
		await expect.poll(async () => (await following.boundingBox())!.y).toBeCloseTo(below, 0);
		expect(Math.abs((await pos()) - anchor)).toBeLessThan(1);
		await expect(page.locator('.photos img[aria-hidden=false]')).toHaveAttribute('src', '/tour/canvas.webp');
	}
});
test('search and the optional, local AI demo', async ({ page }) => {
	await page.goto('/');
	await page.locator('.browse').click();
	await expect(page.locator('.matches')).toHaveText('34 features');
	await page.locator('#query').fill('traffic control');
	await expect(page.locator('.matches')).toHaveText('1 feature');
	await page.locator('#query').fill('mcp');
	await page.locator('.jump').click();
	await expect(page.locator('.questions details').last()).toHaveAttribute('id', 'ai');
	await page.locator('.level button').nth(1).click();
	await expect(page.locator('.sample img')).toHaveAttribute('src', '/tour/lectura.webp');
	await page.locator('.level button').last().click();
	await page.locator('.hold').click();
	await expect(page.locator('.sample img')).toHaveAttribute('src', '/tour/pausa.webp');
});
test('all six links stay usable when GitHub is unavailable', async ({ page }) => {
	for (const path of ['/', '/download']) {
		await page.goto(path);
		if (path === '/') await page.locator('.cta').click();
		const links = page.locator('[data-asset]');
		await expect(links).toHaveCount(6);
		for (const link of await links.all()) {
			await expect(link).toBeVisible();
			await expect(link).toHaveAttribute('href', latest);
		}
	}
});
test('a new official release updates the homepage and download page', async ({ page }) => {
	const name = 'YARC-1.2.3-x64.dmg';
	const href = 'https://github.com/yenebeb/yarc/releases/download/v1.2.3/' + name;
	await page.route(api, (route) =>
		route.fulfill({ json: { tag_name: 'v1.2.3', assets: [{ name, browser_download_url: href }] } })
	);
	for (const path of ['/', '/download']) {
		await page.goto(path);
		await expect(page.locator('[data-asset="-x64.dmg"]')).toHaveAttribute('href', href);
		await expect(page.locator('[data-asset="-arm64.dmg"]')).toHaveAttribute('href', latest);
	}
});
test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });
	test('desktop links lead to their guides and Linux readers can compare and return to installation', async ({
		page
	}) => {
		for (const [name, path] of [
			['macOS', '/download#macos'],
			['Windows', '/arc-for-windows'],
			['Linux', '/arc-for-linux']
		]) {
			await page.goto('/');
			await page.locator('.systems').getByRole('link', { name, exact: true }).click();
			await expect(page).toHaveURL(path);
		}
		await page.locator('header a[href="/vs/linux"]').click();
		await expect(page).toHaveURL('/vs/linux');
		await page.getByRole('table').getByRole('link', { name: 'Ardia' }).click();
		await expect(page.locator('#ardia')).toBeInViewport();
		await page.locator('article a[href="/arc-for-linux#install"]').click();
		await expect(page.locator('#install')).toBeInViewport();
	});
	test('download links, topic list and answers can still be read', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('.cta')).toBeHidden();
		await expect(page.locator('[data-asset]').first()).toBeVisible();
		await page.locator('#catalog summary').click();
		await expect(page.locator('#catalog dt').first()).toBeVisible();
		await page.locator('#style summary').click();
		await expect(page.locator('#style p')).toBeVisible();
	});
});
