import { defineConfig } from 'astro/config';
import { site } from './src/lib/site.ts';

export default defineConfig({
	site,
	publicDir: './static',
	devToolbar: { enabled: false }
});
