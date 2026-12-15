# Production and portfolio audit — 15 December 2026

## Scope and observations

- Read the website README, package, product fixture, media source manifest, templates, product page, locale code, review checklist, acceptance audit and deployment configuration. This repository has its own Git history and was clean before this batch; no website-specific AGENTS.md or AGENT.md exists.
- The canonical site at https://www.hipestudio.abrdns.com opened over HTTPS. Opening https://hipestudio.abrdns.com redirected to the canonical www host without a browser certificate warning.
- The homepage showed 12 products. All 12 direct product routes loaded in the Codex in-app browser. Ten are portfolio SKUs; Irregular Income Budget and ReelDay are outside the 24-SKU matrix.
- Visible product titles were version-free. Store CTA links inspected on Shop Profit, Product Image Batch Kit, Playbook, n8n Content, Indie Directory, Table to CSV, Commerce Icons and Digital Download Starter included the expected UTM parameters.
- The site is a static showcase, not a storefront. It has no checkout, account, telemetry or upload. The Lite email form is a local demo and does not send or store email.

## Website classification

| Group | Products | Current evidence |
|---|---|---|
| Existing page; release gates still open | Shop Profit Calculator; Product Image Batch Kit; Product Listing AI Playbook; n8n Content Research Pack; Indie Launch Directory; Commerce Outline Icons; Digital Download Starter | Shop and Image Batch say In review. The other five say Available/Available on Whop in production. Buyer parity, rights, tier claims or required media remain open in their dossiers. |
| Keep as concept | Freelancer Delivery OS; Creator Desk SFX; Table to CSV Extension | Freelancer and Creator pages are concept pages; Creator page says no audio files exist. Table to CSV has an interactive web sample but no verified sale listing/package tier. |
| No page yet | The other 14 portfolio SKUs | Add only after package, Lite/Pro, media, rights and claims pass. |
| Out of 24-SKU scope | Irregular Income Budget & Cash-Flow Buffer; ReelDay Studio | The current site has these two additional routes. |

## Confirmed mismatch and local correction

Production page https://www.hipestudio.abrdns.com/products/table-to-csv-extension/ was marked Available and its Payhip CTA pointed to https://payhip.com/b/LRxzE. That listing is TableSnap and supplies tablesnap-v1.0.3.zip, not the Table to CSV Extension package. Niche Forge already keeps this URL only as a historical MISATTRIBUTED_LISTING and has TODO_URL for the current Lite/Full links.

The local product fixture now marks Table to CSV as Concept and removes the external Payhip CTA. Its browser CSV demo remains. This source change has not been deployed; production still has the old CTA until a deployment succeeds.

## Buyer and media limits

The in-app storefront pages in this audit showed seller-only edit controls. No anonymous buyer session was established; no checkout, email submission, purchase or buyer download was performed. No buyer-delivery or buyer SHA-256 claim is made here.

The website has no operations video for each product. Product Image Batch Kit uses an explicitly labeled interface illustration. Shop Profit uses Excel export images; other product pages use local workflow/demo content. Existing media and rights gates remain as recorded in the portfolio matrix and SKU dossiers.

## Verification and deployment

The project release policy requires npm run verify:ci with the canonical SITE_URL, a preview route/media/CTA check, then a Cloudflare Pages deployment. The first verification run exposed three stale catalog assertions: it required the known-wrong TableSnap Payhip link and expected two concepts. The catalog checks now cover the seven confirmed Payhip destinations, require the misattributed TableSnap link to be absent, and derive concept counts from the fixture.

