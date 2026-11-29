LINDCINE V50.20 — repetition spacing and thumbnail crop

Changes from V50.19:
- Tile posters are enlarged by 5% (scale 1.05) to crop away thin baked-in black edges while keeping the tile's declared aspect ratio.
- Demokrativerkstaden is deferred to the end of the first 16:9 project cycle, separating it in assignment order from the prioritized Demokrati Pågår project.
- All existing project sources, thumbnail assets, aspect ratios, showreel, and priority rules are retained.

Install:
Upload the included files to the root of the GitHub repository and replace matching files.
The local Höstprommis MP4 is not bundled if it was previously stored separately; retain that existing file in the repository.

Validation:
JavaScript syntax checked with node --check. The final visual placement and black-edge crop should be checked on the published page.
