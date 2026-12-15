# Headless Business development

The only intended deployment target is the existing Wix development site `01668901-5812-4744-b08c-d9aed8e95c19`. Production `266a89df-350e-4aae-b81f-634d8186a5d4` must not be modified. This project provides no deployment command; do not deploy until local testing is complete.

## Recovered baseline

On 2026-12-11, Wix MCP listed one hosted file, `index.html` (9,327 bytes). The root `index.html` is the exact UTF-8 text retrieved through Wix MCP; `backup/index.wix-hosted.html` is its backup. The previously saved `backup/index.public.html` is a public response, not the stored file. These are distinct. Images in the recovered page are externally hosted.

Git was already initialized when this work started, with no commits. Existing files were left uncommitted for review.

## Local development

Run `npm install`, then `npm run dev`. `npm run build` and `npm run preview` check the static Astro build. The home page uses `src/home/prototype-source.html`, a copy of the user-specified `sak_woodworks_scrollytelling_prototype.html`, with the missing initialization function repaired, a noindex tag, and blue accent and image overrides in `public/story/prototype-brand.css`. Its Tailwind runtime and fonts load from external CDNs. The previous design remains in `src/home/home-new.html`, with an earlier design in `src/home/home.before-rebuild.html`. The recovered Wix page remains at the root and in `backup/`. Photo-style images are illustrative and not verified as actual SAK premises or products; business figures, product specifications and prices have not been independently verified.

Astro's React integration and the React, Three.js, and GSAP packages provide the foundation for the new experience. Build new 3D and scroll interactions as isolated components, provide a reduced-motion fallback, release GPU and animation resources on teardown, and test desktop and mobile before replacing the baseline.

## Wix configuration and release limits

`wix.config.json` records the development site ID. It does not contain a verified app ID or set up Wix-managed Astro hosting, authentication, or a deployment pipeline. The current Astro build is static; a successful local build does not verify Wix deployment compatibility. Do not create a site or use a setup flow that creates one. Before a future release, establish the existing site's supported upload path, recover any Code Store revision if available, verify the target and rollback, and test the full build locally. A release can replace the current hosted page.

Wix references: [Headless Kit](https://www.wix.com/skills/headless-kit/SKILL.md) and [existing site guide](https://www.wix.com/skills/headless-kit/guides/existing-site.md).

## Products page

`/products` displays the 62 visible products and nine visible categories read from the production Wix catalog on 2026-12-11. `src/data/products.json` is a local snapshot, not a live connection; product links open the local detail pages. Search and category filtering run locally. Refreshing the snapshot requires another authorized read of Wix; no production credentials or write operations are included in this project. The page is noindex.

Each product also has a local `/products/<id>/` detail page. Its descriptions, images, available option names, and price ranges come from the read-only snapshot in `src/data/product-details.json`, also captured on 2026-12-11. Option names are informational and do not select a variant or update a price; current details are linked on the public site. Regenerate both snapshots together before publishing so the listing and detail pages stay in sync.

`/teak/` is linked from the Home teak dock. The Wix Stores product snapshot contains no teak products, but the production site's Wix CMS has separate teak collections. `src/data/teak-cms.json` is a read-only snapshot of seven visitor-readable CMS collections (86 size/price rows), captured on 2026-12-11 and displayed on the page; it is not a live connection. Prices and availability require confirmation. The room and board imagery is illustrative and is not verified as actual SAK products or projects.

`/services/` includes a delivery estimator using the visitor-readable `Price_Delivery_V4` CMS collection. `public/data/delivery-rates.json` contains a 2026-12-11 snapshot of all 957 rows for 87 destination entries and 11 order-value ranges. The estimator displays `w4` for 3 m and `w6` for 6 m, preserving the CMS text when a 4-wheel truck cannot be used. It is not live; rates and logistics need confirmation before ordering, and the snapshot should be refreshed before release.

`/about/` is the company page. Company and branch descriptions were checked against the public company profile and contact pages on 2026-12-11; the imagery is illustrative rather than verified photographs of SAK facilities or projects.

- Blog: /blog/ and /blog/<id>/ use a read-only snapshot of 376 published Wix Blog posts from the production site, retrieved 2026-12-11. New or edited posts require a refreshed snapshot and rebuild. The local detail pages render text, images and video links; complex rich content and formatting may differ, so each links to the original post. No Wix data was modified.