- Local verification: `SITE_URL=https://www.hipestudio.abrdns.com npm run verify:ci` passed on 15 December 2026. All 45 tests passed; build generated 120 product routes, localized homepages, sitemap and 8 selected images; output checks passed; HTTP smoke passed for both homepages, 120 direct routes, sitemap, 8 media files and localized 404s.
- Local preview: `http://127.0.0.1:4173/products/table-to-csv-extension/` rendered “Table to CSV Extension” with status “Concept”. The CSV table and preview were visible, `payhipLinks` was empty, and page actions led to the local demo or internal navigation. The preview server was stopped after inspection.
- Cloudflare Pages deployment: passed via Wrangler Direct Upload to project `hipe-studio`, production branch `master`, using `dist/` and commit `80be4e3`. Deployment URL: https://f045b4f4.hipe-studio.pages.dev/. Cloudflare warned that `wrangler.jsonc` lacks `pages_build_output_dir` and ignored that config for this explicit directory upload; upload completed successfully. The read-only project list confirmed the project and production branch. The dashboard tab timed out in IAB; no dashboard changes were made.
- Production post-deploy route/CTA check: passed. Read-only HTTP GET returned 200 for the canonical homepage and product route. Homepage now shows 3 ideas in development. The product page shows “Concept”, keeps the CSV table/preview demo, and has zero Payhip links. The earlier production Available status and TableSnap CTA are removed. No DNS or certificate configuration was changed.

See the cross-destination evidence in Niche Forge: distribution/portfolio/website-store-matrix-2026-12-15.md.

## Local showcase media update — 15 December 2026

- Added responsive image/video galleries to Shop Profit Calculator, Product Image Batch Kit, Product Listing AI Playbook, Indie Launch Directory and Commerce Outline Icons. Their homepage cards link directly to the media section; Shop Profit links to its Pro-only video.
- Each new file is listed with its source and SHA-256 in content/media-sources.json. Video captions keep the scope visible: synthetic examples, Lite/Pro, dated snapshots, and the Full60 asset preview are identified accurately.
- Several source assets remain local review candidates or do not match every currently listed store package. The source has not been deployed, and the formal release status remains unchanged.
- JavaScript syntax, JSON parsing and referenced-file/manifest consistency checks passed. The full test/build/HTTP verification is pending. Cloudflare Pages deployment and production recheck: not performed.

## Expanded local media catalog — 15 December 2026

- Added six local candidate routes for Laser & 3D Print Quote, Reseller Profit Tax Tracker, Home Bakery Costing Tracker, Marketplace Profit Calculator, Shopify Net Profit Calculator and Dev Local Utility Kit.
- Added 25 image/video files with source paths, package basis, sharing limits and SHA-256 records. Marketplace and Shopify media are labeled CLI output replays. Reseller and Home Bakery pages identify their app/workbook delivery mismatch. Dev Utility shows images for the latest candidate only; its earlier video was excluded.
- The catalog now has 18 product pages. This is a local showcase update; no listing was changed and no deployment or release is claimed. Rights, tier, buyer delivery, independent review and publishing gates remain open for candidate SKUs.
- Full test/build/HTTP verification and production recheck remain pending.

## Showcase verification follow-up — 15 December 2026

- `npm run verify:ci` passed: 45/45 tests, build of 180 localized product routes, output checks, and HTTP smoke for 180 routes, 44 media files, sitemap and localized 404s.
- Codex in-app browser review confirmed the homepage lists the six added candidates; Laser and Shopify galleries loaded all images and video metadata; Dev Utility displays its two latest-candidate images without a mismatched video. The Vietnamese Reseller page showed the app/workbook limitation. At a 320px viewport, the image-only gallery fit without horizontal overflow.
- Production deployment and post-deploy route/CTA check are the remaining website release steps. Candidate product status and the media rights/tier/buyer-delivery gates remain open; the showcase does not mark them released.

## Candidate and CTA safety correction — 15 December 2026

