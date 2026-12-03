LINDCINE V51 — NO NEAR-REPEATS + PRIORITY FILMS AROUND THE SHOWREEL

What changed (script.js only)
1. One assignment for the whole wall. Previously the three loop copies each got their own random
   clip assignment, so thumbnails "popped" when the endless scroll wrapped around. All copies are
   now identical, so the loop is seamless.
2. Distances are measured around the loop (the end of the wall counts as next to its start).
3. Every clip is placed once before any clip is reused. Extra tiles are shared out evenly per aspect
   ratio, with leftovers going to the priority films first.
4. Copies of the same clip are spread as evenly as possible around the whole wall (simulated
   annealing, 120 000 swaps), with a strong penalty for two copies within one screen width.
   Related clips (Demokrati Pågår/Demokrativerkstaden, the two Spritfabriken films) are kept apart too.
5. Priority films (1 Beauty of Golf, 2 Skin, 3 Vattenfall, 4 Skånetrafiken, 5 Demokrati Pågår,
   6 Picadeli, 7 Unibet, 8 Airforestry, 9 Kolmården) get the best tiles on the first screen around
   the showreel – in the top and bottom rows as well, not only beside it. If a random layout cannot
   fit them all, up to 24 layouts are tried and the best one is used.
6. Square (1:1) tiles are made ~40 % rarer, because there are only 4 square films.
7. Removed the Höstprommis-specific sizing hack in the tile builder (all tiles use the same ratio logic).

Measured in headless Chromium (1920x1080), 8 random layouts each:
- Same clip closest-copy distance: before 5-7 svh (neighbouring tiles), after 120-165 svh.
- 16:9 clips: two copies on one screen in 0-3 % of scroll positions; 1:1: 0 %.
- Loop copies identical: before NO, after YES.

Install: upload all files to the repository root, replace matching files.
Airforestry is treated as 16:9 (its thumbnail is 16:9) – please confirm the video itself is 16:9.
