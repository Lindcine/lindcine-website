LINDCINE V50.15 — UNIQUE-FIRST MOSAIC + YOUR MIND FESTIVAL THUMBNAIL

WHAT CHANGED
- Replaced YourMindFestival_2026-poster.jpg with the user's supplied frame.
- Cropped to 16:9 with no retouching or image enhancement.
- Rebuilt ratio planning so the first 34 tile placements follow the exact catalogue ratio inventory: 25 x 16:9, 5 x 2.35:1, 4 x 1:1.
- Ratio planning now uses one shared sequence in the same order as project assignment. Rejected geometry attempts no longer consume project/ratio positions.
- All 34 currently registered projects appear once in the first 34 assignments before the catalogue cycle repeats.
- Priority projects are placed first in their ratio pools and the middle band is assigned first, so priority titles are placed in the first mosaic segment immediately before the showreel (and continue into the adjacent section if needed).
- Added data-sequence and data-cycle attributes to tiles and a browser-console audit that checks the first cycle for 34 unique project IDs.
- Removed the old one-square-only planning restriction; all four registered square projects can now be placed in the first cycle.

PRIORITY PROJECTS REGISTERED
- The Beauty Of Gold (user said “Golf”; current catalogue title is “Gold”)
- Skin — Short Film
- Vattenfall, Fjärrvärme
- Skånetrafiken
- Demokrati Pågår
- Unibet

MISSING SOURCE
- Picadeli is not present in V50.14 or in the earlier website ZIPs available in this workspace. It has not been invented or added as a broken placeholder. Add it after receiving the exact video URL and aspect ratio.

CATALOGUE AT BUILD TIME
- 34 registered projects: 25 x 16:9, 5 x 2.35:1, 4 x 1:1.
- First 34 geometry slots were tested across 10 generated layouts; each test matched the complete ratio inventory.
- Project assignment simulation verified 34 unique project IDs in the first 34 placements.
- In the generated plans, the first middle segment before the showreel contained 15–23 tile slots; all six registered priority projects were allocated within the first 13 assignments in the tested run, i.e. before the showreel.

VALIDATION
- node --check script.js passed.
- Browser runtime audit is included and logs “LINDCINE first-cycle audit” with catalogue count, first-cycle placement count and unique-project count.
- The actual GitHub Pages deployment and remote video playback have not been live-browser tested here.

INSTALLATION
Upload the ZIP contents to the root of the GitHub repository and replace matching files. Keep unrelated repository files that are not included in this ZIP.
