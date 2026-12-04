/* LINDCINE v26 — organic edge-to-edge horizontal film wall.
   Edit the projects array to add real stills, previews and links. */
const REEL_ID = "994186610";

const projects = [
  {id:"doc",title:"The Beauty of Golf",ratio:"2-31",platform:"vimeo",videoId:"746774915",video:"https://vimeo.com/746774915",image:"https://vumbnail.com/746774915.jpg",note:"Gold, light and the details between.",noteType:"A STUDY IN LIGHT"},
  {id:"commercial",title:"Lukas Graham",ratio:"16-9",platform:"youtube",videoId:"sKuBbALwygs",video:"https://www.youtube.com/watch?v=sKuBbALwygs",image:"https://img.youtube.com/vi/sKuBbALwygs/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/sKuBbALwygs/hqdefault.jpg",note:"A beat, a face, a moment that stays.",noteType:"MUSIC & MOVEMENT"},
  {id:"light",title:"KTH, Oscar",ratio:"16-9",platform:"youtube",videoId:"XnGmN8iuQmk",video:"https://www.youtube.com/watch?v=XnGmN8iuQmk",image:"https://img.youtube.com/vi/XnGmN8iuQmk/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/XnGmN8iuQmk/hqdefault.jpg",note:"An idea begins with a conversation.",noteType:"A PORTRAIT"},
  {id:"people",title:"Lärargalan 2023",ratio:"16-9",platform:"youtube",videoId:"f3GqDRXFZ_Y",video:"https://www.youtube.com/watch?v=f3GqDRXFZ_Y",image:"https://img.youtube.com/vi/f3GqDRXFZ_Y/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/f3GqDRXFZ_Y/hqdefault.jpg",note:"A room full of people making a difference.",noteType:"A NIGHT TO REMEMBER"},
  {id:"wedding",title:"Spritfabriken",ratio:"16-9",platform:"youtube",videoId:"q4J1hM7gOYU",video:"https://www.youtube.com/watch?v=q4J1hM7gOYU",image:"https://img.youtube.com/vi/q4J1hM7gOYU/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/q4J1hM7gOYU/hqdefault.jpg",note:"Character lives in the details.",noteType:"A SENSE OF PLACE"},
  {id:"narrative",title:"Vattenfall, Fjärrvärme",ratio:"16-9",platform:"vimeo",videoId:"772037309",video:"https://vimeo.com/772037309",image:"vattenfall-fjarrvarme-poster.jpg",note:"Energy, just beneath the surface.",noteType:"A DIFFERENT CURRENT"},
  {id:"selected",title:"Aleris, Art Clinic",ratio:"16-9",platform:"youtube",videoId:"O1T5kZkfx6U",video:"https://www.youtube.com/watch?v=O1T5kZkfx6U",image:"https://img.youtube.com/vi/O1T5kZkfx6U/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/O1T5kZkfx6U/hqdefault.jpg",note:"Quiet precision. Human stories.",noteType:"PEOPLE FIRST"},
  {id:"hostprommis",title:"Höstprommis",ratio:"1",platform:"local",video:"hostprommis.mp4",image:"hostprommis-poster.jpg",preview:"hostprommis.mp4",previewPoster:"hostprommis-poster.jpg"},
  {id:"brand",title:"Skånetrafiken",ratio:"16-9",platform:"youtube",videoId:"UMjSnObIrWg",video:"https://www.youtube.com/watch?v=UMjSnObIrWg",image:"https://img.youtube.com/vi/UMjSnObIrWg/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/UMjSnObIrWg/hqdefault.jpg",note:"The everyday, in motion.",noteType:"A REGION IN MOTION"},
  {id:"bts",title:"Demokrati Pågår",ratio:"16-9",platform:"youtube",videoId:"DoNzgCG3Fgs",video:"https://www.youtube.com/watch?v=DoNzgCG3Fgs",image:"https://img.youtube.com/vi/DoNzgCG3Fgs/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/DoNzgCG3Fgs/hqdefault.jpg",note:"A big idea, brought down to earth.",noteType:"IDEAS IN ACTION"},
  {id:"campaign",title:"Demokrativerkstaden",ratio:"16-9",platform:"youtube",videoId:"voEMRubg3p8",video:"https://www.youtube.com/watch?v=voEMRubg3p8",image:"https://img.youtube.com/vi/voEMRubg3p8/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/voEMRubg3p8/hqdefault.jpg",note:"Democracy is something we do together.",noteType:"PARTICIPATION"},
  {id:"events",title:"Uppdrag Ledamot",ratio:"16-9",platform:"youtube",videoId:"g80oZRFmm_E",video:"https://www.youtube.com/watch?v=g80oZRFmm_E",image:"https://img.youtube.com/vi/g80oZRFmm_E/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/g80oZRFmm_E/hqdefault.jpg",note:"A closer look at the work behind the role.",noteType:"BEHIND THE ROLE"},
  {id:"chasing",title:"Väddö",ratio:"2-31",platform:"youtube",videoId:"uZfV9U9B7TA",video:"https://www.youtube.com/watch?v=uZfV9U9B7TA",image:"https://img.youtube.com/vi/uZfV9U9B7TA/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/uZfV9U9B7TA/hqdefault.jpg",note:"A place, a rhythm, a little breathing room.",noteType:"A SMALL OBSERVATION"},
  {id:"music",title:"KTH, Innovation",ratio:"16-9",platform:"youtube",videoId:"wR9AfemNIOM",video:"https://www.youtube.com/watch?v=wR9AfemNIOM",image:"kth-innovation-poster.jpg",fallbackImage:"https://img.youtube.com/vi/wR9AfemNIOM/hqdefault.jpg",note:"Curiosity turning into possibility.",noteType:"A STARTING POINT"},
  {id:"docfilm",title:"Skin — Short Film",ratio:"2-31",platform:"vimeo",videoId:"239191351",video:"https://vimeo.com/239191351",image:"https://vumbnail.com/239191351.jpg",note:"A story told in gestures and atmosphere.",noteType:"SHORT FILM"},
  {id:"new01",title:"Project 01",ratio:"16-9",platform:"youtube",videoId:"97A397zoDRQ",video:"https://www.youtube.com/watch?v=97A397zoDRQ",image:"https://img.youtube.com/vi/97A397zoDRQ/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/97A397zoDRQ/hqdefault.jpg"},

  {id:"new03",title:"Project 03",ratio:"16-9",platform:"mediaflow",videoId:"03LEWFM2AD",video:"https://m.mediaflow.com/m3u8/03LEWFM2AD?multiRes=1",image:"project03-poster.jpg",posterText:""},
  {id:"new04",title:"Project 04",ratio:"16-9",platform:"vimeo",videoId:"420217296",video:"https://vimeo.com/420217296",image:"project04-poster.jpg"},
  {id:"vimeo-905568898",title:"Unibet",ratio:"16-9",platform:"vimeo",videoId:"905568898",video:"https://vimeo.com/905568898",image:"project05-poster.jpg"},
  {id:"vimeo-894024734",title:"Airforestry",ratio:"16-9",platform:"vimeo",videoId:"894024734",video:"https://vimeo.com/894024734",image:"project06-poster.jpg"},
  {id:"picadeli",title:"Picadeli",ratio:"16-9",platform:"youtube",videoId:"7bjct80YFVU",video:"https://www.youtube.com/watch?v=7bjct80YFVU",image:"https://img.youtube.com/vi/7bjct80YFVU/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/7bjct80YFVU/hqdefault.jpg"},
  {id:"new05",title:"Project 05",ratio:"16-9",platform:"youtube",videoId:"rEvU1r6oW34",video:"https://www.youtube.com/watch?v=rEvU1r6oW34",image:"https://img.youtube.com/vi/rEvU1r6oW34/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/rEvU1r6oW34/hqdefault.jpg"},
  {id:"new06",title:"Project 06",ratio:"16-9",platform:"youtube",videoId:"SRKoVi9C5b8",video:"https://www.youtube.com/watch?v=SRKoVi9C5b8",image:"https://img.youtube.com/vi/SRKoVi9C5b8/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/SRKoVi9C5b8/hqdefault.jpg"},
  {id:"new07",title:"Project 07",ratio:"2-31",platform:"youtube",videoId:"Zq7xl2nZD2M",video:"https://www.youtube.com/watch?v=Zq7xl2nZD2M",image:"https://img.youtube.com/vi/Zq7xl2nZD2M/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/Zq7xl2nZD2M/hqdefault.jpg"},
  {id:"new08",title:"Project 08",ratio:"16-9",platform:"youtube",videoId:"j-7in2cY4rA",video:"https://www.youtube.com/watch?v=j-7in2cY4rA",image:"https://img.youtube.com/vi/j-7in2cY4rA/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/j-7in2cY4rA/hqdefault.jpg"},
  {id:"new09",title:"Project 09",ratio:"16-9",platform:"youtube",videoId:"acMafsKQiK8",video:"https://www.youtube.com/watch?v=acMafsKQiK8",image:"https://img.youtube.com/vi/acMafsKQiK8/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/acMafsKQiK8/hqdefault.jpg"},
  {id:"new10",title:"Project 10",ratio:"16-9",platform:"youtube",videoId:"lcQXgpyjHrw",video:"https://www.youtube.com/watch?v=lcQXgpyjHrw",image:"https://img.youtube.com/vi/lcQXgpyjHrw/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/lcQXgpyjHrw/hqdefault.jpg"},
  {id:"new11",title:"Project 11",ratio:"2-31",platform:"youtube",videoId:"hHhT0DtJwB4",video:"https://www.youtube.com/watch?v=hHhT0DtJwB4",image:"https://img.youtube.com/vi/hHhT0DtJwB4/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/hHhT0DtJwB4/hqdefault.jpg"},
  {id:"ll-fest",title:"LL Fest",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",image:"LL_Fest-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",previewPoster:"LL_Fest-poster.jpg"},
  {id:"salen-insta",title:"Sälen",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",image:"Sälen_Insta_1_1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",previewPoster:"Sälen_Insta_1_1-poster.jpg"},
  {id:"visby",title:"Visby",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",image:"VISBY_1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",previewPoster:"VISBY_1-poster.jpg"},
  {id:"your-mind-festival",title:"Your Mind Festival 2026",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",image:"YourMindFestival_2026-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",previewPoster:"YourMindFestival_2026-poster.jpg"},
  {id:"kolmarden",title:"Kolmården Insta 1_1",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",image:"Kolmarden_Insta_1_1_hd-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",previewPoster:"Kolmarden_Insta_1_1_hd-poster.jpg"},
  {id:"graded-v1",title:"GRADED V1",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",image:"graded-v1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",previewPoster:"graded-v1-poster.jpg"}
];

const track = document.querySelector("#worldTrack");
const viewport = document.querySelector("#work");
const noteBox = document.querySelector("#hoverNote");
const noteKicker = noteBox.querySelector("span");
const noteText = noteBox.querySelector("p");
const projectModal = document.querySelector("#projectModal");
const projectModalFrame = document.querySelector("#projectModalFrame");
const projectModalTitle = document.querySelector("#projectModalTitle");
const projectModalLink = document.querySelector("#projectModalLink");
let lastFocusedTile = null;

let cycleWidth = 0;
let targetScroll = 0;
let animationFrame = 0;
let activeTile = null;
let activeInfoPanel = null;
let hoverTimer = 0;
let noteTimer = 0;
let noteTypeTimer = 0;
let dimTimer = 0;
let dragging = false;
let dragX = 0;
let dragScroll = 0;
let motionBlurBoost = 1;

const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));

function thumbnailFor(project) {
  if (!project.image) return null;
  const fallbacks = [];
  if (project.platform === "youtube" && project.videoId) {
    const id = encodeURIComponent(project.videoId);
    fallbacks.push(
      `https://img.youtube.com/vi/${id}/sddefault.jpg`,
      `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      `https://img.youtube.com/vi/${id}/0.jpg`,
      `https://img.youtube.com/vi/${id}/mqdefault.jpg`
    );
  } else if (project.fallbackImage) {
    fallbacks.push(project.fallbackImage);
  }
  return {
    src: project.image,
    fallbacks: [...new Set(fallbacks)].filter(url => url !== project.image)
  };
}

function tile(project, extra = "", tall = false, placement = "", tileRatio = project?.ratio || "16-9") {
  const ratio = `${tall ? "tile-tall" : `ratio-${tileRatio}`} ${project?.id === "hostprommis" ? "hostprommis-tile" : ""}`;
  if (!project) {
    return `<article class="tile ${ratio} ${extra} placeholder-tile" style="${placement}" aria-hidden="true"><div class="tile-media"><span class="placeholder-mark"></span></div></article>`;
  }
  const thumb = thumbnailFor(project);
  const image = project.platform === "mediaflow" && !thumb
    ? `<span class="placeholder-mark" aria-hidden="true">${esc(project.posterText || "MF")}</span>`
    : thumb
      ? `<img class="tile-poster" src="${esc(thumb.src)}" data-fallbacks="${esc(thumb.fallbacks.join("|"))}" data-placeholder="${esc(project.posterText || "")}" alt="" loading="lazy" decoding="async">`
      : `<span class="placeholder-mark" aria-hidden="true"></span>`;
  const preview = project.platform === "mediaflow"
    ? `<video class="hover-video mediaflow-preview" muted loop playsinline preload="none"></video>`
    : project.preview
      ? `<video class="hover-video local-preview" muted loop playsinline preload="none" ${project.previewPoster ? `poster="${esc(project.previewPoster)}"` : ""} data-src="${esc(project.preview)}"></video>`
      : "";
  const platformData = project.platform
    ? `data-platform="${esc(project.platform)}" data-video-id="${esc(project.videoId)}" data-video-url="${esc(project.video)}"`
    : "";
  const note = project.note && COMMENT_PROJECT_IDS.has(project.id)
    ? `data-note="${esc(project.note)}" data-note-type="${esc(project.noteType || "A NOTE")}"`
    : "";
  return `<article class="tile ${ratio} ${extra}" style="${placement}" data-id="${esc(project.id)}" data-ratio="${esc(tileRatio)}" data-sequence="${project.placementSequence ?? ""}" data-cycle="${project.placementCycle ?? ""}" ${platformData} ${note} tabindex="0" role="button" aria-label="Open project film">
    <div class="tile-media">${image}${preview}</div>
  </article>`;
}

function reelTile(style = "") {
  return `<article class="tile reel-tile" style="${style}" data-id="showreel" data-anchor="showreel" tabindex="0" role="button" aria-label="Play cinematography showreel">
    <img class="reel-poster" src="reel-poster.jpg" alt="Lucas Lindgren cinematography showreel thumbnail" loading="eager" decoding="async">
    <div class="reel-invite"><span class="reel-play">▶</span><span class="reel-label">WATCH SHOWREEL</span></div>
  </article>`;
}

/* ---- LAYOUT v51 — one continuous organic mosaic -------------------------------------------------------------
   The wall is ONE gap-free mosaic over the full page height (no top / middle / bottom layers any more).
   Tiles are placed against a ragged "front"; each new tile ends exactly where a neighbouring tile ends whenever that
   is possible, which removes the old tile boundary and keeps straight horizontal / vertical lines short.
   Every tile has exactly one of the four ratios 16:9, 4:3, 1:1 or 2.31:1. The showreel is a normal mosaic tile.
   About / Right now / Contact are "holes" where whole tiles have fallen off (the photo shows through behind them).
   All sizes are in svh. Change LAYOUT_SEED for a different (but equally checked) arrangement. */
let seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; // film assignment is random per visit
const LAYOUT_SEED = 20261201;
const TILE_RATIOS = {"16-9":16/9, "2-31":2.31, "1":1, "4-3":4/3};
const T = 2400, H = 100, REEL_H = 48, REEL_W = TILE_RATIOS["2-31"] * REEL_H;
const LP = {HMIN:17, HMAX:46, EXTMAX:62, NEARX:8, TOL:.07, STOL:.14, OS:32, SNAPP:.9};
/* Optional: give a project its real pixel size (w:1920,h:1080) and it is filed under the NEAREST of the four ratios. */
function nearestRatio(w, h) {
  const r = Math.log(w / h);
  return Object.keys(TILE_RATIOS).reduce((best, k) => Math.abs(Math.log(TILE_RATIOS[k]) - r) < Math.abs(Math.log(TILE_RATIOS[best]) - r) ? k : best, "16-9");
}
projects.forEach(p => { if (p.w && p.h) p.ratio = nearestRatio(p.w, p.h); });
function mulberry32(a) { return function() { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// One attempt at an organic, gap-free, exact-ratio mosaic strip of width T (plus a soft landing of <= OS at the seam).
// Tiles are placed against a ragged "front". Whenever possible a new tile ends exactly where a neighbouring front
// segment ends (a "merge"), which removes the old tile boundary and keeps horizontal / vertical lines short.
function sweepLayout(counts, rng) {
  const P = LP, tiles = [], rnd = (a, b) => a + (b - a) * rng();
  const keys = Object.keys(counts).filter(k => counts[k] > 0), total = keys.reduce((a, k) => a + counts[k], 0), share = {}, placed = {};
  keys.forEach(k => { share[k] = counts[k] / total; placed[k] = 0; });
  let nPlaced = 0, segs = [], reel = null, guard = 0;
  const validRight = r => r <= T - 12 || (r >= T && r <= T + P.OS);
  const crowded = (k, cx, cy) => {
    if (k === "16-9") return false;
    for (let i = tiles.length - 1; i >= 0 && i > tiles.length - 80; i--) { const t = tiles[i]; if (t.k === k && Math.abs(t.x + t.w/2 - cx) < 95 && Math.abs(t.y + t.h/2 - cy) < 64) return true; }
    return false;
  };
  const runF = R => R > 45 ? Math.exp(-(R - 45) / 11) : 1;
  const weight = (k, cx, cy) => { const deficit = share[k] * nPlaced - placed[k]; let w = share[k] * Math.exp(Math.max(-5, Math.min(5, deficit * .35))); if (placed[k] > share[k] * nPlaced * 1.3 + 2) w *= .03; if (crowded(k, cx, cy)) w *= .04; return w; };
  { // designed start column: top tile, centre tile, bottom tile; the showreel sits right after the centre tile
    const wide = keys.filter(k => TILE_RATIOS[k] >= 1.7), yA = rnd(24, 30), hs = [yA, REEL_H, H - REEL_H - yA];
    let y = 0;
    hs.forEach((h, i) => { const k = (i === 1 ? wide[Math.floor(rng() * wide.length)] : (wide.includes("2-31") ? "2-31" : wide[0])) || "16-9", w = h * TILE_RATIOS[k] * (1 + rnd(-.5, .5) * P.TOL); tiles.push({x:0, y, w, h, k, reel:false}); y += h; placed[k]++; nPlaced++; });
    const mid = tiles[1], r = {x:mid.w, y:yA, w:REEL_W, h:REEL_H, k:"2-31", reel:true}; tiles.push(r); reel = r;
    segs = [{y0:0, y1:hs[0], x:tiles[0].w, tr:0, br:tiles[0].w}, {y0:yA, y1:yA + REEL_H, x:mid.w + REEL_W, tr:mid.w + REEL_W, br:mid.w + REEL_W}, {y0:yA + REEL_H, y1:H, x:tiles[2].w, tr:tiles[2].w, br:0}];
  }
  const commit = (si, x0, parts) => { // parts: [{y,h,w,k}] covering part of segment si (others stay as they are)
    parts.sort((a, b) => a.y - b.y); const S = segs[si], fresh = parts.map(t => ({x:x0, y:t.y, w:t.w, h:t.h, k:t.k, reel:false}));
    fresh.forEach(t => { tiles.push(t); placed[t.k]++; nPlaced++; });
    const ys = parts.map(t => t.y).concat(parts.map(t => t.y + t.h)), top = Math.min(...ys), bot = Math.max(...ys), out = [];
    if (top - S.y0 > 1e-6) out.push({y0:S.y0, y1:top, x:x0, tr:S.tr, br:fresh[0].w});
    fresh.forEach((t, i) => out.push({y0:t.y, y1:t.y + t.h, x:t.x + t.w,
      tr: Math.abs(t.y - S.y0) < 1e-6 ? S.tr + t.w : t.w, br: Math.abs(t.y + t.h - S.y1) < 1e-6 ? S.br + t.w : t.w}));
    if (S.y1 - bot > 1e-6) out.push({y0:bot, y1:S.y1, x:x0, tr:fresh[fresh.length - 1].w, br:S.br});
    segs.splice(si, 1, ...out);
    for (let i = segs.length - 1; i > 0; i--) if (Math.abs(segs[i].x - segs[i-1].x) < 1e-6) { segs[i-1].y1 = segs[i].y1; segs[i-1].br = segs[i].br; segs.splice(i, 1); }
  };
  while (!segs.every(s => s.x >= T)) {
    if (++guard > 3000) return null;
    let s0 = -1; for (let i = 0; i < segs.length; i++) if (segs[i].x < T && (s0 < 0 || segs[i].x < segs[s0].x - 1e-9)) s0 = i;
    const minX = segs[s0].x, cands = [];
    for (let i = 0; i < segs.length; i++) {
      const S = segs[i]; if (S.x >= T || S.x > minX + 45) continue; const L = S.y1 - S.y0;
      for (const [N, atTop] of [[segs[i-1], true], [segs[i+1], false]]) {
        if (!N || N.x - S.x < 16) continue; const d = N.x - S.x, ext = N.y1 - N.y0;
        for (const k of keys) {
          const rho = TILE_RATIOS[k];
          if (L <= P.HMAX && Math.abs(d / L / rho - 1) <= P.STOL && L + ext <= P.EXTMAX) { const y = S.y0; const kept = atTop ? S.br : S.tr, removed = atTop ? S.tr : S.br; cands.push({i, k, w:weight(k, S.x + d/2, y + L/2) * 2.2 * runF(kept) * (1 + removed / 18), parts:[{y, h:L, w:d, k}]}); }
          for (let q = 0; q < 2; q++) {
            const h = d / (rho * (1 + rnd(-.7, .7) * P.STOL));
            if (h < P.HMIN + 2 || h > P.HMAX || L - h < P.HMIN || h + ext > P.EXTMAX) continue;
            const y = atTop ? S.y0 : S.y1 - h; const kept = atTop ? S.br : S.tr, removed = atTop ? S.tr : S.br; cands.push({i, k, w:weight(k, S.x + d/2, y + h/2) * .6 * runF(kept) * (1 + removed / 18), parts:[{y, h, w:d, k}]});
          }
        }
      }
    }
    if (cands.length) {
      let sum = cands.reduce((a, c) => a + c.w, 0), r = rng() * sum, pick = cands[cands.length - 1];
      for (const c of cands) { r -= c.w; if (r <= 0) { pick = c; break; } }
      commit(pick.i, segs[pick.i].x, pick.parts); continue;
    }
    // fallback: a free tile (or two) in the leftmost segment
    const S = segs[s0], x0 = S.x, L = S.y1 - S.y0, A = segs[s0 - 1], B = segs[s0 + 1]; let done = false;
    for (let attempt = 0; attempt < 200 && !done; attempt++) {
      const nearX = attempt < 120 ? P.NEARX : 3; let h;
      if (L <= P.HMAX && (L < 2 * P.HMIN || rng() < .75)) h = L; else { const hi = Math.min(P.HMAX, L - P.HMIN); if (hi < P.HMIN) { if (L > P.HMAX) continue; h = L; } else h = rnd(P.HMIN, hi); }
      const atTop = rng() < .5, y = atTop ? S.y0 : S.y1 - h;
      let r = rng() * keys.reduce((a, k) => a + weight(k, x0 + h, y + h/2), 0), k = keys[0];
      for (const kk of keys) { r -= weight(kk, x0 + h, y + h/2); if (r <= 0) { k = kk; break; } }
      const w = h * TILE_RATIOS[k] * (1 + rnd(-.9, .9) * P.TOL), right = x0 + w;
      if (!validRight(right)) continue;
      if (A && h > 0 && Math.abs(A.x - right) < nearX && (atTop || h === L)) continue;
      if (B && Math.abs(B.x - right) < nearX && (!atTop || h === L)) continue;
      if (attempt < 80) { // leapfrog: leave a neighbour behind us so that it can later end exactly where this tile ends
        const lf = N => N && right - N.x >= 16 && (N.y1 - N.y0) <= P.HMAX && keys.some(kk => Math.abs((right - N.x) / (N.y1 - N.y0) / TILE_RATIOS[kk] - 1) <= P.STOL) && (N.y1 - N.y0) + h <= P.EXTMAX;
        if (!(lf(A) && (atTop || h === L)) && !(lf(B) && (!atTop || h === L))) continue;
      }
      const parts = [{y, h, w, k}];
      if (h < L - 1e-6) { // the remainder of the segment is filled with a second tile
        const h2 = L - h, y2 = atTop ? S.y0 + h : S.y0; let k2 = k; const cand = keys.filter(kk => kk !== k || keys.length === 1);
        k2 = cand[Math.floor(rng() * cand.length)]; const w2 = h2 * TILE_RATIOS[k2] * (1 + rnd(-.9, .9) * P.TOL), r2 = x0 + w2;
        if (!validRight(r2) || Math.abs(r2 - right) < nearX) continue;
        if (h2 > P.HMAX || h2 < P.HMIN) continue;
        parts.push({y:y2, h:h2, w:w2, k:k2});
      }
      commit(s0, x0, parts); done = true;
    }
    if (!done) return null;
  }
  return reel ? {tiles, reel} : null;
}

function exactRuns(tiles, fromX) { // longest perfectly straight horizontal / vertical edge (outside the very first screen)
  const out = {};
  for (const dir of ["h", "v"]) {
    const g = {};
    for (const t of tiles) {
      if (t.gone) continue;
      const pairs = dir === "h" ? [[t.y, t.x, t.x + t.w], [t.y + t.h, t.x, t.x + t.w]] : [[t.x, t.y, t.y + t.h], [t.x + t.w, t.y, t.y + t.h]];
      for (const [c, a, b] of pairs) { if (c < .5 || (dir === "h" && c > H - .5) || (dir === "v" && (c < .5 || c > T - .5))) continue; (g[Math.round(c * 20)] ||= []).push([a, b]); }
    }
    let best = 0;
    for (const k in g) { let cur = null; for (const [a, b] of g[k].sort((p, q) => p[0] - q[0])) { if (cur && a <= cur[1] + .05) cur[1] = Math.max(cur[1], b); else cur = [a, b]; if (dir === "v" || cur[0] > fromX) best = Math.max(best, cur[1] - cur[0]); } }
    out[dir] = best;
  }
  return out;
}
function carveIslands(r) { // remove whole tiles around three centres -> irregular holes, no cropping and no gaps
  const rc = r.reel.x + r.reel.w / 2;
  return ["about", "rightnow", "contact"].map((kind, i) => {
    const cx = rc + 600 * (i + 1); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    r.tiles.forEach(t => {
      if (t.reel || t.gone) return;
      const hit = t.x < cx + 56 && t.x + t.w > cx - 56 && t.y < 74 && t.y + t.h > 26;
      const near = Math.abs(t.x + t.w / 2 - cx) <= 80 && Math.abs(t.y + t.h / 2 - 50) <= 24;
      if (hit || near) { t.gone = true; x0 = Math.min(x0, t.x); y0 = Math.min(y0, t.y); x1 = Math.max(x1, t.x + t.w); y1 = Math.max(y1, t.y + t.h); }
    });
    // small tiles that touch the hole are swallowed by it too, so the rim never turns into a cluster of little clips
    const base = r.tiles.filter(o => o.gone && Math.abs(o.x + o.w / 2 - cx) <= 130);
    r.tiles.filter(t => !t.reel && !t.gone && t.w * t.h < SMALL_AREA && Math.abs(t.x + t.w / 2 - cx) <= 130
      && base.some(o => o.x < t.x + t.w + 1.5 && o.x + o.w > t.x - 1.5 && o.y < t.y + t.h + 1.5 && o.y + o.h > t.y - 1.5)).forEach(t => {
      t.gone = true; x0 = Math.min(x0, t.x); y0 = Math.min(y0, t.y); x1 = Math.max(x1, t.x + t.w); y1 = Math.max(y1, t.y + t.h);
    });
    return {kind, cx, x:x0, y:y0, w:x1 - x0, h:y1 - y0};
  });
}
const SMALL_AREA = 800; // svh² — below this a tile counts as a "small clip"
// Where do small clips gather? Keep the surroundings of the holes calm, but allow a couple of mild, natural gatherings elsewhere.
function smallClusters(r) {
  const rc = r.reel.x + r.reel.w / 2, centers = r.islands.map(i => i.cx), small = r.tiles.filter(t => !t.gone && !t.reel && t.w * t.h < SMALL_AREA);
  let nearWorst = 0, nearExcess = 0, spots = 0, lastSpot = -1e9;
  for (let x = 40; x < T - 40; x += 40) {
    const n = small.filter(t => Math.abs(t.x + t.w / 2 - x) < 65).length, d = Math.min(...centers.map(c => Math.abs(c - x)), Math.abs(rc - x) + 60);
    if (d < 230) { nearWorst = Math.max(nearWorst, n); nearExcess += Math.max(0, n - 3); }
    else if (x > 260 && n >= 5 && n <= 8 && x - lastSpot > 240) { spots++; lastSpot = x; }
    else if (n > 8 && d >= 230) nearExcess += n - 8;
  }
  return {nearWorst, nearExcess, spots};
}
function buildLayout(catalogue) {
  const counts = {}, prio = {};
  catalogue.forEach(p => { counts[p.ratio] = (counts[p.ratio] || 0) + 1; });
  PRIORITY_PROJECT_ORDER.map(id => catalogue.find(p => p.id === id)).filter(Boolean).forEach(p => { prio[p.ratio] = (prio[p.ratio] || 0) + 1; });
  let best = null, found = 0, fallback = null;
  for (let s = 0; s < 1500 && found < 90; s++) {
    const r = sweepLayout(counts, mulberry32(LAYOUT_SEED + s * 7919)); if (!r) continue;
    r.islands = carveIslands(r);
    const rc = r.reel.x + r.reel.w / 2, per = {}, near = {};
    if (rc + 1800 > T - 170) continue;
    r.tiles.forEach(t => { if (t.gone || t.reel) return; per[t.k] = (per[t.k] || 0) + 1; if (Math.abs(t.x + t.w / 2 - rc) < 175) near[t.k] = (near[t.k] || 0) + 1; });
    const lines = exactRuns(r.tiles, 330), nT = Object.values(per).reduce((a, b) => a + b, 0), nC = catalogue.length;
    const skew = Object.keys(counts).reduce((a, k) => a + Math.abs((per[k] || 0) / nT - counts[k] / nC), 0), cl = smallClusters(r), score = lines.h + lines.v * 3 + skew * 900 + cl.nearExcess * 45 + Math.max(0, cl.nearWorst - 4) * 60 + Math.abs(Math.min(cl.spots, 4) - 2) * 40;
    if (!fallback || score < fallback.score) fallback = {...r, score};
    if (Object.keys(counts).some(k => (per[k] || 0) < counts[k] + 2)) continue;
    if (Object.keys(prio).some(k => (near[k] || 0) < prio[k] + 1)) continue;
    found++; if (!best || score < best.score) best = {...r, score};
  }
  best = best || fallback;
  if (!best) throw new Error("LINDCINE: could not build a mosaic layout");
  console.info("LINDCINE layout", {tiles:best.tiles.filter(t => !t.gone).length, longestStraightEdges:exactRuns(best.tiles, 330), smallClusters:smallClusters(best)});
  return best;
}
// Tiles retain their exact declared ratio. The ratio cycle follows the complete catalogue.
const ratioKeys = Object.keys(TILE_RATIOS);
const COMMENT_PROJECT_IDS = new Set([
  "doc", "commercial", "light", "wedding",
  "landscape", "bts", "events", "docfilm"
]);
const PRIORITY_PROJECT_ORDER = [
  "doc",                 // The Beauty of Golf
  "docfilm",             // Skin — Short Film
  "narrative",           // Vattenfall, Fjärrvärme
  "brand",               // Skånetrafiken
  "bts",                 // Demokrati Pågår
  "picadeli",            // Picadeli
  "vimeo-905568898",     // Unibet
  "vimeo-894024734",     // Airforestry (formerly Tele2)
  "kolmarden"            // Kolmården Insta 1_1 (square priority)
];
const PRIORITY_PROJECT_IDS = new Set(PRIORITY_PROJECT_ORDER);
// Spritfabriken is a secondary editorial pick: present prominently, but below
// the nine explicitly requested priority projects.
const SECONDARY_PRIORITY_IDS = new Set(["wedding"]);
const DEFERRED_PROJECT_IDS = new Set(["campaign"]);
const projectPools = Object.fromEntries(ratioKeys.map(ratio => [
  ratio,
  projects.filter(p => p.ratio === ratio && p.platform && p.video && (p.image || ["instagram","mediaflow","local","cloudinary"].includes(p.platform)))
]));
let skeletonSequence = 0;
const skeletonCursors = Object.fromEntries(ratioKeys.map(r => [r,0]));
function pickProject(tileRatio) {
  const pool = projectPools[tileRatio] || [];
  if (!pool.length) throw new Error(`No project supplied for tile ratio ${tileRatio}`);
  const project = pool[skeletonCursors[tileRatio]++ % pool.length];
  return {...project, placementSequence:skeletonSequence++, placementCycle:0};
}
function projectSourceKey(project) {
  if (project.videoId) return `${project.platform}:${project.videoId}`;
  return `${project.platform}:${String(project.video || "").split("?")[0]}`;
}
function validateProjectCatalogue() {
  const allowed = new Set(["16-9", "2-31", "1", "4-3"]);
  const ids = new Set(), sources = new Map();
  for (const p of projects) {
    if (ids.has(p.id)) throw new Error(`Duplicate project id: ${p.id}`);
    ids.add(p.id);
    if (!allowed.has(p.ratio)) throw new Error(`Unsupported aspect ratio for ${p.id}: ${p.ratio}`);
    if (!p.video) throw new Error(`Missing project video URL for ${p.id}`);
    const source = projectSourceKey(p);
    if (sources.has(source)) throw new Error(`Duplicate video source: ${p.title} and ${sources.get(source)}`);
    sources.set(source, p.title);
  }
  const counts = Object.fromEntries(Object.keys(TILE_RATIOS).map(r => [r, projects.filter(p => p.ratio === r).length]));
  console.info("LINDCINE catalogue:", projects.length, "unique films", counts, "priority projects", PRIORITY_PROJECT_ORDER);
}

function tileCenter(node, runRect, vh) {
  const r = node.getBoundingClientRect();
  return {x:(r.left-runRect.left+r.width/2)/vh, y:(r.top-runRect.top+r.height/2)/vh, area:(r.width*r.height)/(vh*vh), w:r.width/vh, h:r.height/vh};
}
function distance(a,b) { return Math.hypot(a.x-b.x, (a.y-b.y)*1.35); }
function applyProjectToSlot(slot, project, sequence) {
  const cycle = Math.floor(sequence / projects.length);
  const markup = tile({...project, placementSequence:sequence, placementCycle:cycle}, "wall-tile", false, "", project.ratio);
  const template = document.createElement("template");
  template.innerHTML = markup.trim();
  const fresh = template.content.firstElementChild;
  const attrs = ["data-id","data-ratio","data-sequence","data-cycle","data-platform","data-video-id","data-video-url","data-note","data-note-type","aria-label","tabindex","role"];
  for (const attr of attrs) {
    slot.removeAttribute(attr);
    if (fresh.hasAttribute(attr)) slot.setAttribute(attr, fresh.getAttribute(attr));
  }
  slot.classList.toggle("hostprommis-tile", project.id === "hostprommis");
  slot.innerHTML = fresh.innerHTML;
}
function assignRunProjects(run) {
  const vh = Math.max(1, window.innerHeight / 100);
  const runRect = run.getBoundingClientRect();
  const allSlots = [...run.querySelectorAll('.tile[data-ratio]:not(.reel-tile)')];
  const unused = new Set(allSlots);
  const assigned = [];
  const projectPositions = new Map();
  let sequence = 0;
  const reel = run.querySelector('.reel-tile');
  const reelRect = reel?.getBoundingClientRect();
  const reelCenter = reelRect ? {x:(reelRect.left-runRect.left+reelRect.width/2)/vh,y:(reelRect.top-runRect.top+reelRect.height/2)/vh} : {x:0,y:50};
  const position = slot => tileCenter(slot, runRect, vh);

  // The priority films go into the slots closest to the showreel, with the matching ratio, spread over both
  // sides of the reel (left / right) and never directly beside each other.
  const chosenPriorityPositions = [], side = {L:0, R:0};
  const orderedPriorities = PRIORITY_PROJECT_ORDER.map(id => projects.find(p => p.id === id)).filter(Boolean);
  for (const project of orderedPriorities) {
    let candidates = [...unused].filter(slot => slot.dataset.ratio === project.ratio);
    if (!candidates.length) throw new Error(`No matching layout slot for priority project ${project.title} (${project.ratio})`);
    const score = slot => {
      const p = position(slot), d = distance(p, reelCenter), s = p.x < reelCenter.x ? "L" : "R";
      const nearest = chosenPriorityPositions.reduce((m, q) => Math.min(m, distance(p, q)), Infinity);
      return -d * 2.2 - (side[s] - side[s === "L" ? "R" : "L"] >= 2 ? 30 : 0) - (nearest < 26 ? (26 - nearest) * 1.5 : 0) + Math.min(p.area, 24) * .15;
    };
    candidates.sort((a, b) => score(b) - score(a));
    const slot = candidates[0], pos = position(slot);
    applyProjectToSlot(slot, project, sequence++);
    side[pos.x < reelCenter.x ? "L" : "R"]++;
    unused.delete(slot); assigned.push({project, slot, pos}); chosenPriorityPositions.push(pos);
    projectPositions.set(project.id, [pos]);
  }

  // Place every remaining film exactly once before permitting any repeat.
  // Farthest-point selection spreads these unique placements across the wall
  // instead of creating dense little sub-grids beside the priority cluster.
  const secondary = projects.filter(p => SECONDARY_PRIORITY_IDS.has(p.id));
  const remainingProjects = projects.filter(p => !PRIORITY_PROJECT_IDS.has(p.id) && !SECONDARY_PRIORITY_IDS.has(p.id));
  for (let i=remainingProjects.length-1;i>0;i--) { const j=Math.floor(rand()*(i+1)); [remainingProjects[i],remainingProjects[j]]=[remainingProjects[j],remainingProjects[i]]; }
  remainingProjects.unshift(...secondary);
  for (const project of remainingProjects) {
    const candidates=[...unused].filter(slot=>slot.dataset.ratio===project.ratio);
    if (!candidates.length) throw new Error(`Not enough unique slots for ${project.title} (${project.ratio})`);
    candidates.sort((a,b)=>{
      const pa=position(a), pb=position(b);
      const da=assigned.length?Math.min(...assigned.map(x=>distance(pa,x.pos))):0;
      const db=assigned.length?Math.min(...assigned.map(x=>distance(pb,x.pos))):0;
      return (db+pb.area*.015)-(da+pa.area*.015);
    });
    const slot=candidates[0], pos=position(slot);
    applyProjectToSlot(slot,project,sequence++);
    unused.delete(slot); assigned.push({project,slot,pos}); projectPositions.set(project.id,[pos]);
  }

  // Only after all unique films have a home do we reuse anything. Repeats are
  // assigned to the slot farthest from the same film and its close visual pair.
  const relatedGroups = {bts:"democracy",campaign:"democracy"};
  for (const slot of [...unused]) {
    const pool=projects.filter(p=>p.ratio===slot.dataset.ratio);
    if (!pool.length) throw new Error(`No repeat pool for ${slot.dataset.ratio}`);
    const pos=position(slot);
    pool.sort((a,b)=>{
      const apos=projectPositions.get(a.id)||[], bpos=projectPositions.get(b.id)||[];
      const ad=apos.length?Math.min(...apos.map(p=>distance(pos,p))):9999;
      const bd=bpos.length?Math.min(...bpos.map(p=>distance(pos,p))):9999;
      const ag=Object.entries(relatedGroups).some(([id,g])=>id===a.id)?"democracy":null;
      const bg=Object.entries(relatedGroups).some(([id,g])=>id===b.id)?"democracy":null;
      const aGroup=ag?projects.filter(p=>relatedGroups[p.id]===ag).flatMap(p=>projectPositions.get(p.id)||[]):[];
      const bGroup=bg?projects.filter(p=>relatedGroups[p.id]===bg).flatMap(p=>projectPositions.get(p.id)||[]):[];
      const agd=aGroup.length?Math.min(...aGroup.map(p=>distance(pos,p))):9999;
      const bgd=bGroup.length?Math.min(...bGroup.map(p=>distance(pos,p))):9999;
      // Strongly keep a repeated film away from its previous appearance. This
      // is deliberately much stronger than area or group affinity so repeats
      // are pushed to the far side of the world rather than clustering in view.
      const aPenalty=Math.max(0,72-ad)*5.5;
      const bPenalty=Math.max(0,72-bd)*5.5;
      return (bd-Math.min(bPenalty,396)+Math.min(bgd,220)*.08)-(ad-Math.min(aPenalty,396)+Math.min(agd,220)*.08);
    });
    const project=pool[0];
    applyProjectToSlot(slot,project,sequence++);
    const list=projectPositions.get(project.id)||[]; list.push(pos); projectPositions.set(project.id,list);
  }

  const uniqueFirst=assigned.length===projects.length && new Set(assigned.map(x=>projectSourceKey(x.project))).size===projects.length;
  run.dataset.catalogueUnique=String(uniqueFirst);
  run.dataset.uniqueCount=String(new Set(assigned.map(x=>projectSourceKey(x.project))).size);
  run.dataset.priorityPlaced=String(orderedPriorities.length);
  if (!uniqueFirst) console.error("LINDCINE per-world unique placement audit failed", run.dataset);
}
const tone = () => `--t:${Math.floor(rand() * 6)};`;
const fmt = n => (+n.toFixed(3)).toString();
const configs = {
  about: {
    copy:`<span class="kicker">BEHIND THE CAMERA</span><h1>Lucas<br>Lindgren<span>.</span></h1><p class="info-lead">Cinematographer, filmmaker and editor based in Stockholm.</p><div class="info-body"><p>I work across documentaries, commercials, branded films and other visual projects — moving between cinematography, camera, lighting and editing.</p><p>I’m interested in people, atmosphere and images that serve a story. Available for selected projects in Sweden and internationally.</p></div>`
  },
  rightnow: {
    copy:`<span class="kicker">A CURRENT CHAPTER</span><h2>Right<br>now<span>.</span></h2><div class="current-work"><span class="kicker">IN PRODUCTION</span><h3>DO THE GAME</h3><p>A documentary journey following the people behind the creation of Den of Wolves, and the personal cost of pursuing a dream.</p><span class="current-meta">DOCUMENTARY SERIES · STOCKHOLM</span></div>`
  },
  contact: {
    copy:`<span class="kicker">HAVE SOMETHING IN MIND?</span><h2>Let's make<br>something<span>.</span></h2><a class="contact-email" href="mailto:lucas@lindcine.com">lucas@lindcine.com <span>↗</span></a><span class="contact-location">STOCKHOLM, SWEDEN · AVAILABLE INTERNATIONALLY</span>`
  }
};
const infoPanel = kind => `<div class="info-copy info-copy--${kind}" data-anchor="${kind}">
  ${configs[kind].copy}
</div>`;
const placeStyle = t => `left:${fmt(t.x)}svh;top:${fmt(t.y)}svh;width:${fmt(t.w)}svh;height:${fmt(t.h)}svh;${t.x + t.w > T + .01 ? "z-index:3;" : ""}`;
function islandHTML(isl) {
  const bg = {about:"about-bg.webp", rightnow:"rightnow-bg.webp", contact:"contact-bg.webp"}[isl.kind];
  return `<div class="island info-copy--${isl.kind}" style="left:${fmt(isl.x)}svh;top:${fmt(isl.y)}svh;width:${fmt(isl.w)}svh;height:${fmt(isl.h)}svh;--icx:${fmt(isl.cx - 50 - isl.x)}svh;--icy:${fmt(26 - isl.y)}svh"><div class="info-backdrop" aria-hidden="true"><img class="section-background" src="${bg}" alt="" loading="eager" decoding="async"><span class="info-backdrop-shade"></span></div>${infoPanel(isl.kind)}</div>`;
}
// The geometry is shared by the three world runs (seamless loop); every run gets its own film assignment.
const plan = buildLayout(projects);
function buildRunHTML() {
  let html = "";
  for (const t of plan.tiles) {
    if (t.gone) continue;
    if (t.reel) { html += reelTile(`left:${fmt(t.x)}svh;top:${fmt(t.y)}svh;width:${fmt(t.w)}svh;height:${fmt(t.h)}svh;`); continue; }
    html += tile(pickProject(t.k), "wall-tile", false, `${tone()}${placeStyle(t)}`, t.k);
  }
  return html + plan.islands.map(islandHTML).join("");
}
const renderRun = copy => `<div class="world-run" data-copy="${copy}">${buildRunHTML()}</div>`;

function render() {
  validateProjectCatalogue();
  track.innerHTML = [0,1,2].map(renderRun).join("");
  track.querySelectorAll(".world-run").forEach(assignRunProjects);
  for (const run of track.querySelectorAll(".world-run")) {
    const ordered = [...run.querySelectorAll('.tile[data-id]:not(.reel-tile)[data-sequence]')].sort((a,b)=>Number(a.dataset.sequence)-Number(b.dataset.sequence));
    const uniqueCount = new Set(ordered.slice(0, projects.length).map(node => {
      const p=projects.find(item=>item.id===node.dataset.id); return p ? projectSourceKey(p) : node.dataset.id;
    })).size;
    console.info("LINDCINE per-world catalogue audit:", {copy:run.dataset.copy,catalogue:projects.length,uniqueFilmsPlaced:run.dataset.uniqueCount,priorityPlaced:run.dataset.priorityPlaced,firstDomWindowUnique:uniqueCount});
  }
}

function setWallGradientPositions() {
  track.querySelectorAll(".world-run").forEach(run => {
    const runRect = run.getBoundingClientRect();
    const runWidth = runRect.width || run.offsetWidth;
    if (!runWidth) return;

    run.querySelectorAll(".tile").forEach(tile => {
      const rect = tile.getBoundingClientRect();
      const x = Math.max(0, Math.min(runWidth - rect.width, rect.left - runRect.left));
      tile.style.setProperty("--wall-gradient-width", `${runWidth}px`);
      tile.style.setProperty("--wall-gradient-x", `${-x}px`);
    });
  });
}

function middleRun() {
  return track.querySelector('.world-run[data-copy="1"]');
}

function clearInfoPanelHover() {
  if (activeInfoPanel) {
    activeInfoPanel.classList.remove("info-hover-active");
    activeInfoPanel.closest(".island")?.classList.remove("info-hover-active");
    activeInfoPanel = null;
  }
  document.body.classList.remove("info-hover");
}
function activateInfoPanel(panel) {
  if (!panel) return;
  if (activeInfoPanel === panel) return;
  stopActive();
  clearInfoPanelHover();
  activeInfoPanel = panel;
  panel.classList.add("info-hover-active");
  panel.closest(".island")?.classList.add("info-hover-active");
  document.body.classList.add("info-hover", "dim");
}
function deactivateInfoPanel(panel) {
  if (activeInfoPanel !== panel) return;
  clearInfoPanelHover();
  document.body.classList.remove("dim");
}

function stopActive() {
  clearInfoPanelHover();
  clearTimeout(noteTimer);
  clearTimeout(noteTypeTimer);
  clearTimeout(dimTimer);
  document.body.classList.remove("dim");
  noteBox.classList.remove("visible", "typing");
  noteText.textContent = "";
  if (activeTile) {
    activeTile.classList.remove("is-active");
    if (activeTile.classList.contains("reel-tile") && !activeTile.classList.contains("is-full")) {
      activeTile.querySelector(".reel-frame")?.remove();
      activeTile.classList.remove("is-playing");
    }
    activeTile.querySelector(".tile-preview-frame")?.remove();
    const mediaflowPreview = activeTile.querySelector(".mediaflow-preview");
    if (mediaflowPreview) releaseHlsVideo(mediaflowPreview);
    const localPreview = activeTile.querySelector(".local-preview");
    if (localPreview) { localPreview.pause(); localPreview.removeAttribute("src"); localPreview.load(); }
    const video = activeTile.querySelector(".hover-video");
    if (video && !video.classList.contains("mediaflow-preview") && !video.classList.contains("local-preview")) {
      video.pause();
      try { if (video.readyState > 0) video.currentTime = 0; } catch (_) {}
    }
  }
  activeTile = null;
  document.body.classList.remove("has-active");
}

const NOTE_POSITIONS = ["bottom-left","bottom-right","top-left","top-right","mid-left","mid-right"];
let lastNotePosition = "";
function showNote(tileNode) {
  clearTimeout(noteTypeTimer);
  if (!tileNode.dataset.note) return;

  noteKicker.textContent = tileNode.dataset.noteType || "A NOTE";
  noteText.textContent = "";
  const options = NOTE_POSITIONS.filter(position => position !== lastNotePosition);
  const position = options[Math.floor(rand() * options.length)];
  lastNotePosition = position;
  noteBox.dataset.position = position;
  noteBox.classList.remove("visible", "typing");
  // Restart the reveal transition even when two notes appear quickly.
  void noteBox.offsetWidth;
  noteBox.classList.add("visible", "typing");

  const characters = Array.from(tileNode.dataset.note);
  let index = 0;
  const typeNext = () => {
    if (activeTile !== tileNode || !noteBox.classList.contains("visible")) return;
    noteText.textContent = characters.slice(0, index).join("");
    index += 1;
    if (index <= characters.length) {
      noteTypeTimer = window.setTimeout(typeNext, 27);
    } else {
      noteBox.classList.remove("typing");
    }
  };
  typeNext();
}

function mountReel(tileNode, full = false) {
  tileNode.querySelector(".reel-frame")?.remove();
  const iframe = document.createElement("iframe");
  iframe.className = "reel-frame";
  iframe.title = "Lucas Lindgren cinematography showreel";
  iframe.allow = "autoplay; fullscreen; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.src = full
    ? `https://player.vimeo.com/video/${REEL_ID}?autoplay=1&controls=1&title=0&byline=0&portrait=0&dnt=1&playsinline=1`
    : `https://player.vimeo.com/video/${REEL_ID}?autoplay=1&muted=1&background=1&loop=1&autopause=0&title=0&byline=0&portrait=0&dnt=1&playsinline=1`;
  tileNode.appendChild(iframe);
  tileNode.classList.add("is-playing");
  tileNode.classList.toggle("is-full", full);
}

const HLS_INSTANCES = new WeakMap();
let hlsLibraryPromise = null;

function loadHlsLibrary() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (hlsLibraryPromise) return hlsLibraryPromise;
  hlsLibraryPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/hls.js@1";
    script.async = true;
    script.onload = () => window.Hls ? resolve(window.Hls) : reject(new Error("HLS.js did not expose Hls"));
    script.onerror = () => reject(new Error("Could not load HLS.js"));
    document.head.appendChild(script);
  });
  return hlsLibraryPromise;
}

function releaseHlsVideo(video) {
  if (!video) return;
  const instance = HLS_INSTANCES.get(video);
  if (instance) {
    instance.destroy();
    HLS_INSTANCES.delete(video);
  }
  video.pause();
  video.removeAttribute("src");
  try { video.load(); } catch (_) {}
}

function startHlsVideo(video, source, autoplay = true) {
  if (!video || !source) return;
  releaseHlsVideo(video);
  video.controls = !video.classList.contains("mediaflow-preview");
  video.playsInline = true;
  video.muted = video.classList.contains("mediaflow-preview");

  const useNative = () => {
    video.src = source;
    video.load();
    if (autoplay) video.play().catch(() => {});
  };

  loadHlsLibrary().then(Hls => {
    if (!video.isConnected) return;
    if (Hls && Hls.isSupported()) {
      const instance = new Hls({enableWorker:true});
      HLS_INSTANCES.set(video, instance);
      instance.loadSource(source);
      instance.attachMedia(video);
      instance.on(Hls.Events.MANIFEST_PARSED, () => {
        if (autoplay && video.isConnected) video.play().catch(() => {});
      });
      instance.on(Hls.Events.ERROR, (_event, data) => {
        if (data && data.fatal) {
          video.dataset.streamError = "1";
          releaseHlsVideo(video);
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      useNative();
    } else {
      video.dataset.streamError = "1";
    }
  }).catch(() => {
    if (video.isConnected && video.canPlayType("application/vnd.apple.mpegurl")) useNative();
    else video.dataset.streamError = "1";
  });
}

function projectEmbedUrl(project, mode = "preview") {
  const preview = mode === "preview";
  if (project.platform === "youtube") {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: preview ? "1" : "0",
      controls: preview ? "0" : "1",
      playsinline: "1",
      rel: "0",
      modestbranding: "1",
      iv_load_policy: "3",
      disablekb: preview ? "1" : "0"
    });
    if (preview) {
      params.set("loop", "1");
      params.set("playlist", project.videoId);
    }
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.videoId)}?${params.toString()}`;
  }
  if (project.platform === "vimeo") {
    const params = new URLSearchParams({
      autoplay: "1",
      muted: preview ? "1" : "0",
      background: preview ? "1" : "0",
      loop: preview ? "1" : "0",
      autopause: "0",
      title: "0",
      byline: "0",
      portrait: "0",
      dnt: "1",
      playsinline: "1",
      controls: preview ? "0" : "1"
    });
    return `https://player.vimeo.com/video/${encodeURIComponent(project.videoId)}?${params.toString()}`;
  }
  return project.preview || "";
}

function fitPreviewFrame(frame, tileNode, project) {
  if (project.platform === "instagram") {
    frame.style.width = "100%";
    frame.style.height = "100%";
    return;
  }
  const rect = tileNode.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const tileRatio = rect.width / rect.height;
  const playerRatio = TILE_RATIOS[project.ratio] || (16 / 9);
  const over = 1.12; // oversize the player so letterbox bars inside the video can never show
  if (tileRatio > playerRatio) {
    frame.style.width = `${rect.width * over}px`;
    frame.style.height = `${rect.width * over / playerRatio}px`;
  } else {
    frame.style.height = `${rect.height * over}px`;
    frame.style.width = `${rect.height * over * playerRatio}px`;
  }
}

// Detects black bars baked into a thumbnail (when the browser lets us read the pixels) and crops them away.
function trimBars(image) {
  if (!("objectViewBox" in document.documentElement.style) || !image.naturalWidth) return;
  const probe = new Image();
  probe.crossOrigin = "anonymous";
  probe.onload = () => {
    try {
      const w = 96, h = Math.max(24, Math.round(96 * probe.naturalHeight / probe.naturalWidth));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const g = c.getContext("2d", {willReadFrequently:true}); g.drawImage(probe, 0, 0, w, h);
      const px = g.getImageData(0, 0, w, h).data;
      const dark = (idx, step, count, along) => { let n = 0; for (let i = 0; i < count; i++) { let sum = 0, max = 0; for (let j = 0; j < along; j++) { const p = idx(i, j) * 4, v = (px[p] + px[p + 1] + px[p + 2]) / 3; sum += v; max = Math.max(max, v); } if (sum / along < 12 && max < 40) n++; else break; } return n; };
      const top = dark((i, j) => i * w + j, 1, Math.floor(h * .3), w), bottom = dark((i, j) => (h - 1 - i) * w + j, 1, Math.floor(h * .3), w);
      const left = dark((i, j) => j * w + i, 1, Math.floor(w * .3), h), right = dark((i, j) => j * w + (w - 1 - i), 1, Math.floor(w * .3), h);
      if (!(top || bottom || left || right)) return;
      const pad = 1; // crop one extra sample so anti-aliased edges disappear too
      const t = top ? top + pad : 0, b = bottom ? bottom + pad : 0, l = left ? left + pad : 0, r = right ? right + pad : 0;
      image.style.objectViewBox = `inset(${(t / h * 100).toFixed(2)}% ${(r / w * 100).toFixed(2)}% ${(b / h * 100).toFixed(2)}% ${(l / w * 100).toFixed(2)}%)`;
    } catch (error) { /* cross-origin pixels not readable: the CSS zoom still covers small bars */ }
  };
  probe.src = image.currentSrc || image.src;
}

function mountProjectPreview(tileNode, project) {
  if (tileNode.dataset.ratio !== project.ratio) return;
  tileNode.querySelector(".tile-preview-frame")?.remove();
  const frame = document.createElement("iframe");
  frame.className = `tile-preview-frame ${project.platform}-preview-frame`;
  frame.title = `${project.title} preview`;
  frame.loading = "eager";
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.tabIndex = -1;
  frame.src = projectEmbedUrl(project, "preview");
  frame.style.pointerEvents = "none";
  fitPreviewFrame(frame, tileNode, project);
  tileNode.querySelector(".tile-media").appendChild(frame);
  tileNode.classList.add("has-embed-preview");
}

function openProjectPlayer(tileNode, project) {
  if (!project || !project.video) return;
  stopActive();
  lastFocusedTile = tileNode;
  const localMode = project.platform === "local" || project.platform === "cloudinary";
  const mediaflowMode = project.platform === "mediaflow";
  projectModal.querySelector(".project-modal-dialog").classList.toggle("local-mode", localMode);
  projectModalFrame.classList.toggle("local-mode", localMode);
  projectModal.querySelector(".project-modal-dialog").classList.toggle("mediaflow-mode", mediaflowMode);
  projectModalFrame.classList.toggle("mediaflow-mode", mediaflowMode);
  projectModalTitle.textContent = "";
  projectModalLink.href = project.video;
  projectModalLink.textContent = localMode ? "OPEN VIDEO ↗" : mediaflowMode ? "OPEN VIDEO STREAM ↗" : `OPEN ON ${project.platform.toUpperCase()} ↗`;
  projectModalFrame.replaceChildren();

  if (localMode) {
    const video = document.createElement("video");
    video.className = "project-player-frame local-player-frame";
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = /^(https?:)?\/\//i.test(project.video) ? project.video : new URL(project.video, document.baseURI).href;
    video.addEventListener("loadedmetadata", () => video.play().catch(() => {}), {once:true});
    projectModalFrame.appendChild(video);
    video.load();
  } else if (mediaflowMode) {
    const video = document.createElement("video");
    video.className = "project-player-frame mediaflow-player-frame";
    video.title = `${project.title} player`;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "auto";
    projectModalFrame.appendChild(video);
    startHlsVideo(video, project.video, true);
  } else {
    const frame = document.createElement("iframe");
    frame.className = `project-player-frame ${project.platform}-player-frame`;
    frame.title = `${project.title} player`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = projectEmbedUrl(project, "full");
    projectModalFrame.appendChild(frame);
  }
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("player-open");
  projectModal.querySelector(".project-modal-close").focus({preventScroll:true});
}

function closeProjectPlayer() {
  if (!projectModal.classList.contains("open")) return;
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  const mediaflowVideo = projectModalFrame.querySelector(".mediaflow-player-frame");
  if (mediaflowVideo) releaseHlsVideo(mediaflowVideo);
  projectModalFrame.replaceChildren();
  projectModalFrame.classList.remove("local-mode", "mediaflow-mode");
  projectModal.querySelector(".project-modal-dialog").classList.remove("local-mode", "mediaflow-mode");
  document.body.classList.remove("player-open");
  if (lastFocusedTile?.isConnected) lastFocusedTile.focus({preventScroll:true});
  lastFocusedTile = null;
}

function activate(tileNode) {
  if (!tileNode || activeTile === tileNode) return;
  stopActive();
  activeTile = tileNode;
  tileNode.classList.add("is-active");
  document.body.classList.add("has-active");
  if (tileNode.classList.contains("reel-tile")) {
    mountReel(tileNode, false);
  } else {
    const project = projects.find(item => item.id === tileNode.dataset.id);
    if ((project?.platform === "local" || project?.platform === "cloudinary") && project.ratio === tileNode.dataset.ratio) {
      const localPreview = tileNode.querySelector(".local-preview");
      if (localPreview) {
        const source = new URL(localPreview.dataset.src || project.preview, document.baseURI).href;
        if (localPreview.src !== source) {
          localPreview.src = source;
          localPreview.load();
        }
        localPreview.play().catch(() => {});
      }
    } else if (project?.platform === "mediaflow" && project.ratio === tileNode.dataset.ratio) {
      startHlsVideo(tileNode.querySelector(".mediaflow-preview"), project.video, true);
    } else if (project?.platform && project.ratio === tileNode.dataset.ratio) {
      mountProjectPreview(tileNode, project);
    } else {
      tileNode.querySelector(".hover-video")?.play().catch(() => {});
    }
  }
  noteTimer = window.setTimeout(() => showNote(tileNode), 650);
  clearTimeout(dimTimer);
  dimTimer = window.setTimeout(() => document.body.classList.add("dim"), 800);
}

function openReel(tileNode) {
  if (activeTile !== tileNode) {
    stopActive();
    activeTile = tileNode;
    tileNode.classList.add("is-active");
    document.body.classList.add("has-active");
  }
  mountReel(tileNode, true);
}

function bindTiles() {
  track.querySelectorAll(".reel-poster").forEach(image => {
    image.addEventListener("error", () => image.remove(), {once:true});
  });
  track.querySelectorAll(".tile-poster").forEach(image => {
    const showThumbnailPlaceholder = () => {
      const media = image.closest(".tile-media");
      image.remove();
      if (media && !media.querySelector(".placeholder-mark")) {
        const mark = document.createElement("span");
        mark.className = "placeholder-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = image.dataset.placeholder || "";
        media.prepend(mark);
      }
    };
    const advanceThumbnail = () => {
      const fallbacks = (image.dataset.fallbacks || "").split("|").filter(Boolean);
      const next = fallbacks.shift();
      if (next) {
        image.dataset.fallbacks = fallbacks.join("|");
        image.src = next;
      } else {
        showThumbnailPlaceholder();
      }
    };
    image.addEventListener("error", advanceThumbnail);
    image.addEventListener("load", () => {
      // YouTube may return a 120×90 placeholder with HTTP 200. Treat it as
      // unavailable even when it is the final fallback, then show a real tile placeholder.
      if (image.currentSrc.includes("img.youtube.com") && image.naturalWidth <= 120) {
        advanceThumbnail();
        return;
      }
      trimBars(image);
    });
  });
  projectModal.querySelectorAll("[data-close-project]").forEach(node => {
    node.addEventListener("click", closeProjectPlayer);
  });
  projectModal.querySelector(".project-modal-close").addEventListener("click", closeProjectPlayer);
  projectModalLink.addEventListener("click", event => event.stopPropagation());
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeProjectPlayer();
  });
  track.querySelectorAll(".info-copy").forEach(panel => {
    panel.addEventListener("mouseenter", () => activateInfoPanel(panel));
    panel.addEventListener("mouseleave", () => deactivateInfoPanel(panel));
    panel.addEventListener("focusin", () => activateInfoPanel(panel));
    panel.addEventListener("focusout", event => {
      if (!panel.contains(event.relatedTarget)) deactivateInfoPanel(panel);
    });
  });
  track.querySelectorAll(".tile").forEach(tileNode => {
    tileNode.addEventListener("mouseenter", () => {
      clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => activate(tileNode), 180);
    });
    tileNode.addEventListener("mouseleave", () => {
      clearTimeout(hoverTimer);
      if (activeTile === tileNode && !tileNode.classList.contains("is-full")) stopActive();
    });
    tileNode.addEventListener("focus", () => activate(tileNode));
    tileNode.addEventListener("blur", () => {
      if (activeTile === tileNode && !tileNode.classList.contains("is-full")) stopActive();
    });
    tileNode.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      if (tileNode.classList.contains("reel-tile")) {
        openReel(tileNode);
      } else {
        const project = projects.find(item => item.id === tileNode.dataset.id);
        if (project?.video) openProjectPlayer(tileNode, project);
      }
    });
    tileNode.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (tileNode.classList.contains("reel-tile")) openReel(tileNode);
        else {
          const project = projects.find(item => item.id === tileNode.dataset.id);
          if (project?.video) openProjectPlayer(tileNode, project);
        }
      }
    });
  });
}

