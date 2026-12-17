# Launch status and remaining work (Rēcoup site)

A plain checklist that survives session resets. This is the static marketing
site for the Rēcoup iOS app, and since Catalog v19 it is also app
infrastructure: the app downloads `/catalog/v1.json` about once a day, so site
uptime now matters beyond marketing.

## Status: LAUNCHED, iris redesign live (December 2026)

Rēcoup is live on the App Store (United States only, iPhone, iOS 16.4 and up),
linked as https://apps.apple.com/us/app/id6789943575 (the id-only form). The
site runs the iris redesign: hand-lettered Rēcoup wordmark, EB Garamond display
accents, a procedurally drawn iris engraving (public/iris.js, drawn at page
load, inverted for dark mode), an interactive fee picker, a scroll-pinned
three-step story, and a carousel of real build 30 captures served as
responsive webp. All color pairs measure WCAG AA or better in both themes
(weakest 5.86:1). Calls to action are text links, not Apple's badge, so no
Apple trademark line is required.

## Decisions on record

- The fee picker and closing art use real issuer card images (Amex specimen
  art, Delta, both Sapphires). Industry precedent exists (CardPointers,
  MaxRewards), but it is the one element a trademark letter could target. The
  fallback is the per-card flower engravings. Keep or swap is John's call.
- The old PNG-only image rule is retired: screenshots ship as responsive webp.
  The 1320x2868 PNG masters stay in public/screens/ with MANIFEST.md as the
  source of record for the webp derivatives.
- The email signup is gone sitewide (launched mode). The privacy policy says
  plainly that the site has no forms.

## Still to do

- iPhone Duo preview: the gallery has a hidden Duo mode (render(duo) in
  public/story-retina.js) that composes two screens side by side, captioned as
  layout studies. It stays hidden until dedicated Duo captures come from the
  iOS side. Light and dark preview renders of the hidden mode were generated
  2026-12-17 for John.
- Source of record drift: production (this repo) is now ahead of
  jmd-projects/recoup-site, which still holds the pre-iris design. Decide
  whether to mirror back or declare this repo the only source.
- Shelf life: the build 30 captures say "November" and "14 days left".
  Recapture when that reads stale (notes in the app repo at
  design/site/README-screens.md).

## Verified on 2026-12-17 (no action needed)

- No em or en dashes anywhere in rendered HTML (titles and the gallery counter
  were the last holdouts, fixed in the iris polish pass).
- Privacy policy matches reality: daily catalog download and the "Ask for it"
  mail draft are disclosed; the stale signup-form paragraph is gone; effective
  date December 17, 2026.
- The availability note ("For iPhone, on the U.S. App Store.") is back under
  the closing call to action.
- og.png is the iris brand (wordmark, Garamond headline, procedural iris),
  1200x630.
- The 404 page matches the iris design and the old Base/global/component layer
  is deleted. story-viewport.js (unused) is deleted; story-retina.js is the
  live script.

## Where this lives

Production repo: jmilly71/recoup-site, branch main, deployed by Cloudflare on
push. The jmd-projects container repo holds the pre-iris history on branch
claude/recoup-landing-site-eymgeh (PR #11).