- Commit `4cff04a` deployed to Cloudflare Pages project `hipe-studio`, production branch `master`; deployment URL: https://47bb82c3.hipe-studio.pages.dev/. The project alias `https://hipe-studio.pages.dev/` serves the same corrected 12-page catalog.
- `src/public-catalog.mjs` keeps the six `Candidate cục bộ` records and their media out of the public build. The four products whose Lite delivery is not verified (Shop Profit Calculator, Product Image Batch Kit, Product Listing AI Playbook and Indie Launch Directory) now show that state and no website Pro CTA. Their marketplace listings and Payhip articles were not edited.
- `npm.cmd run verify:ci` passed: 46/46 tests, 120 localized product routes, output/sitemap checks, and HTTP smoke for 120 routes, five selected PNGs and localized 404s. Isolated preview review passed on desktop and 390×844; a Laser candidate route returned the localized 404 page.
- Fresh production GETs returned 200 for all 120 localized product routes and 10 homepages; all 60 candidate URLs returned 404. The selected five PNG URLs returned 200. The 44-file source manifest contains 39 files excluded from the public build.
- The first parallel GET sweep found four excluded media URLs that transiently returned 200. Follow-up HEAD checks now return 404 for the old Image Batch video and two Laser images. One cached object remains: `https://www.hipestudio.abrdns.com/media/shop-profit-pro-results.png` returns `200` with `CF-Cache-Status: HIT`, `Age: 32494` and `Cache-Control: public, s-maxage=604800`; a query-keyed request reaches the current origin and returns 404. The old image is absent from `dist/` and unreferenced by current pages.
- The Cloudflare account used for Pages deployment does not manage the `abrdns.com` zone. Its OAuth token has `zone (read)` only, and the account dashboard lists no domain zones. The remaining edge object cannot be purged with the available access; the zone owner must purge the URL. No DNS, certificate or marketplace setting was changed.
- The Codex in-app browser displayed an old cached Laser page on the canonical host during review, while fresh production GETs and the query-keyed route returned 404. Record this browser snapshot as stale, not as the current origin response.

The canonical site deployment is live, but media cache invalidation is still open. The Hipe Studio portfolio remains open overall: buyer delivery/hash, rights, synchronized marketplace media, article CTA cleanup, review, audit, final UI/UX and X/Pinterest traffic have not passed. Cross-destination evidence is recorded in Niche Forge at `distribution/portfolio/website-store-matrix-2026-12-15.md`.

## Public catalog safety release — 15 December 2026

- Commit `4cff04ae079c926b058befb939f9adeac4349568` was pushed to `master`. The public build now filters the six `Candidate cục bộ` products and their media from published routes/assets while keeping the source fixture and media manifest available for local review.
- `npm.cmd run verify:ci` passed: 46/46 tests, 120 localized product routes, 10 localized homepages, output checks and HTTP smoke. The sitemap contains 130 localized URLs. Five media files are selected for public output: the brand logo, Shop Profit Lite image, and three Budget workbook images. Every referenced public image/video is included by the selector; local candidate media must remain absent.
- Cloudflare Pages direct upload completed for project `hipe-studio`, production branch `master`, at commit `4cff04ae079c926b058befb939f9adeac4349568`. Deployment URL: https://7eb2da09.hipe-studio.pages.dev/.
- Read-only production checks passed on both that deployment URL and https://www.hipestudio.abrdns.com/: homepage and Shop Profit route returned 200; Shop Profit showed Lite delivery under review and no Pro CTA; `reseller-profit-tax-tracker` returned 404; the Shop Profit Lite image returned 200; sitemap returned 200 with 130 URLs. Candidate image `reseller-profit-after-sale.png` returned 404.
- The Codex in-app browser showed the 12-product public homepage and the 404 for a candidate route. No owner desktop or personal browser was used.
- Wrangler warned that the existing `wrangler.jsonc` lacks `pages_build_output_dir` and ignored it for the explicit `dist/` upload. This was not a failed deployment. Cloudflare documents that adding this setting opts the file in as the Pages configuration source of truth, so its local `assets` settings must be reconciled with production before making that change ([Pages Wrangler configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)).
- Remaining product gates: the six local candidates stay unpublished pending buyer-package parity, rights, tier and independent review. The public output currently has no operations videos and product imagery only for Shop Profit and Budget; complete media coverage, reuse rights and package parity remain open. Marketplace synchronization, traffic article publishing, screen-reader and 200% zoom acceptance are also not established by this website deployment. Do not mark the portfolio DONE until those gates have evidence.
- Cross-checking the Niche Forge dossiers found no existing video that is ready to promote: Shop Profit is Pro-only and website reuse is open; Batch is a Lite v1.2.4 candidate that does not match the Gumroad v1.0.0 package; Playbook's retained-example video has website reuse and playback checks open; Indie is a dated Pro snapshot with fees/rules unverified; Commerce is a Full60 asset preview rather than an app operation recording, with license/review still open. The n8n dossier has no validated operations video. The [portfolio matrix](</D:/Projects/Tools/niche-forge/distribution/portfolio/website-store-matrix-2026-12-15.md>) records 0/24 DONE and keeps the seven existing sale pages open for package, tier, buyer, rights, claims and media gates.

