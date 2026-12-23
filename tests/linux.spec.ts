import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';

test.describe('Linux field guide without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('change screenshots with the keyboard and keep the examples independent', async ({ page }) => {
		await page.goto('/vs/linux');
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
