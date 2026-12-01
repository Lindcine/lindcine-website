LINDCINE V50.32 — KTH Oscar + Nykvarns Kommun overlays

Changes:
- KTH, Oscar (YouTube XnGmN8iuQmk): added the KTH Vetenskap och Konst seal as a transparent white overlay on top of the existing live YouTube thumbnail. The base thumbnail source and video URL remain unchanged.
- Project 03 (Mediaflow 03LEWFM2AD): added a transparent Nykvarns Kommun logo overlay on top of the existing project03-poster.jpg thumbnail. The base poster, video URL and ratio remain unchanged.
- Both logo files are stored in the repository root alongside index.html, style.css and script.js.

Validation:
- JavaScript syntax checked with node --check.
- Overlay references and image assets verified in package.
- The Mediaflow composite preview was inspected. KTH Oscar uses its existing remote YouTube thumbnail at runtime, so the exact live composition depends on that source image.
