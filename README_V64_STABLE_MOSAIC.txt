LINDCINE V64 — STABLE MOSAIC

Based on V63. No project assets, project ordering rules, thumbnail mappings,
logo animations, or playback behavior were changed.

Change:
- The mosaic's pseudo-random seed is now saved in browser localStorage.
- Refreshing the page in the same browser keeps the same generated mosaic.
- A new layout is generated only when explicitly requested.

To deliberately generate a new mosaic:
- Open the site with ?newmosaic=1 appended to the URL.
- The site generates a new layout, saves its seed, and removes the query
  parameter from the address bar.
- Refreshing afterwards keeps that newly selected layout.

Notes:
- The saved seed is local to each browser/device; it is not synchronized
  between devices or browsers.
- If localStorage is unavailable or cleared, a new layout seed is generated.
- To intentionally reset the saved layout algorithm/version in a future
  release, increment LAYOUT_STORAGE_KEY in script.js (e.g. v1 to v2).
