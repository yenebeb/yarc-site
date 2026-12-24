import { defineConfig } from 'astro/config';
import { site } from './src/lib/site.ts';

export default defineConfig({
	site,
	trailingSlash: 'never',
	publicDir: './static',
	devToolbar: { enabled: false }
});