## Code review fixes — 15 December 2026

- Commit `f47e56063ab2ec5ff20e6c0bbba757a401ce0e85` replaces stage-name privacy with explicit `visibility` metadata on all 18 catalog records; the build is default-deny for missing/non-public visibility.
- All 44 media manifest records now have an explicit `publishable` boolean. Only the logo, Shop Profit Lite image and three Budget images are approved. The selector throws if a public product references unapproved media; candidate product visibility no longer determines media permission.
- The Product Image Batch page no longer renders an empty description paragraph.
- `node scripts/build.mjs` succeeded with 120 localized product routes and five media files. Static inspection found 12 public products, six private products, zero media missing an approval flag, no candidate route in `dist/`, and no empty Product Image Batch body node. The full test suite was not run in this fix pass.
- Commit `f47e560` was pushed to `master` and deployed to https://577a9e5f.hipe-studio.pages.dev/. Post-deploy HTTP checks: deployment homepage and custom-domain product/home routes returned 200; candidate route and candidate image returned 404; approved image returned 200; sitemap returned 200 with 130 URLs. Product Image Batch has no empty body node.

## Lite listing CTA withdrawal — 15 December 2026

- Commit `719d049d99f579853e53187a8b91d02bdbeea3ff` removes all outgoing store buttons from the four product pages whose Lite delivery remains unverified: Shop Profit Calculator, Product Image Batch Kit, Product Listing AI Playbook and Indie Launch Directory. Local demonstrations and the Lite review status remain available.
- `SITE_URL=https://www.hipestudio.abrdns.com npm.cmd run verify:ci` passed: 46/46 tests, 120 localized product routes, build/output validation and HTTP smoke. A static post-build check found zero external store buttons across all 40 localized pages for those four products.
- Wrangler deployed production branch `master` at https://fded09fc.hipe-studio.pages.dev/. Post-deploy direct GET checks returned 200 for 40 localized product routes and eight canonical routes (plain plus cache-busting query); all had zero external store buttons. The Shop Profit page retained its in-page demo link. No checkout or buyer download was attempted.
- The Codex in-app browser is unavailable in this session (`browsers=[]`; `Local browser access is unavailable for this chat`), so no visual browser preview was performed. The local build and HTTP smoke checks passed.
- The unreferenced `shop-profit-pro-results.png` edge object still returned `200 HIT`, `Age: 33608`; a cache-busting query returned 404. The Cloudflare account used for Pages still has no `abrdns.com` zone access, so owner-side cache purge remains open. No marketplace listing was changed.

## Website, package and store alignment — 15 December 2026

