import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';

test.describe('Linux field guide without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('compare five browsers and jump straight to each short review', async ({ page }) => {
		await page.goto('/vs/linux');
		const table = page.getByRole('table', { name: 'Five Arc alternatives for Linux' });
		await expect(table.getByRole('row')).toHaveCount(6);
		await expect(page.locator('article details[open]')).toHaveCount(0);
		for (const name of ['YARC', 'Stedding', 'Ardia', 'Magnetite', 'Zen']) {
			const row = table.getByRole('row', { name: new RegExp(name) });
			await expect(row.getByRole('cell').last()).toHaveText(name === 'Zen' ? 'Firefox' : 'Chrome');
			await row.getByRole('link', { name }).click();
			const review = page.locator('section[data-browser="' + name + '"]');
			await expect(review.getByRole('heading', { name })).toBeInViewport();
			await expect(review.locator('p')).toHaveCount(1);
		}
		await expect(page.locator('article details[open]')).toHaveCount(0);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
	});

	test('open the relevant notes from Linux guide links', async ({ page }) => {
		for (const id of ['support', 'arm', 'ardia-windows']) {
			await page.goto('/vs/linux#' + id);
			await expect(page.locator('#' + id)).toBeInViewport();
		}
	});

	test('change screenshots with the keyboard and keep the examples independent', async ({ page }) => {
		await page.goto('/vs/linux');
		await page.getByText('How we tested the five picks', { exact: true }).click();
		const example = page.getByRole('group', { name: /fourth tab/ });
		const ardia = page.getByRole('group', { name: /Ardia 0/ });
		const peek = page.getByRole('group', { name: /Where did Geology open/ });
		const layout = page.getByRole('group', { name: /same lesson with the sidebar/ });
		await expect(peek.locator('figure:visible img')).toHaveAttribute('src', '/linux/yarc-peek.webp');
		await peek.getByRole('radio', { name: 'Ardia' }).check();
		await layout.getByRole('radio', { name: 'Ardia hidden' }).check();
		await expect(layout.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-hidden.webp');
		await layout.getByRole('radio', { name: 'Ardia hidden' }).press('ArrowLeft');
		await expect(layout.locator('figure:visible img')).toHaveAttribute('src', '/linux/yarc-hidden.webp');
		await expect(peek.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-link.webp');
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/sidebar.webp');
		await example.getByRole('radio', { name: 'After Ctrl+S' }).check();
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/lesson.webp');
		await ardia.getByRole('radio', { name: 'X11' }).check();
		await expect(ardia.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-x11.webp');
		await ardia.getByRole('radio', { name: 'X11' }).press('ArrowRight');
		await expect(ardia.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-wayland.webp');
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/lesson.webp');
	});

	test('download the exercise and open both lessons offline', async ({ page }, testInfo) => {
		await page.goto('/vs/linux#method');
		const pending = page.waitForEvent('download');
		await page.getByRole('link', { name: 'Download the two lessons' }).click();
		const file = await pending;
		expect(file.suggestedFilename()).toBe('lesson.html');
		const local = testInfo.outputPath('lesson.html');
		await file.saveAs(local);
		await page.goto(pathToFileURL(local).href);
		await expect(page.locator('article h1')).toHaveText('Biology notes', { useInnerText: true });
		await expect(page.getByText('kingfisher')).not.toBeInViewport();
		await page.getByText('kingfisher').scrollIntoViewIfNeeded();
		await expect(page.locator('i')).toBeInViewport();
		await page.getByRole('link', { name: 'Next lesson' }).click();
		await expect(page.locator('article h1')).toHaveText('Geology notes', { useInnerText: true });
	});
});
