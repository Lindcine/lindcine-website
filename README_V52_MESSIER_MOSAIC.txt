LINDCINE V52 — MORE VARIED MOSAIC, SHORTER SEAMS, LESS CLUSTERING (script.js only; builds on V51)

- Layout candidates are scored: 28 candidate layouts are generated and ranked by (a) longest straight
  vertical seam, (b) longest straight horizontal seam (the two band lines at the top/bottom of the
  middle row are excluded), (c) clustering of small tiles in one screen. The best 8 are kept and the
  priority films are fitted into the first one that works around the showreel.
- Hero tiles: roughly one middle-band block in six is now a single large tile (full band height).
- Tiny tiles are avoided (minimum tile height 12.5 svh instead of 10.5, max 4 tiles per cluster).
- Vertical seam limit tightened (49.5 svh instead of 55 svh across layers).
- Tile sizes keep their exact aspect ratios and fill the wall exactly: no new gaps (checked by sampling).

Measured over 6 random layouts (headless Chromium, 1920x1080), before -> after:
- tiles: ~275 -> ~210 (bigger tiles on average)
- small tiles (<650 svh^2): ~105 -> ~70
- longest non-band horizontal seam: 90-260 svh -> 85-91 svh
- longest vertical seam: 48-55 svh -> 48 svh
- same-clip closest copy: still > 150 svh; two copies on one screen: 0-1 % of positions

Known limit: the wall is built from three rows, so the two lines between the rows remain.
Install: upload all files to the repository root and replace matching files.
