LINDCINE V49 — RESTORED ORGANIC MOSAIC

This build restores the original V38 organic horizontal-wall layout engine,
rather than continuing the V45–V48 fixed three-column/four-row panel geometry.

Layout architecture retained from V38:
- Continuous horizontal film wall with three identical runs for seamless looping.
- 26svh top band, 48svh middle band, 26svh bottom band.
- Organic nested tile groups with varied row/column subdivisions.
- Three stair-stepped information islands integrated into the middle band.
- Showreel integrated as a single 2.35:1 tile in the middle band.
- About, Right Now and Contact remain embedded islands with image backgrounds.
- No full-height black centre column and no separate giant section panels.

Current project data:
- V47 project catalogue retained, including local Höstprommis and Mediaflow stream.
- All project presentation frames normalized to 16:9, 2.35:1, 4:3 or 1:1.
- Original source media is cropped with object-fit:cover, never stretched.
- Local MP4 and Mediaflow HLS playback support retained from V47.
- YouTube/Vimeo previews, modal player, hover notes, dimming, navigation,
  horizontal wheel/drag scrolling and infinite loop retained.

QA performed:
- JavaScript syntax check with Node.
- Catalogue checks for duplicate IDs, missing video URLs and unsupported ratios.
- Source geometry uses the original V38 26/48/26 composition, not V47's
  fixed 50svh panels.
- External video providers and thumbnail endpoints still require network access.

V49.1 BACKGROUND FIX:
- Applied each section image directly to the .info-backdrop element rather
  than depending on a ::before pseudo-element.
- Used relative ./assets/ URLs for GitHub Pages/subdirectory compatibility.
- Kept section-specific crop positions and a restrained dark gradient.
- Verified all three image assets are present in the package.

V49.2 BACKGROUND RENDERER FIX:
- Background URLs are now assigned inline by the island renderer, not only
  through stylesheet selectors. This avoids selector/stylesheet cascade issues.
- Each background has its own crop position and a restrained gradient.
- All three source images remain in assets/ and are referenced by relative paths.


V49.3 — MOSAIC / INFORMATION PANEL / SQUARE LOCAL VIDEO FIX
- Restored the information-panel content to absolute positioning inside each
  210svh island. A later V49.2 CSS rule had changed .info-copy to position:relative,
  overriding the intended layout and causing the Right Now/About/Contact text
  to disappear from the intended position.
- Background images are applied directly to the correct island backdrop layers
  with section-specific crop positions and a dark readability gradient.
- Höstprommis is pinned to the first 1:1 mosaic slot. Its source project ratio,
  square poster (1080x1080), and MP4 stream (1080x1080, SAR 1:1) are verified.
- Local project playback modal is explicitly 1:1, with the native video kept
  inside the square frame using object-fit:contain.
- The local hover preview continues to fill its square tile.
- Project catalogue pools verified: 1:1=Höstprommis, 16:9=18 projects,
  2.35:1=5 projects, 4:3=2 projects.
- JavaScript syntax check passed; deterministic picker test confirms the first
  and subsequent square tile slots resolve to Höstprommis.


V49.4 — REAL BACKGROUND IMAGES AND EXPLICIT SQUARE TILE
- Replaced pseudo-element-only island backgrounds with real <img> elements
  inside each island backdrop. The three bundled background files are present
  and referenced by relative HTML image paths.
- Restored a defined image/shade/content stacking order so text remains legible
  over the background photographs.
- Höstprommis retains ratio:"1", and its poster and MP4 are both confirmed 1:1
  at 1080x1080 with sample aspect ratio 1:1.
- Added a dedicated hostprommis-tile class and explicit square styling.
- Local project modal and video element are constrained to a 1:1 frame.
- JavaScript syntax passed Node check; bundled asset existence checked.
- A full browser visual test is still required to confirm final rendered layout.


V49.4.1 — FINAL FOLLOW-UP: EXPLICIT SQUARE GEOMETRY
- Höstprommis is now sized explicitly as a square flex item in both nested
  organic mosaic rows/columns and the fixed-height island rows. The square
  frame is not left to poster cropping or an inferred flex ratio.
- Its poster and MP4 are both native 1080x1080 (1:1).
- Island background photographs are real img elements inside each island's
  backdrop, with a separate dark shade layer and text above the image.
- The About, Right Now and Contact background files are included in assets/.
- JavaScript syntax check passed. All required media files were checked.


V49.4.2 — GITHUB ROOT-PATH FIX
IMPORTANT: The current GitHub repository screenshot shows all media files
directly in the repository root, alongside index.html, script.js and style.css.
There is no assets/ directory. Therefore all media URLs have been changed to
root-level relative paths:
- about-bg.webp, rightnow-bg.webp, contact-bg.webp
- hostprommis.mp4, hostprommis-poster.jpg

