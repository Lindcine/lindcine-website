LINDCINE V50.14 — FULL CATALOGUE + MOSAIC REFINEMENT

New project added:
- GRADED V1 (Cloudinary MP4) — 16:9
- Video: https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4
- Poster: Cloudinary-generated frame thumbnail (so_auto, JPG)

Catalogue audit from script.js:
- 34 unique projects total (including the new GRADED V1)
- 25 projects in 16:9
- 5 projects in 2.35:1
- 4 square projects (1:1)
- No 4:3 project is registered; the layout does not generate 4:3 tiles.
- Unique project IDs checked; no duplicates found.

Mosaic refinement:
- Reduced the number of 3–4 tile horizontal runs to shorter 2–3 tile runs.
- Reduced subdivision depth in the middle and outer bands.
- Rejected blocks with more than four leaves or undersized tiles, to avoid clusters of tiny cards.
- Kept each tile tied to its declared aspect ratio and retained the ratio-specific shuffled rotation/repetition logic.
- Preserved the central showreel and the existing info islands/backgrounds.

Installation:
Upload all files in this ZIP to the root of the GitHub repository and replace matching files. Keep unrelated repository files that are not included here.

Validation:
- JavaScript syntax check passed with Node.js.
- Catalogue audit: 34 unique project IDs, ratios as listed above.
- Cloudinary poster URL follows Cloudinary's documented video-frame thumbnail URL pattern. The live remote image and live GitHub Pages playback have not been browser-tested in this environment.
