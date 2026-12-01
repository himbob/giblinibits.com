# Gibli Nibits

Official static website for Gibli Nibits: comedy music and other bad decisions.

## Content and assets

- `index.html`: introduction, premise, featured release, contact form.
- `songs.html`: The Reverse Hind Lick, the first release, using the supplied artwork.
- `song.html`: legacy placeholder, kept `noindex` and excluded from the sitemap.
- `terms.html`: copyright and contact-data information.
- `services.html`: legacy redirect to the existing Aaron Ruddick services page.
- `assets/press.html`: legacy redirect to Gibli Nibits contact, kept `noindex`.
- `assets/css/artist.css` and `assets/js/artist.js`: shared styling and progressive enhancements.
- `assets/img/the-reverse-hind-lick*.webp`: optimized full-frame versions of the supplied artwork; no crop or invented artwork.
- `favicon.png`: existing Gibli Nibits G mark.
- `og.png`: 1200×630 social card using the full existing portrait artwork without cropping or distortion. Editable layout: `scripts/social-card.html`; render at 1200×630 with device scale 1.

The official artist spelling is **Gibli Nibits**, exactly two words. Keep the domain and repository name `giblinibits.com` unchanged. The existing release cover is retained as requested; the social card is a separate asset.

The Reverse Hind Lick is scheduled for January 1, 2027 and is not released yet. The official pre-release destination is https://release.landr.com/059442270625. Use this LANDR page for pre-saves and streaming options as they become available. No social account or subscription service has been supplied. Do not turn contact enquiries into mailing-list subscriptions.

The unused `assets/logos-v-1/`, `assets/logos-v-2/`, `assets/img/logo_primary_black.png`, root `Logotype 1024 .svg`, `pictures/`, `assets/MiniTime.mp4`, and `assets/NewSongDemo.mov` are inherited archives. They are not referenced by the active website. They remain to preserve existing source content; do not use them as Gibli Nibits branding. The old Aaron update notes are historical, not current site instructions.

## Preview and verification

No build step or production dependencies are required:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Browser verification should include widths 320, 375, 390, 768, 1024, 1440 and 1920, keyboard navigation, no-JavaScript navigation, native validation, and axe/Lighthouse where available. Test form submission with intercepted responses only; do not send real messages without permission.

The Formspree action is the existing `https://formspree.io/f/xnjbbyaa`. JavaScript adds pending, success, server/network failure, and 20-second timeout states while retaining a native HTML POST fallback. Successful delivery and endpoint ownership require a separately authorized real submission or Formspree account inspection.

## Deployment

GitHub Pages publishes the root of `main` to `https://giblinibits.com/`; `CNAME` retains the custom domain. No new hosting provider is required. Update shared CSS/JS query versions on every changed deployment. Keep canonical/OG URLs on the Gibli Nibits domain and `sitemap.xml` limited to indexable pages; `robots.txt` allows crawlers to read the `noindex` directives on legacy pages.

This site originated from Matthew Waldron's musicWebTemplate. The original MIT [LICENSE](LICENSE) is retained.