Deploy by uploading the CONTENTS of this ZIP directly into the repository root,
overwriting index.html, script.js and style.css. Keep the five media files in
the same root directory as those three code files. Do not create an assets
folder for this build.


DEPLOYMENT STRUCTURE FOR THIS ZIP:
Upload all files directly into the GitHub repository root. This ZIP intentionally
contains no assets/ subfolder: the five media files sit beside index.html,
script.js and style.css, matching the repository layout shown in the user's
screenshot. Replace the existing files when GitHub asks.


V49.5 — REMOVE DOUBLE BACKDROPS + ONE SQUARE HÖSTPROMMIS
- Removed every legacy CSS background-image URL for About, Right Now and
  Contact. Each section now has exactly one image source: its
  .section-background HTML img element.
- Disabled old pseudo-element image layers and duplicate background images.
- Removed the custom square sizing branches from nodeHTML/exact(); all tile
  dimensions now follow the organic mosaic's own ratio geometry. Höstprommis
  has declared ratio 1 and therefore receives a true square slot.
- There is only one native 1:1 project in the catalogue: Höstprommis.
  It is now assigned once to the first square slot; subsequent 1:1 slots
  remain neutral placeholders rather than repeating the same clip.
- Local modal frame explicitly uses equal width and height, 1:1 aspect ratio.
- The MP4 stream is confirmed 1080x1080 with sample/display aspect 1:1.
- CSS contains no remaining background-image URL declarations; JavaScript
  syntax check passed.


V49.6 — APPROVED RIGHT NOW / WIDER ABOUT + CONTACT / LOCAL HÖSTPROMMIS
- Right Now background file and framing are unchanged.
- About background has been reframed as a 2.8:1 panorama using the complete
  original still: more of the camera rig is visible instead of the tighter crop.
- Contact background has been reframed as a 2.8:1 panorama using the complete
  original still: the top of Lucas's head is now included in the visible frame.
- Both panoramas are flattened single image assets; no duplicate CSS image
  layers have been reintroduced.
- Restored the Höstprommis local MP4 tile geometry and project assignment
  from the known-good V49.4.2 implementation.
- Removed the unwanted YouTube Shorts project XDRftVQ9QGM from the catalogue.
- The uploaded local asset hostprommis.mp4 and its poster remain in the root.
- Right Now asset rightnow-bg.webp is preserved unchanged.
- JavaScript syntax check passed.


V49.7 — FULL-BLEED BACKGROUNDS / CONTACT HEADROOM
- About and Contact backgrounds are now direct full-bleed crops from their
  original photographs, filling the entire island surface edge-to-edge.
- Removed the blurred side extension and all feathered/fading image treatment.
- The photograph itself remains at full opacity. A restrained dark overlay
  is applied only on the text side to preserve text readability.
- Contact uses a top-aligned source crop, leaving more headroom above the crew.
- Right Now background and framing remain unchanged.
- Local Höstprommis MP4 and poster remain unchanged.
- The unwanted YouTube Shorts project remains removed.
- JavaScript syntax check passed.


V49.8 — FRAMING NUDGE
- Contact background: source crop shifted down 38px (content moves upward),
  reducing headroom slightly.
- About background: source crop shifted down 135px (content moves upward),
  to include Lucas's full face and more of the ARRI Amira camera body.
- Both images remain edge-to-edge, full-opacity photographs with no fade.
- The text-side dark readability overlay remains separate from the image.
- Right Now background, local Höstprommis MP4/poster, and removed YouTube
  project state are unchanged from V49.7.


V49.9 — GLOBAL OPACITY + TEXT-SIDE FEATHER
- All section background photographs are now 75% opacity (25% reduction).
- A separate 25% black veil is applied behind the text area on image sections.
- The veil uses a 100px blur/feather for a broad soft transition.
- Image geometry, full-bleed coverage, framing, and the local square Höstprommis
  implementation are unchanged.


V50.0 — FINER MOSAIC
- Increased nested subdivision depth in the moving mosaic, creating smaller clip tiles.
- Outer top/bottom bands now favor 3–4 tiles across each block.
- Minimum tile geometry is 9svh high / 16svh wide, while preserving the exact
  declared 16:9, 2.35:1, 1:1 and 4:3 aspect ratios.
- The flex-tree layout still packs edge-to-edge: no gutters or intentional gaps.
- Showreel dimensions and all three large About / Right Now / Contact islands
  remain unchanged. Their background photographs and framing are untouched.
- Höstprommis remains a square tile with the local MP4.


V50.1 — GLOBAL HOVER DIM
- When a clip is active on hover, all three large image-backed information
  islands (About, Right Now and Contact) dim along with the surrounding tiles.
- The active clip remains exempt from the existing tile-dimming rule.
- The dim transition uses the same slow 1.8s transition as the mosaic tiles.