function measure() {
  const first = track.querySelector('.world-run[data-copy="0"]');
  const middle = middleRun();
  const reel = middle?.querySelector(".reel-tile");
  if (!first || !middle || !reel) return;
  cycleWidth = middle.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const rect = reel.getBoundingClientRect();
  const center = rect.left - viewport.getBoundingClientRect().left + viewport.scrollLeft + rect.width / 2;
  const initial = cycleWidth + center - viewport.clientWidth / 2;
  viewport.scrollLeft = initial;
  targetScroll = initial;
}

function rebase() {
  if (!cycleWidth) return;
  const current = viewport.scrollLeft;
  if (current < cycleWidth * .5) {
    viewport.scrollLeft = current + cycleWidth;
    targetScroll += cycleWidth;
  } else if (current > cycleWidth * 1.5) {
    viewport.scrollLeft = current - cycleWidth;
    targetScroll -= cycleWidth;
  }
}

function animate() {
  const current = viewport.scrollLeft;
  const delta = targetScroll - current;
  const factor = 1 - Math.pow(.001, 16 / 1000);
  if (Math.abs(delta) < .5) {
    viewport.scrollLeft = targetScroll;
    rebase();
    animationFrame = 0;
    motionBlurBoost = 1;
    return;
  }
  viewport.scrollLeft = current + delta * factor;
  rebase();
  animationFrame = requestAnimationFrame(animate);
}

