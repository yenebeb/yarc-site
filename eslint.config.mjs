import astro from 'eslint-plugin-astro';
import ts from 'typescript-eslint';
import globals from 'globals';

export default [
	{ ignores: ['dist/**', '.astro/**', '.vercel/**', 'playwright-report/**', 'test-results/**'] },
	...ts.configs.recommended,
	...astro.configs.recommended,
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } },
	{ files: ['**/*.astro'], languageOptions: { parserOptions: { parser: ts.parser } } }
];
