LINDCINE V104 — based on V103.
- Overlap now appears across the whole wall: ~1/3 of ordinary tiles are drawn 8-16% larger (centred), random stacking order, i.e. ~4-8% overlap. Tiles within ~135svh of the showreel centre are never overlapped. Values are stored in the plan/layout cache.
- Hover / playing no longer raises a tile above the ones overlapping it; it plays in place, clipped as it looks.
- Layout cache key v6, ?v=104. Existing visitors get a new wall once.
- Tuning: in assignOverlaps(): rand() < .32 = share of tiles, 1.08 + rand()*.08 = enlargement, dist > 135 = showreel safe zone.


V105 — LOGO REFINEMENTS
- Unjo uses the supplied complete black/cyan symbol and wordmark, cleanly extracted.
- Envigas and Picadeli use the latest supplied logo artwork with crisp, high-resolution edges.
- KTH has a much broader, softer white glow behind the complete complex mark.
- Demokrativerkstaden logo is slightly smaller with a broad, feathered white lift.
- Amazon marks have a subtle, broad white lift for dark thumbnails.
- Glow sits behind logo shapes; no contour-following outline.