function scrollToX(value, navigationFlight = false) {
  targetScroll = value;
  if (navigationFlight) motionBlurBoost = 1.25;
  if (!animationFrame) animationFrame = requestAnimationFrame(animate);
}

function goToAnchor(name) {
  const node = middleRun()?.querySelector(`[data-anchor="${name}"]`);
  if (!node) return;
  const rect = node.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  scrollToX(viewport.scrollLeft + center - viewport.clientWidth / 2, true);
}

function goToReel() {
  const node = middleRun()?.querySelector(".reel-tile");
  if (!node) return;
  const rect = node.getBoundingClientRect();
  scrollToX(viewport.scrollLeft + rect.left + rect.width / 2 - viewport.clientWidth / 2, true);
}

viewport.addEventListener("wheel", event => {
  let dx = event.deltaX;
  let dy = event.deltaY;
  if (event.deltaMode === 1) { dx *= 16; dy *= 16; }
  if (event.deltaMode === 2) { dx *= viewport.clientWidth; dy *= viewport.clientWidth; }
  const amount = Math.abs(dx) > Math.abs(dy) ? dx : dy;
  if (!amount) return;
  event.preventDefault();
  scrollToX(targetScroll + amount * 1.2);
}, {passive:false});

viewport.addEventListener("scroll", () => {
  if (!animationFrame) rebase();
});

