# yarc.app

The website of [YARC Browser](https://github.com/yenebeb/yarc), the open-source Arc alternative.

SvelteKit, built to plain static files (`adapter-static`); Vercel builds and serves it.

```
npm install
npm run dev
```

- `src/routes/+page.svelte`: the homepage
- `src/routes/<page>/+page.svelte`: Features, Import from Arc, Arc alternative, Questions, Download
- `src/lib/Page.svelte`: the navigation, heading and footer the other pages share; `src/lib/site.css`: their look
- `src/lib/site.js`: the list of pages, in the order the navigation shows them
- `static/`: pictures (`media/`), `privacy.html`, `terms.html`, `robots.txt`, `sitemap.xml`, `llms.txt`

A new page goes into `src/lib/site.js`, `static/sitemap.xml` and `static/llms.txt`.

No analytics and no trackers: YARC collects nothing, and neither does its site.

GPL-3.0-or-later, like YARC.
