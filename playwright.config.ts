import { defineConfig } from '@playwright/test';
const baseURL = 'http://localhost:4394';
export default defineConfig({
	testDir: './tests',
	testMatch: '*.spec.ts',
	use: { baseURL, launchOptions: { executablePath: process.env.CHROME_BIN } },
	webServer: { command: 'pnpm exec astro preview --host localhost --port 4394 --ignore-lock', url: baseURL },
	projects: [
		{ name: 'desktop', use: { viewport: { width: 1440, height: 960 } } },
		{ name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } }
	]
});
