# SEO and migration

Run `npm run build`, then `node scripts/check-seo.mjs`. The default build keeps the existing noindex policy. The check reads the generated HTML, structured data, alternate links, redirect destinations and sitemap. Use `npm run preview:seo` to exercise HTTP redirects locally.

The build hook emits the public slug pages under `dist/blog/` and `dist/products/`. Source records still use Wix IDs. Refresh the two catalog snapshots together. Two more published posts were added to the December 11 snapshot from Wix on December 15, 2026.

The host must apply the 301 rules in `dist/_redirects` before serving files. Static HTML fallbacks also forward old links, but send no HTTP 301 by themselves. Verify redirects on the selected hosting service before replacing the existing site. Check an old Thai product URL, a post with a fragment and a URL with campaign parameters.

The December 15 comparison left four paths without a verified equivalent. Review `/items-1`, `/blank-2`, `/custom-milling` and `/equipments` before migration. Bamboo pages currently lead to the bamboo section on the homepage. Treatment pages lead to the relevant article or the pine catalog.

The production origin defaults to https://www.sakwoodworks.com and can be supplied through PUBLIC_SITE_URL at build time. Optional PUBLIC_GA4_ID and PUBLIC_GOOGLE_SITE_VERIFICATION values are unset by default. Check consent settings and existing tag manager configuration before supplying an analytics ID to avoid duplicate tracking.

The standalone English and Russian URLs cover products overview, teak, wholesale services, wood calculator, FAQ and downloads. Other routes retain the browser language selector. Update `scripts/seo-languages.mjs` and the translation dictionaries together when adding localized pages.