- Read the current product fixture, portfolio matrix and SKU dossiers. Anonymous HTTP GETs opened the canonical product routes, public itch.io pages and public Gumroad pages. Payhip returned 403 to this HTTP client. Seller inventory evidence is kept distinct from buyer access; no checkout, purchase or buyer download was performed.
- Corrected the Indie Launch Directory page to distinguish the 10-destination Lite CSV from the separate 60-destination Pro listing and keep Pro delivery under review. The old page described 60 channels while its only store link was Lite.
- Corrected Digital Download Starter Kit to match the current Python/SQLite starter package (including the Python 3.12 requirement and unverified live integrations). The website now says delivery and media are under review and labels Payhip as a listing; the itch attachment is hidden and buyer delivery/tier mapping is not verified.
- Added the published n8n itch.io listing to the website and marked its missing product images/video as open. The itch title still differs from the canonical Payhip/Gumroad name.
- Changed Commerce Outline Icons to review status and disclosed that commercial-use and redistribution terms are not finalized. Payhip and itch seller listings remain live; buyer delivery and license resolution are open.
- Remaining marketplace conflicts: Product Listing AI Playbook Payhip/Gumroad listings contain a Pro package while their display title omits Pro; Indie Payhip still has no Pro suffix in the seller inventory while Gumroad's title was updated to Pro; Shop Profit and Product Image Batch Kit still have Pro listings while Lite access is not buyer-verified (Product Image Batch Kit Payhip Lite is Invisible). These Pro listings and sales pages were not changed.
- Package integrity remains open: itch seller bytes for Laser & 3D Print Quote and Reseller Profit Tax Tracker differ from the local release archives. Seller/API hashes for some other products match local archives, but this does not prove a buyer received those bytes. See Niche Forge `distribution/portfolio/itch-api-recheck-2026-12-15.md` and the per-SKU dossiers.
- Marketplace edits are blocked in this session: Codex IAB reports `browsers=[]` and `Local browser access is unavailable for this chat`; no marketplace connector is available. Payhip anonymous HTTP returned 403. No marketplace files, titles, prices, permissions or media were changed.
- Local `node scripts/build.mjs` succeeded with 120 localized product routes and five selected media files. After commit `55236ec` was pushed, read-only GETs to both `https://hipe-studio.pages.dev/` and `https://www.hipestudio.abrdns.com/` returned 200 for the Indie and Digital Download pages; the revised Lite/Pro wording, Python/SQLite copy and n8n itch CTA are live. A visual browser acceptance remains blocked because Codex IAB is unavailable. The portfolio remains open; do not mark DONE.

## X demo CTA follow-up — 15 December 2026

- The demo-only Shop Profit post is visible in the authenticated `@HipeStudioWorks` profile timeline: https://x.com/HipeStudioWorks/status/2132856410258252094.
- Opening its shortened CTA loaded `https://www.hipestudio.abrdns.com/products/shop-profit-calculator/?utm_source=x&utm_medium=organic_social&utm_campaign=shop_profit_calculator&utm_content=x_local_demo#demo`. The canonical page rendered the in-page demo and local-only disclosure; the displayed sample matched the post: $118.00 contribution profit, 47.2% margin, break-even at 2 units. The page still labels Lite delivery as under review and has no external store button.
- `SITE_URL=https://www.hipestudio.abrdns.com npm run verify:ci` passed in PowerShell: 46/46 tests, 120 localized product routes, output validation and HTTP smoke across routes, five selected media files, sitemap and localized 404s.
- This was a read-only website production check after the social post. No website source, `dist/` deployment, DNS, store listing or buyer package changed. X showed graduated-access messaging after sending; anonymous post visibility was not tested.

## Digital Download media status deployment — 15 December 2026

- Commit `c2f0054f81f716a0f812a70cbe71f94f5163770b` adds media review to Digital Download Starter Kit's status. The page still describes the actual Python/SQLite package and distinguishes the illustrative order diagram from the deliverable.
- Local build completed with 120 localized product routes and five selected media files. Direct Upload used Wrangler `4.173.1` with `dist/`, project `hipe-studio`, production branch `master`, and commit hash `c2f0054f81f716a0f812a70cbe71f94f5163770b`. Deployment URL: https://7cd55433.hipe-studio.pages.dev/.
- Read-only GETs to the deployment URL and `https://www.hipestudio.abrdns.com/products/digital-download-starter/` returned 200 and rendered “Delivery package and media are under review,” the Python/SQLite description, Python 3.12 requirement and unverified integrations disclosure.
- Wrangler warned that `wrangler.jsonc` lacks `pages_build_output_dir`; it ignored that configuration and successfully uploaded the explicit `dist/` directory. No DNS, store listing, sale package, media or buyer entitlement was changed. No full test suite or visual browser review was run for this copy update.

