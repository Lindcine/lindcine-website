/* LINDCINE v26 — organic edge-to-edge horizontal film wall.
   Edit the projects array to add real stills, previews and links. */
const REEL_ID = "994186610";
const REEL_RATIO = 2.35;

const projects = [
  {id:"doc",title:"The Beauty of Golf",ratio:"2-35",platform:"vimeo",videoId:"746774915",video:"https://vimeo.com/746774915",image:"beauty-of-golf-poster.png",note:"Gold, light and the details between.",noteType:"A STUDY IN LIGHT"},
  {id:"commercial",title:"Lukas Graham — Øresundsbron",ratio:"16-9",platform:"youtube",videoId:"sKuBbALwygs",video:"https://www.youtube.com/watch?v=sKuBbALwygs",image:"lukas-graham-oresundsbron-poster.png",note:"A beat, a face, a moment that stays.",noteType:"MUSIC & MOVEMENT"},
  {id:"light",title:"KTH, Oscar",ratio:"16-9",platform:"youtube",videoId:"XnGmN8iuQmk",video:"https://www.youtube.com/watch?v=XnGmN8iuQmk",image:"https://img.youtube.com/vi/XnGmN8iuQmk/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/XnGmN8iuQmk/hqdefault.jpg",note:"An idea begins with a conversation.",noteType:"A PORTRAIT"},
  {id:"people",title:"Lärargalan 2023",ratio:"16-9",platform:"youtube",videoId:"f3GqDRXFZ_Y",video:"https://www.youtube.com/watch?v=f3GqDRXFZ_Y",image:"https://img.youtube.com/vi/f3GqDRXFZ_Y/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/f3GqDRXFZ_Y/hqdefault.jpg",note:"A room full of people making a difference.",noteType:"A NIGHT TO REMEMBER"},
  {id:"wedding",title:"Spritfabriken — EBO",ratio:"16-9",platform:"youtube",videoId:"q4J1hM7gOYU",video:"https://www.youtube.com/watch?v=q4J1hM7gOYU",image:"spritfabriken-building-ebo-poster.png",note:"Character lives in the details.",noteType:"A SENSE OF PLACE"},
  {id:"spritfabriken-boe-2",title:"Spritfabriken — EBO (film 2)",ratio:"16-9",platform:"youtube",videoId:"pmxO57I8vyI",video:"https://www.youtube.com/watch?v=pmxO57I8vyI&t=1s",image:"spritfabriken-workers-ebo-poster.png",note:"A closer look inside the project.",noteType:"A SENSE OF PLACE"},
  {id:"narrative",title:"Vattenfall, Fjärrvärme",ratio:"16-9",platform:"vimeo",videoId:"772037309",video:"https://vimeo.com/772037309",image:"vattenfall-fjarrvarme-poster.jpg",note:"Energy, just beneath the surface.",noteType:"A DIFFERENT CURRENT"},
  {id:"selected",title:"Aleris, Art Clinic",ratio:"16-9",platform:"youtube",videoId:"O1T5kZkfx6U",video:"https://www.youtube.com/watch?v=O1T5kZkfx6U",image:"artclinic-poster.png",note:"Quiet precision. Human stories.",noteType:"PEOPLE FIRST"},
  {id:"hostprommis",title:"Höstprommis",ratio:"1",platform:"local",video:"hostprommis.mp4",image:"hostprommis-poster.jpg",preview:"hostprommis.mp4",previewPoster:"hostprommis-poster.jpg"},
  {id:"brand",title:"Skånetrafiken",ratio:"16-9",platform:"youtube",videoId:"UMjSnObIrWg",video:"https://www.youtube.com/watch?v=UMjSnObIrWg",image:"skanetrafiken-poster.png",note:"The everyday, in motion.",noteType:"A REGION IN MOTION"},
  {id:"bts",title:"Demokrati Pågår",ratio:"16-9",platform:"youtube",videoId:"DoNzgCG3Fgs",video:"https://www.youtube.com/watch?v=DoNzgCG3Fgs",image:"demokrati-pagar-poster.png",note:"A big idea, brought down to earth.",noteType:"IDEAS IN ACTION"},
  {id:"campaign",title:"Demokrativerkstaden",ratio:"16-9",platform:"youtube",videoId:"voEMRubg3p8",video:"https://www.youtube.com/watch?v=voEMRubg3p8",image:"https://img.youtube.com/vi/voEMRubg3p8/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/voEMRubg3p8/hqdefault.jpg",note:"Democracy is something we do together.",noteType:"PARTICIPATION"},
  {id:"events",title:"Uppdrag Ledamot",ratio:"16-9",platform:"youtube",videoId:"g80oZRFmm_E",video:"https://www.youtube.com/watch?v=g80oZRFmm_E",image:"https://img.youtube.com/vi/g80oZRFmm_E/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/g80oZRFmm_E/hqdefault.jpg",note:"A closer look at the work behind the role.",noteType:"BEHIND THE ROLE"},
  {id:"chasing",title:"Väddö Gårdsmejeri",ratio:"2-35",platform:"youtube",videoId:"uZfV9U9B7TA",video:"https://www.youtube.com/watch?v=uZfV9U9B7TA",image:"vaddo-poster.png",note:"A place, a rhythm, a little breathing room.",noteType:"A SMALL OBSERVATION"},
  {id:"music",title:"KTH, Innovation",ratio:"16-9",platform:"youtube",videoId:"wR9AfemNIOM",video:"https://www.youtube.com/watch?v=wR9AfemNIOM",image:"kth-innovation-poster.jpg",fallbackImage:"https://img.youtube.com/vi/wR9AfemNIOM/hqdefault.jpg",note:"Curiosity turning into possibility.",noteType:"A STARTING POINT"},
  {id:"docfilm",title:"Skin — Short Film",ratio:"2-35",platform:"vimeo",videoId:"239191351",video:"https://vimeo.com/239191351",image:"https://vumbnail.com/239191351.jpg",note:"A story told in gestures and atmosphere.",noteType:"SHORT FILM"},
  {id:"new01",title:"Tele2",ratio:"16-9",platform:"youtube",videoId:"97A397zoDRQ",video:"https://www.youtube.com/watch?v=97A397zoDRQ",image:"tele2-project01-poster.png"},

  {id:"new03",title:"Project 03",ratio:"16-9",platform:"mediaflow",videoId:"03LEWFM2AD",video:"https://m.mediaflow.com/m3u8/03LEWFM2AD?multiRes=1",image:"project03-poster.jpg",posterText:""},
  {id:"new04",title:"Project 04",ratio:"16-9",platform:"vimeo",videoId:"420217296",video:"https://vimeo.com/420217296",image:"project04-poster.jpg"},
  {id:"vimeo-905568898",title:"Unibet",ratio:"16-9",platform:"vimeo",videoId:"905568898",video:"https://vimeo.com/905568898",image:"unibet-poster.png"},
  {id:"vimeo-894024734",title:"Airforestry",ratio:"16-9",platform:"vimeo",videoId:"894024734",video:"https://vimeo.com/894024734",image:"project06-poster.jpg"},
  {id:"picadeli",title:"Picadeli",ratio:"16-9",platform:"youtube",videoId:"7bjct80YFVU",video:"https://www.youtube.com/watch?v=7bjct80YFVU",image:"picadeli-poster.png"},
  {id:"new05",title:"Project 05",ratio:"16-9",platform:"youtube",videoId:"rEvU1r6oW34",video:"https://www.youtube.com/watch?v=rEvU1r6oW34",image:"https://img.youtube.com/vi/rEvU1r6oW34/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/rEvU1r6oW34/hqdefault.jpg"},
  {id:"new06",title:"Project 06",ratio:"16-9",platform:"youtube",videoId:"SRKoVi9C5b8",video:"https://www.youtube.com/watch?v=SRKoVi9C5b8",image:"kth-srko-poster.jpg",fallbackImage:"https://img.youtube.com/vi/SRKoVi9C5b8/hqdefault.jpg"},
  {id:"new07",title:"Project 07",ratio:"2-35",platform:"youtube",videoId:"Zq7xl2nZD2M",video:"https://www.youtube.com/watch?v=Zq7xl2nZD2M",image:"https://img.youtube.com/vi/Zq7xl2nZD2M/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/Zq7xl2nZD2M/hqdefault.jpg"},
  {id:"new08",title:"ZlideOn",ratio:"16-9",platform:"youtube",videoId:"j-7in2cY4rA",video:"https://www.youtube.com/watch?v=j-7in2cY4rA",image:"zlideon-poster.png"},
  {id:"new09",title:"NICK’S",ratio:"16-9",platform:"youtube",videoId:"acMafsKQiK8",video:"https://www.youtube.com/watch?v=acMafsKQiK8",image:"nicks-poster.png"},
  {id:"new10",title:"Adelis / Puuilo",ratio:"16-9",platform:"youtube",videoId:"lcQXgpyjHrw",video:"https://www.youtube.com/watch?v=lcQXgpyjHrw",image:"adelis-puuilo-poster.png"},
  {id:"new11",title:"Project 11",ratio:"2-35",platform:"youtube",videoId:"hHhT0DtJwB4",video:"https://www.youtube.com/watch?v=hHhT0DtJwB4",image:"https://img.youtube.com/vi/hHhT0DtJwB4/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/hHhT0DtJwB4/hqdefault.jpg"},
  {id:"ll-fest",title:"LL Fest",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",image:"LL_Fest-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",previewPoster:"LL_Fest-poster.jpg"},
  {id:"salen-insta",title:"Sälen",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",image:"Sälen_Insta_1_1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",previewPoster:"Sälen_Insta_1_1-poster.jpg"},
  {id:"visby",title:"Visby",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",image:"VISBY_1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",previewPoster:"VISBY_1-poster.jpg"},
  {id:"your-mind-festival",title:"Your Mind Festival 2026",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",image:"your-mind-festival-poster.png",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",previewPoster:"your-mind-festival-poster.png"},
  {id:"kolmarden",title:"Kolmården Insta 1_1",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",image:"Kolmarden_Insta_1_1_hd-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",previewPoster:"Kolmarden_Insta_1_1_hd-poster.jpg"},
  {id:"graded-v1",title:"GRADED V1",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",image:"graded-v1-poster.jpg",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",previewPoster:"graded-v1-poster.jpg"},
  {id:"nordea-facebook-reel",title:"Nordea",ratio:"16-9",platform:"facebook",video:"https://www.facebook.com/reel/584696052619871",videoId:"584696052619871",image:"nordea-poster.png",note:"A moment that brings people together.",noteType:"BRAND FILM"}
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

  // Supplied/local posters are authored master assets. Never silently replace
  // them with platform thumbnails: repeated branded placements must stay identical.
  const isRemotePlatformPoster = /^https?:\/\//i.test(project.image);
  const fallbacks = [];
  if (isRemotePlatformPoster && project.platform === "youtube" && project.videoId) {
    const id = encodeURIComponent(project.videoId);
    fallbacks.push(
      `https://img.youtube.com/vi/${id}/sddefault.jpg`,
      `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      `https://img.youtube.com/vi/${id}/0.jpg`,
      `https://img.youtube.com/vi/${id}/mqdefault.jpg`
    );
  } else if (isRemotePlatformPoster && project.fallbackImage) {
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
  const brandOverlay = project.id === "light"
    ? `<img class="brand-logo-overlay brand-logo-kth" src="kth-oscar-logo-navy.png" alt="KTH Vetenskap och Konst" loading="lazy" decoding="async">`
    : project.id === "new03"
      ? `<img class="brand-logo-overlay brand-logo-nykvarn" src="nykvarn-kommun-logo-transparent.png" alt="Nykvarns kommun" loading="lazy" decoding="async">`
      : "";
  const platformData = project.platform
    ? `data-platform="${esc(project.platform)}" data-video-id="${esc(project.videoId)}" data-video-url="${esc(project.video)}"`
    : "";
  const note = project.note && COMMENT_PROJECT_IDS.has(project.id)
    ? `data-note="${esc(project.note)}" data-note-type="${esc(project.noteType || "A NOTE")}"`
    : "";
  return `<article class="tile ${ratio} ${extra}" style="${placement}" data-id="${esc(project.id)}" data-ratio="${esc(tileRatio)}" data-sequence="${project.placementSequence ?? ""}" data-cycle="${project.placementCycle ?? ""}" ${platformData} ${note} tabindex="0" role="button" aria-label="Open project film">
    <div class="tile-media">${image}${preview}${brandOverlay}</div>
  </article>`;
}

function reelTile() {
  return `<article class="tile reel-tile" data-id="showreel" data-anchor="showreel" tabindex="0" role="button" aria-label="Play cinematography showreel">
    <img class="reel-poster" src="reel-poster.jpg" alt="Lucas Lindgren cinematography showreel thumbnail" loading="eager" decoding="async">
    <div class="reel-invite"><span class="reel-play">▶</span><span class="reel-label">WATCH SHOWREEL</span></div>
  </article>`;
}

/* ---- Layout v5. Fine mosaic. All widths/heights in svh. Page = top layer (26) + middle layer (48) + bottom layer (26).
   Each layer is an endless sequence of random "blocks". A block is one tile, or a tree of tiles stacked
   (same width, heights ∝ 1/ratio) or side by side (same height, widths ∝ ratio), so EVERY tile is an exact
   16:9 / 2.35:1 / 1:1 / 4:3 rectangle with no gaps. Layers are phase-shifted until no vertical edge runs
   through more than ~half the page. Info areas are stair-stepped holes: left and right side tiles stop at
   different x per row, and the two sides split the height differently. ---- */
const TILE_RATIOS = {"16-9":16/9, "2-35":2.35, "1":1, "4-3":4/3};
const T = 2320, HT = 26, HM = 48, HB = 26, PANEL = REEL_RATIO*HM, ISL = 210;
let seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
// One complete ratio cycle mirrors the actual catalogue. This is shared by
// the whole first world, so all 34 projects can be placed once before a cycle
// repeats, including all four square films (not just Höstprommis).
const ratioPattern = (() => {
  const base = projects.map(p => p.ratio).filter(r => TILE_RATIOS[r]);
  for (let attempt = 0; attempt < 2000; attempt++) {
    const a = base.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
    }
    let ok = true;
    for (let i = 0; i < a.length; i++) {
      if (a[i] === a[(i + 1) % a.length]) { ok = false; break; }
    }
    if (ok) return a;
  }
  return base;
})();
function pickRatio(ctx) {
  const k = ratioPattern[ctx.length % ratioPattern.length];
  ctx.push(k);
  return k;
}
const rho = n => n.leaf ? TILE_RATIOS[n.leaf] : n.h ? n.h.reduce((a,c) => a + rho(c), 0) : 1 / n.v.reduce((a,c) => a + 1/rho(c), 0);
function leaves(n, x, y, w, h, out) {
  if (n.leaf) { out.push({x, y, w, h}); return; }
  if (n.h) { const s = rho(n); let cx = x; n.h.forEach(c => { const cw = w * rho(c) / s; leaves(c, cx, y, cw, h, out); cx += cw; }); }
  else { const s = n.v.reduce((a,c) => a + 1/rho(c), 0); let cy = y; n.v.forEach(c => { const ch = h * (1/rho(c)) / s; leaves(c, x, cy, w, ch, out); cy += ch; }); }
}
function genNode(ctx, depth, stackOK) {
  const x = rand();
  if (depth === 0 || x < .28) return {leaf: pickRatio(ctx)};
  if (stackOK && x < .66) {
    const count = rand() < .88 ? 2 : 3;
    return {v: Array.from({length: count}, () => genNode(ctx, depth - 1, false))};
  }
  return {h: [genNode(ctx, depth - 1, true), genNode(ctx, depth - 1, true)]};
}
function okBlock(b, H) {
  const out = [];
  leaves(b, 0, 0, H * rho(b), H, out);
  // Keep a practical minimum so footage remains legible; reject dense mini-tile clusters.
  return out.length > 0 && out.length <= 4 && out.every(r => r.h >= 10.5 && r.w >= 20 && r.h <= 30 && r.w <= 72);
}
const genMid = ctx => {
  for (let tries = 0; ; tries++) {
    const c = ctx.slice();
    // More nested subdivisions create a finer, more editorial mosaic.
    const depth = rand() < .32 ? 3 : 2;
    const b = genNode(c, depth, true);
    if (okBlock(b, HM)) { ctx.splice(0, ctx.length, ...c); return b; }
    if (tries > 5000) { const fallback = {leaf: pickRatio(ctx)}; return fallback; }
  }
};
const genEdge = (ctx, H) => {
  for (let tries = 0; ; tries++) {
    const c = ctx.slice();
    const mode = rand();
    let b;
    if (mode < .38) {
      // Occasional short runs; avoid long chains of tiny tiles.
      const count = rand() < .58 ? 2 : 3;
      b = {h:Array.from({length:count}, () => ({leaf:pickRatio(c)}))};
    } else if (mode < .61) {
      // Occasional two-tier stack; alternate the two wide formats so the
      // stacked pair does not read like duplicated cards.
      const first = pickRatio(c);
      const second = pickRatio(c);
      b = {v:[{leaf:first},{leaf:second}]};
    } else if (mode < .94) {
      b = genNode(c, rand() < .30 ? 3 : 2, true);
    } else {
      b = {leaf:pickRatio(c)};
    }
    if (okBlock(b, H)) { ctx.splice(0, ctx.length, ...c); return b; }
    if (tries > 5000) { const fallback = {leaf: pickRatio(ctx)}; return fallback; }
  }
};
function makeSeq(H, target, tol, gen, sharedContext) {
  // A single deterministic pass is enough: flex scales the final block run to
  // the target width. Avoid thousands of retries that would consume ratio
  // slots without rendering them and break the unique-first project cycle.
  const list = [];
  let sum = 0;
  while (sum < target) {
    const block = gen(sharedContext);
    list.push(block);
    sum += H * rho(block);
  }
  return list;
}
function rangeList(lo, hi, h, context = []) {
  const list = [];
  let sum = 0;
  // Keep the first catalogue ratio sequence intact. The final tile may extend
  // a row slightly beyond the preferred width, but stays within the island.
  while (sum * h < lo) {
    const ratio = pickRatio(context);
    list.push(ratio);
    sum += TILE_RATIOS[ratio];
  }
  return list;
}
const sumOf = list => list.reduce((a,k) => a + TILE_RATIOS[k], 0);
function splitHeight() { // Unequal, shifting cuts keep the information islands from reading as a grid.
  const cuts = [0, HM];
  while (cuts.length < 5) {
    const sorted = cuts.slice().sort((a,b) => a-b);
    let best = null, span = 0;
    for (let i=0;i<sorted.length-1;i++) if (sorted[i+1]-sorted[i] > span) { span=sorted[i+1]-sorted[i]; best=(sorted[i]+sorted[i+1])/2; }
    cuts.push(best + (rand()-.5)*Math.min(2.4, span*.12));
  }
  cuts.sort((a,b)=>a-b);
  return cuts.slice(1).map((v,i)=>v-cuts[i]);
}
function layerEvents(blocks, H, y0, total, out = []) {
  const s = total / blocks.reduce((a,b) => a + H * rho(b), 0); let x = 0;
  blocks.forEach(b => { const bw = H * rho(b) * s, lv = []; leaves(b, x, y0, bw, H, lv); lv.forEach(r => out.push({x: r.x, y0: r.y, y1: r.y + r.h}, {x: r.x + r.w, y0: r.y, y1: r.y + r.h})); x += bw; });
  return out;
}
function hasLongSeam(ev) { // reject an almost-continuous vertical edge ≥55svh
  const sorted = ev.map(e => ({
    x: ((e.x % T) + T) % T,
    y0: e.y0,
    y1: e.y1
  })).sort((a,b) => a.x - b.x);
  const groups = [];
  for (const e of sorted) {
    let g = groups[groups.length - 1];
    if (!g || e.x - g.startX >= 1.2) {
      g = {startX:e.x, intervals:[]};
      groups.push(g);
    }
    g.intervals.push([e.y0,e.y1]);
  }
  // Also test edges that coincide across the infinite-loop seam at x=0/T.
  if (groups.length > 1 && groups[0].startX + T - sorted[sorted.length-1].x < 1.2) {
    groups[0].intervals.push(...groups.pop().intervals);
  }
  for (const g of groups) {
    const intervals = g.intervals.sort((a,b) => a[0] - b[0]);
    let cur = null, best = 0;
    for (const [a,b] of intervals) {
      if (cur && a <= cur[1] + .01) cur[1] = Math.max(cur[1],b);
      else cur = [a,b];
      best = Math.max(best,cur[1]-cur[0]);
      if (best >= 55) return true;
    }
  }
  return false;
}
const shifted = (ev, d) => ev.map(e => ({x: (((e.x - d) % T) + T) % T, y0: e.y0, y1: e.y1}));
function chooseShift(layerEv, midEv) { for (let i = 0; i < 4000; i++) { const d = rand() * T; if (!hasLongSeam(shifted(layerEv, d).concat(midEv))) return d; } return 0; }
function buildPlan() {
  const ratioContext = [];
  const mk = (H, target, tol, gen) => makeSeq(H, target, tol, gen, ratioContext);
  const plan = {top: [], bottom: [], mid: []};
  const free = T - PANEL - 3*ISL, wts = [0,1,2,3].map(() => .92 + rand()*.16), ws = wts.reduce((a,b) => a + b, 0), midEv = [];
  let x = 0, si = 0;
  for (const o of ["seg","reel","seg","about","seg","rightnow","seg","contact"]) {
    if (o === "seg") { const w = free * wts[si++] / ws; const blocks = mk(HM, w, .0005, c => genMid(c)); plan.mid.push({kind:"seg", w, blocks});
      const ev = layerEvents(blocks, HM, HT, w); ev.forEach(e => midEv.push({x: e.x + x, y0: e.y0, y1: e.y1})); x += w; }
    else if (o === "reel") { plan.mid.push({kind:"reel", w: PANEL}); midEv.push({x, y0: HT, y1: HT+HM}, {x: x+PANEL, y0: HT, y1: HT+HM}); x += PANEL; }
    else {
      const isl = {kind: o, w: ISL, L: [], R: []};
      for (const side of ["L","R"]) {
        let y = HT;
        const sideContext = ratioContext;
        splitHeight().forEach(h => {
          const list = rangeList(26, 52, h, sideContext), wd = sumOf(list) * h;
          const x0 = side === "L" ? x : x + ISL - wd;
          let c = 0;
          for (const k of [...list, null]) {
            midEv.push({x: x0 + c*h, y0: y, y1: y + h});
            if (k) c += TILE_RATIOS[k];
          }
          isl[side].push({h, list});
          y += h;
        });
      }
      plan.mid.push(isl); x += ISL;
    }
  }
  plan.top = mk(HT, T, .0003, c => genEdge(c, HT));
  plan.bottom = mk(HB, T, .0003, c => genEdge(c, HB));
  plan.dT = chooseShift(layerEvents(plan.top, HT, 0, T), midEv); plan.dB = chooseShift(layerEvents(plan.bottom, HB, HT+HM, T), midEv);
  return plan;
}
//--pure-end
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
const SECONDARY_PRIORITY_IDS = new Set(["wedding", "spritfabriken-boe-2"]);
const DEFERRED_PROJECT_IDS = new Set(["campaign"]);
const projectPools = Object.fromEntries(ratioKeys.map(ratio => [
  ratio,
  projects.filter(p => p.ratio === ratio && p.platform && p.video && (p.image || ["instagram","mediaflow","local","cloudinary","facebook"].includes(p.platform)))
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
  const allowed = new Set(["16-9", "2-35", "1", "4-3"]);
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

  // First, give the requested priority films the largest available slots in
  // the middle band, balancing area against proximity to the showreel.
  const middleSlots = [...run.querySelectorAll('.mid .mseg .tile[data-ratio]:not(.reel-tile)')];
  const chosenPriorityPositions = [];
  const orderedPriorities = PRIORITY_PROJECT_ORDER.map(id => projects.find(p => p.id === id)).filter(Boolean);
  for (const project of orderedPriorities) {
    let candidates = [...unused].filter(slot => slot.dataset.ratio === project.ratio && middleSlots.includes(slot));
    if (!candidates.length) candidates = [...unused].filter(slot => slot.dataset.ratio === project.ratio && slot.closest('.mid'));
    if (!candidates.length) candidates = [...unused].filter(slot => slot.dataset.ratio === project.ratio);
    if (!candidates.length) throw new Error(`No matching layout slot for priority project ${project.title} (${project.ratio})`);
    candidates.sort((a,b) => {
      const pa=position(a), pb=position(b);
      const da=distance(pa,reelCenter), db=distance(pb,reelCenter);
      const nearA=chosenPriorityPositions.reduce((m,p)=>Math.min(m,distance(pa,p)),Infinity);
      const nearB=chosenPriorityPositions.reduce((m,p)=>Math.min(m,distance(pb,p)),Infinity);
      // Proximity to the showreel is the primary objective; area is only a
      // tie-breaker. Keep the priority group distributed around the reel.
      const scoreA=pa.area*.28-da*2.35-(nearA<25?(25-nearA)*.42:0);
      const scoreB=pb.area*.28-db*2.35-(nearB<25?(25-nearB)*.42:0);
      return scoreB-scoreA;
    });
    const slot=candidates[0], pos=position(slot);
    applyProjectToSlot(slot, project, sequence++);
    unused.delete(slot); assigned.push({project,slot,pos}); chosenPriorityPositions.push(pos);
    projectPositions.set(project.id,[pos]);
  }

  // Place every remaining film exactly once before permitting any repeat.
  // Farthest-point selection spreads these unique placements across the wall
  // instead of creating dense little sub-grids beside the priority cluster.
  const secondary = projects.filter(p => SECONDARY_PRIORITY_IDS.has(p.id));
  const remainingProjects = projects.filter(p => !PRIORITY_PROJECT_IDS.has(p.id) && !SECONDARY_PRIORITY_IDS.has(p.id));
  for (let i=remainingProjects.length-1;i>0;i--) { const j=Math.floor(rand()*(i+1)); [remainingProjects[i],remainingProjects[j]]=[remainingProjects[j],remainingProjects[i]]; }
  remainingProjects.unshift(...secondary);
  const EBO_PAIR_IDS = new Set(["wedding", "spritfabriken-boe-2"]);
  const EBO_MIN_DISTANCE = 88; // keep the two Spritfabriken films well apart in the mosaic
  for (const project of remainingProjects) {
    const candidates=[...unused].filter(slot=>slot.dataset.ratio===project.ratio);
    if (!candidates.length) throw new Error(`Not enough unique slots for ${project.title} (${project.ratio})`);
    candidates.sort((a,b)=>{
      const pa=position(a), pb=position(b);
      // Fill the earliest available columns after the priority cluster around
      // the reel. This makes the first spatial pass across the wall catalogue-
      // complete; repeats are not allowed to start while unique films remain.
      const eboA = assigned.filter(x=>EBO_PAIR_IDS.has(x.project.id) && x.project.id!==project.id);
      const eboPenaltyA = EBO_PAIR_IDS.has(project.id) && eboA.length
        ? Math.max(0,EBO_MIN_DISTANCE-Math.min(...eboA.map(x=>distance(pa,x.pos))))*9 : 0;
      const eboB = assigned.filter(x=>EBO_PAIR_IDS.has(x.project.id) && x.project.id!==project.id);
      const eboPenaltyB = EBO_PAIR_IDS.has(project.id) && eboB.length
        ? Math.max(0,EBO_MIN_DISTANCE-Math.min(...eboB.map(x=>distance(pb,x.pos))))*9 : 0;
      return (pa.x + eboPenaltyA - pa.area*.001) - (pb.x + eboPenaltyB - pb.area*.001);
    });
    const slot=candidates[0], pos=position(slot);
    applyProjectToSlot(slot,project,sequence++);
    unused.delete(slot); assigned.push({project,slot,pos}); projectPositions.set(project.id,[pos]);
  }

  // Reuse is permitted only after every unique source has been placed.
  // A repeated film must be farther away than the complete visible viewport
  // plus the widest tile, including the seamless end/start boundary.
  const viewportWidthVh = (window.innerWidth / Math.max(1, window.innerHeight)) * 100;
  const REPEAT_MIN_X_GAP = viewportWidthVh + HM * 2.35 + 8;
  const cyclicXDistance = (a,b) => {
    const dx = Math.abs(a.x-b.x);
    return Math.min(dx, Math.max(0, T-dx));
  };
  const clearAsSpacer = slot => {
    for (const attr of ["data-id","data-ratio","data-sequence","data-cycle","data-platform","data-video-id","data-video-url","data-note","data-note-type","aria-label","tabindex","role"]) slot.removeAttribute(attr);
    slot.classList.add("mosaic-spacer");
    slot.setAttribute("aria-hidden","true");
    slot.innerHTML = '<div class="tile-media mosaic-spacer-media"></div>';
  };
  let repeated = 0, spacerCount = 0, minimumObservedGap = Infinity;
  const lastUniqueX = Math.max(...assigned.map(x=>x.pos.x));
  for (const slot of [...unused]) {
    const pos=position(slot);
    // Do not place any repeat before the rightmost first-occurrence slot.
    // This enforces a genuine left-to-right unique-first pass, not just an
    // assignment-order promise hidden across the whole wall.
    if (pos.x <= lastUniqueX) { clearAsSpacer(slot); spacerCount++; continue; }
    const pool=projects.filter(p=>p.ratio===slot.dataset.ratio);
    if (!pool.length) throw new Error(`No repeat pool for ${slot.dataset.ratio}`);
    const candidates=pool.map(project=>{
      const existing=projectPositions.get(project.id)||[];
      const gap=existing.length?Math.min(...existing.map(p=>cyclicXDistance(pos,p))):Infinity;
      return {project,gap};
    }).filter(x=>x.gap >= REPEAT_MIN_X_GAP).sort((a,b)=>b.gap-a.gap);
    if (!candidates.length) {
      // Preserve the organic tile geometry rather than violating the no-visible-duplicates rule.
      clearAsSpacer(slot); spacerCount++; continue;
    }
    const {project,gap}=candidates[0];
    applyProjectToSlot(slot,project,sequence++);
    const list=projectPositions.get(project.id)||[]; list.push(pos); projectPositions.set(project.id,list);
    repeated++; minimumObservedGap=Math.min(minimumObservedGap,gap);
  }
  run.dataset.lastUniqueX=String(Math.round(lastUniqueX));
  run.dataset.repeatCount=String(repeated);
  run.dataset.spacerCount=String(spacerCount);
  run.dataset.repeatMinGapVh=String(Math.round(REPEAT_MIN_X_GAP));
  run.dataset.repeatObservedMinGapVh=String(Number.isFinite(minimumObservedGap)?Math.round(minimumObservedGap):0);

  const uniqueFirst=assigned.length===projects.length && new Set(assigned.map(x=>projectSourceKey(x.project))).size===projects.length;
  run.dataset.catalogueUnique=String(uniqueFirst);
  run.dataset.uniqueCount=String(new Set(assigned.map(x=>projectSourceKey(x.project))).size);
  run.dataset.priorityPlaced=String(orderedPriorities.length);
  if (!uniqueFirst) console.error("LINDCINE per-world unique placement audit failed", run.dataset);
}
const tone = () => `--t:${Math.floor(rand() * 6)};`;
function nodeHTML(n, parent) { // tile geometry follows the layout ratio, artwork may come from any project
  const flex = parent === "col" ? 1 / rho(n) : rho(n);
  if (n.leaf) {
    const project = pickProject(n.leaf);
    if (project.id === "hostprommis") {
      const squarePlacement = parent === "col"
        ? `${tone()}flex:0 0 auto;width:100%;height:auto;aspect-ratio:1/1`
        : `${tone()}flex:0 0 auto;width:auto;height:100%;aspect-ratio:1/1`;
      return tile(project, "wall-tile", false, squarePlacement, "1");
    }
    return tile(project, "wall-tile", false, `${tone()}flex:${(flex*1000).toFixed(3)} 1 0`, n.leaf);
  }
  const dir = n.h ? "row" : "col";
  return `<div class="cx ${dir}" style="flex:${(flex*1000).toFixed(3)} 1 0">${(n.h || n.v).map(c => nodeHTML(c, dir)).join("")}</div>`;
}
const exact = list => list.map(k => {
  const project = pickProject(k);
  const placement = project.id === "hostprommis"
    ? `${tone()}flex:0 0 var(--h);width:var(--h);height:100%;aspect-ratio:1/1`
    : `${tone()}flex:0 0 calc(var(--h) * ${TILE_RATIOS[k]})`;
  return tile(project, "wall-tile", false, placement, k);
}).join("");
const layerHTML = (blocks, H, shift) => `<div class="layer strip" style="--h:${H}svh;transform:translateX(-${shift}svh)">${blocks.map(b => nodeHTML(b, "layer")).join("")}</div>`;
  const configs = {
    about: {
      bands:[
        {left:["2-35","1"],right:["16-9","4-3"]},
        {left:["16-9","4-3"],right:["2-35","1"]},
        {left:["1","4-3"],right:["2-35","16-9"]},
        {left:["4-3","1"],right:["1","2-35"]},
        {left:["2-35","16-9"],right:["4-3","1"]}
      ],
      copy:`<span class="kicker">BEHIND THE CAMERA</span><h1>Lucas<br>Lindgren<span>.</span></h1><p class="info-lead">Cinematographer, filmmaker and editor based in Stockholm.</p><div class="info-body"><p>I work across documentaries, commercials, branded films and other visual projects — moving between cinematography, camera, lighting and editing.</p><p>I’m interested in people, atmosphere and images that serve a story. Available for selected projects in Sweden and internationally.</p></div>`
    },
    rightnow: {
      bands:[
        {left:["4-3","1"],right:["2-35","16-9"]},
        {left:["2-35","1"],right:["16-9","4-3"]},
        {left:["1","4-3"],right:["16-9","2-35"]},
        {left:["2-35","16-9"],right:["4-3","1"]},
        {left:["16-9","4-3"],right:["2-35","1"]}
      ],
      copy:`<span class="kicker">A CURRENT CHAPTER</span><h2>Right<br>now<span>.</span></h2><div class="current-work"><span class="kicker">IN PRODUCTION</span><h3>DO THE GAME</h3><p>A documentary journey following the people behind the creation of Den of Wolves, and the personal cost of pursuing a dream.</p><span class="current-meta">DOCUMENTARY SERIES · STOCKHOLM</span></div>`
    },
    contact: {
      bands:[
        {left:["16-9","4-3"],right:["2-35","1"]},
        {left:["2-35","1"],right:["4-3","16-9"]},
        {left:["1","2-35"],right:["16-9","4-3"]},
        {left:["4-3","1"],right:["2-35","16-9"]},
        {left:["2-35","16-9"],right:["1","4-3"]}
      ],
      copy:`<span class="kicker">HAVE SOMETHING IN MIND?</span><h2>Let's make<br>something<span>.</span></h2><a class="contact-email" href="mailto:lucas@lindcine.com">lucas@lindcine.com <span>↗</span></a><span class="contact-location">STOCKHOLM, SWEDEN · AVAILABLE INTERNATIONALLY</span>`
    }
  };
const infoPanel = kind => `<div class="info-copy info-copy--${kind}" data-anchor="${kind}">
  ${configs[kind].copy}
</div>`;
function segHTML(s) {
  if (s.kind === "reel") return reelTile();
  if (s.kind === "seg") return `<div class="mseg" style="width:${s.w}svh">${layerHTML(s.blocks, HM, 0)}</div>`;
  const side = rows => rows.map(r => `<div class="mrow" style="--h:${r.h}svh">${exact(r.list)}</div>`).join("");
  const backgroundFile = {about:"about-bg.webp",rightnow:"rightnow-bg.webp",contact:"contact-bg.webp"}[s.kind];
  return `<div class="island info-copy--${s.kind}" style="width:${ISL}svh"><div class="info-backdrop" aria-hidden="true"><img class="section-background" src="${backgroundFile}" alt="" loading="eager" decoding="async"><span class="info-backdrop-shade"></span></div><div class="iside l">${side(s.L)}</div><div class="iside r">${side(s.R)}</div>${infoPanel(s.kind)}</div>`;
}
// Geometry is shared for a seamless loop, but each repeated world run gets
// its own project assignment. This prevents identical thumbnail patterns at
// the loop seam and gives the visible viewport a much larger unique pool.
const plan = buildPlan();
function buildRunHTML() {
  // Assign the priority catalogue first to the middle band around the showreel.
  // Skin — Short Film leads the 2.35:1 priority pool so its first placement is
  // allocated in this middle-band pass, before top and bottom bands are built.
  // DOM order remains top / middle / bottom.
  const midHTML = `<div class="mid">${plan.mid.map(segHTML).join("")}</div>`;
  const topHTML = layerHTML(plan.top, HT, plan.dT);
  const bottomHTML = layerHTML(plan.bottom, HB, plan.dB);
  return topHTML + midHTML + bottomHTML;
}
const renderRun = copy => `<div class="world-run" data-copy="${copy}">${buildRunHTML()}</div>`;



function render() {
  validateProjectCatalogue();
  track.innerHTML = [0,1,2].map(renderRun).join("");
  // Each seamless world copy uses the same audited assignment map. The repeat
  // spacing check is cyclic, so no duplicate can appear across a copy boundary.
  const assignmentSeed = seed;
  track.querySelectorAll(".world-run").forEach(run => { seed = assignmentSeed; assignRunProjects(run); });
  seed = assignmentSeed;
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
  if (project.platform === "facebook") {
    const href = encodeURIComponent(project.video);
    return `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&autoplay=1`;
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
  if (tileRatio > playerRatio) {
    frame.style.width = `${rect.width}px`;
    frame.style.height = `${rect.width / playerRatio}px`;
  } else {
    frame.style.height = `${rect.height}px`;
    frame.style.width = `${rect.height * playerRatio}px`;
  }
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
      }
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
