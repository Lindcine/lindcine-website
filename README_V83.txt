LINDCINE V83 — based on V82.
- Brand-logo fades and info-section atmosphere now only animate while on/near screen (idle CPU ~99% lower).
- The finished wall layout is cached per browser (localStorage key lindcine-layout-cache-v1); repeat visits start ~1s faster. Same wall as before.
- Cache-busting bumped to ?v=83 (also invalidates the layout cache). Bump it on every deploy.
- Removed unused tele2-zeam-logo-transparent.png from the package.
