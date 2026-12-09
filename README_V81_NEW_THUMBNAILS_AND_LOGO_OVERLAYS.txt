LINDCINE — VERSION 81: NEW CLEAN THUMBNAILS + BRAND OVERLAYS

Based on V80 (ALL LOGOS IDENTICAL FADE CYCLE). The layout, stable mosaic
seed behavior, project IDs, video URLs, tile geometry, showreel, and all
previous brand overlay artwork/sizing are retained unless noted below.

NEW / UPDATED THUMBNAILS
- Airforestry: updated from the newly supplied clean still. The small Tele2
  wordmark was extracted as a separate transparent overlay and removed from
  the still.
- Tele2 Zeam: replaced with the newly supplied clean still without a baked-in
  wordmark; uses the same separate Tele2 overlay as Airforestry.
- ZlideOn: updated still with the name/title plate removed and burned-in
  subtitles reduced by inpainting; uses a separate ZlideOn logo overlay.
- Adelis Equity: updated still with burned-in subtitles reduced by inpainting;
  uses a separate Adelis Equity wordmark overlay.

LOGO ANIMATION
- All overlays use the same 19-second opacity-only loop: 2s fade in, 10s
  fully visible, 2s fade out, 5s fully hidden.
- Each overlay has a different animation phase. V81 adds staggered phases for
  Tele2 Zeam, Airforestry, Adelis Equity, and ZlideOn.
- No scale, position, or other animated changes were added.
- Existing behavior remains: a brand overlay is hidden while its tile video
  is active and returns when playback stops.

INSTALL
Replace the contents of the website repository with the files in this archive.
For GitHub Pages / Cloudflare Pages, keep index.html, style.css, script.js and
all image assets together at the repository root, then commit and deploy.
