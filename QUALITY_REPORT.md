# Website quality pass — November 30, 2026

## Changes

The Reverse Hind Lick is now the featured first Gibli Nibits release on the home and releases pages, using only the supplied artwork. Three optimized WebP sizes retain the full composition. No date, audio URL, streaming destination, biography, social account, or mailing list has been invented.

The original vintage editorial palette, Impact/Georgia/Arial typography, G mark, textured surfaces, and comedy persona are retained. The title's explicit `wbr` is removed. Its size now follows its own container through `cqi`, with zero-minimum grid tracks and a nonwrapping heading. Body/hero overflow masking is removed; decorative overflow and card shadows are bounded. The artist name remains visible in the mobile header. Mobile section spacing and card minimum heights are reduced.

Navigation, button, label, and footer text is enlarged. Shared navigation labels, marks, and footers are consistent across content and legacy fallback pages. The bottom dock duplicated the header/footer links and occupied 46 pixels, so it is removed. Release-alert CTAs are replaced with honest release/contact links.

Navigation now supports keyboard operation, Escape focus restoration, outside-click/focus dismissal, responsive breakpoint resets, and focus on same-page section destinations. Every page has a skip link. Native navigation and form validation work without JavaScript; navigation also recovers if the script download fails. Early progressive-enhancement detection prevents the mobile menu from shifting the layout during load.

The existing Formspree action is preserved. Required email/message fields have native validation, a whitespace-message check, pending/disabled-button state, live status announcements, success reset, error recovery that preserves input, and a 20-second timeout that explicitly reports uncertain delivery. Contact-data disclosure identifies Formspree. No actual form submissions were sent.

Canonical URLs, descriptions, Open Graph fields, artwork metadata, and Twitter cards are standardized. The existing MusicGroup JSON-LD remains factual. The existing Gibli Nibits favicon is retained. `robots.txt` points to the sitemap; placeholder/redirect pages remain `noindex` and outside it. CSS and JavaScript versions are bumped to `20261130-2`. The legacy press path now leads to Gibli Nibits contact instead of another artist's press destination. Unused inherited assets are inventoried in README and retained to preserve source content.

## Executed verification

- Playwright Chromium: six pages at 320, 375, 390, 768, 1024, 1440, and 1920 pixels; 42 full-page screenshots captured and inspected directly and through contact sheets. Legacy redirect fallback layouts were inspected with only their meta refresh suppressed.
- All 42 layouts: no document/element horizontal overflow, broken images, console errors, or failed resource requests. The home title remains one line and fits its container.
- Additional home widths: 280, 360, 621, 919, 920, 921, 1100, and 1101 pixels; no horizontal overflow. A 390-pixel viewport with 200% root font scaling also stays within the viewport.
- Axe WCAG 2 A/AA, WCAG 2.1 A/AA, and best-practice checks: all six pages at 390 and 1440 pixels; zero violations in 12 scans. Automated contrast review cannot determine the shadowed display headings; their foreground/background contrast was manually calculated at 13.62:1 on charcoal and 9.12:1 on muted red.
- Keyboard skip link, menu tab order, Escape/focus restoration, outside-click closure, same-page target focus (including the canonical root URL), and breakpoint reset: passed.
- Intercepted form cases: empty fields, malformed email, whitespace message, pending state, success/reset, HTTP 422, offline failure, and timeout: passed. Failure states retain input and re-enable submission.
- JavaScript disabled: mobile navigation and native required validation passed. A native POST was intercepted and a simulated receipt rendered successfully. A failed JavaScript download also restores usable navigation. No real messages were sent.
- Static audit: 139 link, fragment, form-action, image/srcset, stylesheet, script, canonical, and OG-image references checked; zero missing local references. JSON-LD parses as JSON and sitemap parses as XML. Each page has one H1 and unique IDs.
- External read-only checks: professional services and Formspree privacy policy return HTTP 200. Formspree's form action returns HTTP 405 to GET, as expected for a POST endpoint; this does not verify delivery or account ownership.
- Lighthouse local home page: mobile 100/100/100/100; desktop 100/100/100/100 (performance/accessibility/best practices/SEO). The mobile menu layout-shift issue found during the audit was fixed; the final mobile cumulative layout shift is 0.
- JavaScript syntax check and `git diff --check`: passed. Complete source diff and optimized artwork reviewed before commit.

## Deployment configuration and limits

GitHub Pages publishes the root of `main`; `CNAME` is `giblinibits.com`. The domain resolves to GitHub Pages IPs, www resolves through `himbob.github.io`, HTTPS is enforced, and the certificate is approved for apex and www. Read-only checks confirm HTTP and www redirect to the HTTPS apex.

The exact post-push build and public content are checked separately after publication. GitHub Pages controls production compression/cache lifetimes; the local Python preview does not emulate these headers. Automated accessibility checks are supplemented by visual and keyboard inspection, but this is not a screen-reader certification or a cross-browser/device-lab test. Live Formspree delivery and ownership remain unverified because a real submission was not authorized. Listening links can be added when supplied.

## Official artist branding correction

The official artist name is **Gibli Nibits**, exactly two words. Updated every active page, heading, navigation/footer brand, page title, metadata description/site name, JSON-LD artist name, accessibility label, form subject, copyright notice, and README. The existing domain, repository name, exact title The Reverse Hind Lick, and January 1, 2027 coming-soon date are preserved. No audio, streaming links, or social accounts have been added. Ambiguous release-preview buttons now lead to release details with factual labels.

The release cover is unchanged following the user's instruction. `og.png` is now a separate 1200×630 sharing card, composed from an editable HTML layout and the existing supplied portrait artwork with `object-fit: contain`; both characters are shown in full without stretching or cropping. Open Graph image dimensions/type/alt text and a new image query version match this asset. Shared asset version: `20261130-2`.

Re-executed 42 page/viewport combinations and 12 axe scans: no layout problems, broken images, browser exceptions, failed resource requests, or accessibility violations. Keyboard/mobile navigation, skip link, validation, simulated form states, no-JavaScript fallback, breakpoint sweep and 200% root-font check passed again. Final targeted checks additionally verified the exact two-word artist spelling, distinct visual word spacing, a single-line hero at all seven requested widths, preserved date/domain, contact subject, and sharing metadata. No real form submissions were sent. The source scan found no incorrect artist spelling outside the intentionally unchanged domain/repository name. Static audit: 140 references, zero errors.
