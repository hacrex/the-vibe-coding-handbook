# Publish The Vibe Coding Handbook

Every push to main triggers the existing Vercel integration. Edit a numbered README.md and push. Vercel regenerates and publishes dist/ automatically. GitHub Actions validates the build independently. Set optional Google variables in Vercel project settings.

Run **npm run build:static** from the repository root with Node 20 or newer. Publish **dist/** at the root of https://vibingcode.guide/. This is static hosting. No application server, login or database is required. The build replaces its own generated dist directory. Keep custom source files elsewhere.

For local reading, extract the deployment ZIP and run `python3 -m http.server 8080 --bind 127.0.0.1` inside the extracted directory. Open http://127.0.0.1:8080/. Reading and quizzes work without internet. Fonts and the GitHub star count may be unavailable. Diagrams show their source when Mermaid cannot load. This release does not cache the live site for later visits.

## Publishing lessons

Edit the numbered lesson README files and the curriculum in README.md. Run the build after edits. The template is scripts/lesson.template.html and the original Markdown renderer now lives in scripts/render-lesson.js. The build emits learn-00-introduction.html and its peers, preserving local progress keys. Generated lesson HTML is ignored by Git. Vercel regenerates data.js, feed.xml and sitemap.xml even when editing directly on GitHub. Always build before publishing. Use a full Git checkout for stable feed dates.

Legacy lesson.html?path=00-introduction links use a JavaScript redirect. On hosts with query-aware permanent redirects, prefer server redirects for known slugs. Browser progress belongs to the original domain. Offer export there before switching and import on the new domain.

## Optional Google services

All three settings are public build variables. Leave them unset for a tracker-free release. Never put account credentials in the build.

| Variable | Effect |
| --- | --- |
| GOOGLE_SITE_VERIFICATION | Adds the Search Console HTML token to published pages. Supply only the content value. |
| GA4_ID | Makes a GA4 measurement ID available to the analytics consent hook. |
| ADSENSE_CLIENT | Accepts ca-pub- followed by 16 digits. Generates the publisher meta tag and ads.txt for a direct Google publisher. |

1. Connect the domain to your static host and verify HTTPS. Verify a Domain property in Search Console by DNS, or use the HTML token for a URL-prefix property. Submit https://vibingcode.guide/sitemap.xml and inspect an individual lesson.
2. Publish accurate privacy and cookie disclosures. Configure a consent manager appropriate to your visitors and Google's requirements, including a Google-certified CMP where required. This project does not provide a CMP.
3. After the applicable permissions are granted, call `window.handbookGoogle?.analytics()` for GA4 and independently `window.handbookGoogle?.advertising()` for AdSense. Connect these to your consent manager on each page, including returning visits. On withdrawal, update consent through the manager, clear applicable identifiers and reload without calling revoked hooks. IDs alone never start those scripts.
4. Verify denied and granted states in browser network tools. Check GA4 Realtime, request AdSense review and configure Auto ads in AdSense if desired. Keep ads clear of navigation, quizzes and copy buttons. Exclude sensitive URL parameters from analytics. Rebuild the site when IDs change.

## Checks

Run npm ci, npm run check, npx playwright install chromium and npm run test:browser. Set CHROMIUM_PATH to use an installed Chromium. Test the deployed sitemap, RSS, legacy redirect and a direct lesson URL after publishing.