## Lite delivery and operations media status — 15 December 2026

- Updated Shop Profit Calculator, Product Image Batch Kit, Product Listing AI Playbook and Indie Launch Directory to show both open gates: Lite delivery and product operations media. English and the eight additional locale dictionaries use the same combined status.
- The 44-entry media manifest contains five approved files: one Hipe Studio logo, one Shop Profit Lite image and three Budget workbook images. None is an operations video. The other 39 assets remain blocked from public output because their current package identity, tier, usage scope, or review is unresolved; several are static/CLI previews rather than real operation recordings.
- Also checked the per-SKU `distribution/*/media/clip.mp4` campaign files in Niche Forge. Those clips are promotional graphics and some retain stale or uninitialized captures; they are not accepted product-operation recordings and are not safe substitutes for the required action demos.
- Kept the strict public media selector and all six local candidate routes private. No unapproved media was copied to `dist/`. Shop Profit keeps its approved Lite image; it does not yet have an approved Lite operations video. Product Image Batch Kit, Playbook and Indie currently have no approved public product media.
- Hardened `scripts/build.mjs` to verify every selected public media file against its manifest SHA-256 before clearing the previous `dist/`. A one-time audit matched all 44 source files to their manifest hashes; the build then completed with 120 routes and five approved media files.
- Commit `8f2b26300b0c4253dfea7b7cd007989bc5fa48b9` was pushed to `master`. Build generated 120 localized product routes and five selected media files; the four affected English and Vietnamese routes include the new status.
- Follow-up commit `00c58aa` adds the media hash preflight and was pushed to `master`. It changes build validation without changing deployed page output; the verified static output did not need another upload.
- Wrangler `4.173.1` Direct Upload to Pages project `hipe-studio`, production branch `master`, completed at https://18fbdac9.hipe-studio.pages.dev/ using explicit `dist/`. It warned that `wrangler.jsonc` lacks `pages_build_output_dir` and ignored that config for this upload.
- Query-busted GET checks to the deployment URL and canonical `www` domain returned HTTP 200 for all four product pages; each rendered the combined English status and no marketplace CTA. Local build/output checks passed; the full test suite and visual browser review were not run. The Codex IAB remains unavailable.
- No marketplace listings, media, buyer packages, entitlements, prices, DNS or certificates changed. Candidate media and operations video gates remain open; do not mark the portfolio DONE.

## Budget and ReelDay media status — 15 December 2026

- Budget RC5 has three approved workbook screenshots but no approved operations video. ReelDay's workflow diagram is illustrative; the audition sheet remains review-only and rights-pending, and no approved operations media is available.
- Updated both public product badges in all 10 locales: Budget says its review copy has no operations video; ReelDay says operations media is pending review. ReelDay retains its local-application badge style.
- Commit `8208c5f` was pushed to `master`. `node scripts/build.mjs` completed with 120 localized product routes and five selected media files. Static checks confirmed the two localized badges across all 10 locale outputs.
- Wrangler `4.173.1` Direct Upload to Pages project `hipe-studio`, production branch `master`, completed for source `8208c5f`. Latest deployment URL: https://1f8fce9d.hipe-studio.pages.dev/. Read-only query-busted GETs to that deployment and `https://www.hipestudio.abrdns.com/vi/products/irregular-income-budget-2027/` and `/vi/products/reelday-studio/` returned HTTP 200 with the expected Vietnamese status badges.
- Wrangler warned that `wrangler.jsonc` lacks `pages_build_output_dir` and ignored that config for the explicit `dist/` upload. Codex IAB remains unavailable, so visual browser acceptance is blocked. No seller listings or product packages were edited. Both products remain open until approved operational media and the remaining release gates are complete.
