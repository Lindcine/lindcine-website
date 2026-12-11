LINDCINE V102 — based on V101 (The Grid).
- Start-up: wall gradient positions are now measured in one pass instead of forcing a layout per tile (biggest single start-up cost on phones).
- Nav ring: aria-current only touched when the highlighted item changes.
- All logo PNGs converted to lossless WebP (about 1.1 MB lighter, pixel-identical); adelis-equity logo stays PNG because WebP was larger.
- og.jpg restored (index.html references it for link previews; it was missing from V101).
- Cache-busting bumped to ?v=102 (also invalidates the saved-layout cache).
