# Working on yarc.app

- Read the README for setup, file locations and deployment. Keep the site static. The homepage, all guides and installation instructions should be useful without JavaScript.
- Keep the original URLs, including the legal pages, and the English content. Check product claims against the browser repository. Date comparisons and keep their sources.
- Keep all fonts, screenshots and illustration layers local. Never add tracking. The release API is public and needs no credentials.
- Preserve the latest-release fallback on both download surfaces and the daily rebuild. Keep credentials out of the site and its build output.
- While editing the tour, test the four times of day, small screens, the keyboard and reduced motion. Opening a feature or question must keep its title under the pointer. Multiple rows may stay open. The optional AI demo belongs at the end.
- Run `pnpm verify` and, for interactive changes, `pnpm test:e2e`. Review the preview with the maintainer before publishing to main.