viewport.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch" || event.target.closest(".tile,.info-copy,.main-nav")) return;
  dragging = true;
  dragX = event.clientX;
  dragScroll = viewport.scrollLeft;
  viewport.classList.add("is-dragging");
  viewport.setPointerCapture(event.pointerId);
  stopActive();
});
viewport.addEventListener("pointermove", event => {
  if (!dragging) return;
  viewport.scrollLeft = dragScroll - (event.clientX - dragX);
  targetScroll = viewport.scrollLeft;
  rebase();
});
function endDrag() {
  dragging = false;
  viewport.classList.remove("is-dragging");
}
viewport.addEventListener("pointerup", endDrag);
viewport.addEventListener("pointercancel", endDrag);

viewport.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") { event.preventDefault(); scrollToX(targetScroll + 420); }
  if (event.key === "ArrowLeft") { event.preventDefault(); scrollToX(targetScroll - 420); }
  if (event.key === "Home") { event.preventDefault(); goToReel(); }
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    const destination = button.dataset.go;
    if (destination === "showreel") goToReel();
    else goToAnchor(destination);
  });
});

render();
bindTiles();
requestAnimationFrame(() => {
  measure();
  setWallGradientPositions();
});
window.addEventListener("resize", () => requestAnimationFrame(() => {
  measure();
  setWallGradientPositions();
}));

