import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { linuxCommands } from '../src/lib/downloads.ts';
import { latest } from '../src/lib/site.ts';

const api = 'https://api.github.com/repos/yenebeb/yarc/releases/latest';

test.describe('Linux field guide without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('compare five browsers and jump straight to each review', async ({ page }) => {
		await page.goto('/vs/linux');
		const table = page.getByRole('table', { name: 'Five Arc alternatives for Linux' });
		await expect(table.getByRole('row')).toHaveCount(6);
		await expect(page.locator('article details[open]')).toHaveCount(0);
		const names = ['YARC', 'Stedding', 'Ardia', 'Magnetite', 'Zen'];
		await expect(page.locator('article section[data-browser] h2')).toHaveText(names);
		for (const name of names) {
			const row = table.getByRole('row', { name: new RegExp(name) });
			await expect(row.getByRole('cell').last()).toHaveText(name === 'Zen' ? 'Firefox' : 'Chrome');
			await row.getByRole('link', { name }).click();
			const review = page.locator('section[data-browser="' + name + '"]');
			await expect(review.getByRole('heading', { name })).toBeInViewport();
			const shot = review.getByRole('img', { name: new RegExp(name) });
			await expect(shot).toBeInViewport();
			await expect
				.poll(() => shot.evaluate((img) => (img as HTMLImageElement).naturalWidth))
				.toBeGreaterThan(0);
			const paragraphs = review.locator('p');
			if (name === 'YARC') {
				await expect(paragraphs.first()).toContainText('Linux');
				await expect(review).toContainText('Linux users are first-class citizens');
				await expect(review.getByRole('link', { name: /Install YARC on Linux/ })).toHaveAttribute(
					'href',
					'/arc-for-linux#install'
				);
			} else {
				await expect(paragraphs).toHaveCount(2);
				await expect(review.locator('a[href^="https://"]')).toHaveCount(0);
			}
		}
		await expect(page.locator('article details[open]')).toHaveCount(0);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
	});

	test('open the Linux restart screenshots in the notes', async ({ page }) => {
		await page.goto('/vs/linux#restart');
		await expect(page.locator('#restart')).toBeInViewport();
		const restarts = page.getByRole('group', { name: 'After the tenth restart on X11 and Wayland' });
		for (const [label, file] of [
			['X11', 'restart-x11'],
			['X11 restored', 'reopen-x11'],
			['Wayland', 'restart-wayland'],
			['Wayland restored', 'reopen-wayland']
		]) {
			await restarts.getByRole('radio', { name: label, exact: true }).check();
			const shot = restarts.locator('figure:visible img');
			await expect(shot).toHaveAttribute('src', '/linux/yarc-' + file + '.webp');
			await shot.scrollIntoViewIfNeeded();
			await expect
				.poll(() => shot.evaluate((img) => (img as HTMLImageElement).naturalWidth))
				.toBeGreaterThan(0);
		}
	});

	test('open the relevant notes from Linux guide links', async ({ page }) => {
		for (const id of ['support', 'arm', 'ardia-windows', 'export']) {
			await page.goto('/vs/linux#' + id);
			await expect(page.locator('#' + id)).toBeInViewport();
		}
	});

	test('change screenshots with the keyboard and keep the examples independent', async ({ page }) => {
		await page.goto('/vs/linux');
		await page.getByText('Screenshots and notes from our Linux checks', { exact: true }).click();
		const transfer = page.getByRole('group', { name: /Exporting a nested folder/ });
		await expect(transfer.locator('figure:visible img')).toHaveAttribute('src', '/linux/yarc-recipes.webp');
		await transfer.getByRole('radio', { name: 'Chrome' }).check();
		await expect(transfer.locator('figure:visible img')).toHaveAttribute('src', '/linux/chrome-recipes.webp');
		const example = page.getByRole('group', { name: /Toggling the sidebar/ });
		const ardia = page.getByRole('group', { name: /Ardia 0/ });
		const peek = page.getByRole('group', { name: /Shift-clicking a link/ });
		const layout = page.getByRole('group', { name: /Sidebar open vs hidden/ });
		await expect(peek.locator('figure:visible img')).toHaveAttribute('src', '/linux/yarc-peek.webp');
		await peek.getByRole('radio', { name: 'Ardia' }).check();
		await layout.getByRole('radio', { name: 'Ardia hidden' }).check();
		await expect(layout.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-hidden.webp');
		await layout.getByRole('radio', { name: 'Ardia hidden' }).press('ArrowLeft');
		await expect(layout.locator('figure:visible img')).toHaveAttribute('src', '/linux/yarc-hidden.webp');
		await expect(peek.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-link.webp');
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/sidebar.webp');
		await example.getByRole('radio', { name: 'After Ctrl+S' }).check();
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/page-only.webp');
		await ardia.getByRole('radio', { name: 'X11' }).check();
		await expect(ardia.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-x11.webp');
		await ardia.getByRole('radio', { name: 'X11' }).press('ArrowRight');
		await expect(ardia.locator('figure:visible img')).toHaveAttribute('src', '/linux/ardia-wayland.webp');
		await expect(example.locator('figure:visible img')).toHaveAttribute('src', '/linux/page-only.webp');
	});

	test('download and open both test pages offline', async ({ page }, testInfo) => {
		await page.goto('/vs/linux#method');
		const pending = page.waitForEvent('download');
		await page.getByRole('link', { name: 'Download the test pages' }).click();
		const file = await pending;
		expect(file.suggestedFilename()).toBe('test-pages.html');
		const local = testInfo.outputPath('test-pages.html');
		await file.saveAs(local);
		await page.goto(pathToFileURL(local).href);
		await expect(page.locator('article h1')).toHaveText('First light', { useInnerText: true });
		await expect(page.getByText('horizon')).not.toBeInViewport();
		await page.getByText('horizon').scrollIntoViewIfNeeded();
		await expect(page.locator('i')).toBeInViewport();
		await page.getByRole('link', { name: /Next page/ }).click();
		await expect(page.locator('article h1')).toHaveText('Afterglow', { useInnerText: true });
	});

	test('Linux install guide keeps direct download fallbacks and wraps commands without horizontal scroll', async ({
		page
	}) => {
		for (const path of ['/arc-for-linux', '/download']) {
			await page.goto(path);
			const preBlocks = await page.locator('pre').all();
			expect(preBlocks.length).toBeGreaterThanOrEqual(3);
			for (const block of preBlocks) {
				const fits = await block.evaluate((el) => el.scrollWidth <= el.clientWidth);
				expect(fits, `${path}: <pre> overflowed horizontally`).toBe(true);
			}
			const texts = await page.locator('pre code').allTextContents();
			expect(texts).toContain(linuxCommands.apt);
			expect(texts).toContain(linuxCommands.arch);
		}
		await page.goto('/arc-for-linux');
		for (const suffix of ['-amd64.deb', '-x86_64.AppImage']) {
			const link = page.locator(`[data-asset="${suffix}"]`);
			await expect(link).toBeVisible();
			await expect(link).toHaveAttribute('href', latest);
		}
	});
});

test.describe('Linux guide direct downloads', () => {
	test('stay on latest when GitHub is rate-limited or returns unexpected URLs', async ({ page }) => {
		await page.route(api, (route) => route.fulfill({ status: 429 }));
		await page.goto('/arc-for-linux');
		for (const suffix of ['-amd64.deb', '-x86_64.AppImage']) {
			await expect(page.locator(`[data-asset="${suffix}"]`)).toHaveAttribute('href', latest);
		}

		await page.unroute(api);
		await page.route(api, (route) =>
			route.fulfill({
				json: {
					tag_name: 'v1.2.3',
					assets: [
						{
							name: 'YARC-1.2.3-amd64.deb',
							browser_download_url: 'https://evil.example/YARC-1.2.3-amd64.deb'
						}
					]
				}
			})
		);
		await page.goto('/arc-for-linux');
		for (const suffix of ['-amd64.deb', '-x86_64.AppImage']) {
			await expect(page.locator(`[data-asset="${suffix}"]`)).toHaveAttribute('href', latest);
		}
	});

	test('upgrade matching Linux installers directly and leave missing ones on latest', async ({ page }) => {
		const debName = 'YARC-1.2.3-amd64.deb';
		const debHref = 'https://github.com/yenebeb/yarc/releases/download/v1.2.3/' + debName;
		await page.route(api, (route) =>
			route.fulfill({
				json: {
					tag_name: 'v1.2.3',
					assets: [{ name: debName, browser_download_url: debHref }]
				}
			})
		);
		await page.goto('/arc-for-linux');
		await expect(page.locator('[data-asset="-amd64.deb"]')).toHaveAttribute('href', debHref);
		await expect(page.locator('[data-asset="-x86_64.AppImage"]')).toHaveAttribute('href', latest);
	});
});