/* Subtle horizontal motion blur. Navigation flights get a small extra lift;
   the filter fades away as soon as horizontal movement settles. */
document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="mblur" x="-18%" y="-8%" width="136%" height="116%" color-interpolation-filters="sRGB"><feGaussianBlur id="mblurStd" stdDeviation="0 0"/></filter></svg>');
(function motionBlur() {
  const std = document.querySelector("#mblurStd");
  let last = viewport.scrollLeft, amount = 0, active = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  (function loop() {
    const current = viewport.scrollLeft;
    let dx = current - last;
    last = current;
    if (cycleWidth && Math.abs(dx) > cycleWidth * .3) dx = 0; // ignore seamless-loop rebasing
    const target = reduced.matches ? 0 : Math.min(3.2, Math.abs(dx) * .065 * motionBlurBoost);
    amount += (target - amount) * (target > amount ? .38 : .17);
    if (amount > .28) {
      std.setAttribute("stdDeviation", `${amount.toFixed(2)} 0.025`);
      if (!active) { viewport.style.filter = "url(#mblur)"; active = true; }
    } else if (active) {
      std.setAttribute("stdDeviation", "0 0");
      viewport.style.filter = "";
      active = false;
      amount = 0;
    }
    requestAnimationFrame(loop);
  })();
})();
