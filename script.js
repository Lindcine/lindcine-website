/* LINDCINE v108 — scrapbook film wall (loop-aware clip distribution, priority hero tiles, endless nav ring).
   Edit the projects array to add real stills, previews and links. */
const REEL_ID = "994186610";
const REEL_RATIO = 2.35;

const projects = [
  {id:"doc",title:"The Beauty of Golf",ratio:"2-35",platform:"vimeo",videoId:"746774915",video:"https://vimeo.com/746774915",image:"beauty-of-golf-poster.webp",note:"Gold, light and the details between.",noteType:"A STUDY IN LIGHT"},
  {id:"commercial",title:"Lukas Graham — Øresundsbron",ratio:"16-9",platform:"youtube",videoId:"sKuBbALwygs",video:"https://www.youtube.com/watch?v=sKuBbALwygs",image:"lukas-graham-oresundsbron-poster.webp",note:"A beat, a face, a moment that stays.",noteType:"MUSIC & MOVEMENT"},
  {id:"light",title:"KTH, Oscar",ratio:"16-9",platform:"youtube",videoId:"XnGmN8iuQmk",video:"https://www.youtube.com/watch?v=XnGmN8iuQmk",image:"https://img.youtube.com/vi/XnGmN8iuQmk/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/XnGmN8iuQmk/hqdefault.jpg",note:"An idea begins with a conversation.",noteType:"A PORTRAIT"},
  {id:"people",title:"Lärargalan 2023",ratio:"16-9",platform:"youtube",videoId:"f3GqDRXFZ_Y",video:"https://www.youtube.com/watch?v=f3GqDRXFZ_Y",image:"https://img.youtube.com/vi/f3GqDRXFZ_Y/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/f3GqDRXFZ_Y/hqdefault.jpg",note:"A room full of people making a difference.",noteType:"A NIGHT TO REMEMBER"},
  {id:"wedding",title:"Spritfabriken — EBO",ratio:"16-9",platform:"youtube",videoId:"q4J1hM7gOYU",video:"https://www.youtube.com/watch?v=q4J1hM7gOYU",image:"spritfabriken-building-ebo-poster.webp",note:"Character lives in the details.",noteType:"A SENSE OF PLACE"},
  {id:"spritfabriken-boe-2",title:"Spritfabriken — EBO (film 2)",ratio:"16-9",platform:"youtube",videoId:"pmxO57I8vyI",video:"https://www.youtube.com/watch?v=pmxO57I8vyI&t=1s",image:"spritfabriken-workers-ebo-poster.webp",note:"A closer look inside the project.",noteType:"A SENSE OF PLACE"},
  {id:"spritfabriken-boe-3",title:"Spritfabriken — EBO (film 3)",ratio:"16-9",platform:"youtube",videoId:"x64nvvAAdko",video:"https://www.youtube.com/watch?v=x64nvvAAdko",image:"spritfabriken-ncc-ebo-poster.webp",note:"A new perspective on the same place.",noteType:"A SENSE OF PLACE"},
  {id:"narrative",title:"Vattenfall, Fjärrvärme",ratio:"16-9",platform:"vimeo",videoId:"772037309",video:"https://vimeo.com/772037309",image:"vattenfall-fjarrvarme-poster.webp",note:"Energy, just beneath the surface.",noteType:"A DIFFERENT CURRENT"},
  {id:"selected",title:"Aleris, Art Clinic",ratio:"16-9",platform:"youtube",videoId:"O1T5kZkfx6U",video:"https://www.youtube.com/watch?v=O1T5kZkfx6U",image:"artclinic-poster.webp",note:"Quiet precision. Human stories.",noteType:"PEOPLE FIRST"},
  {id:"hostprommis",title:"Höstprommis",ratio:"1",platform:"local",video:"hostprommis.mp4",image:"hostprommis-poster.webp",preview:"hostprommis.mp4",previewPoster:"hostprommis-poster.webp"},
  {id:"brand",title:"Skånetrafiken",ratio:"16-9",platform:"youtube",videoId:"UMjSnObIrWg",video:"https://www.youtube.com/watch?v=UMjSnObIrWg",image:"skanetrafiken-poster.webp",note:"The everyday, in motion.",noteType:"A REGION IN MOTION"},
  {id:"bts",title:"Demokrati Pågår",ratio:"16-9",platform:"youtube",videoId:"DoNzgCG3Fgs",video:"https://www.youtube.com/watch?v=DoNzgCG3Fgs",image:"demokrati-pagar-poster.webp",note:"A big idea, brought down to earth.",noteType:"IDEAS IN ACTION"},
  {id:"campaign",title:"Demokrativerkstaden",ratio:"16-9",platform:"youtube",videoId:"voEMRubg3p8",video:"https://www.youtube.com/watch?v=voEMRubg3p8",image:"https://img.youtube.com/vi/voEMRubg3p8/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/voEMRubg3p8/hqdefault.jpg",note:"Democracy is something we do together.",noteType:"PARTICIPATION"},
  {id:"events",title:"Uppdrag Ledamot",ratio:"16-9",platform:"youtube",videoId:"g80oZRFmm_E",video:"https://www.youtube.com/watch?v=g80oZRFmm_E",image:"https://img.youtube.com/vi/g80oZRFmm_E/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/g80oZRFmm_E/hqdefault.jpg",note:"A closer look at the work behind the role.",noteType:"BEHIND THE ROLE"},
  {id:"chasing",title:"Väddö Gårdsmejeri",ratio:"2-35",platform:"youtube",videoId:"uZfV9U9B7TA",video:"https://www.youtube.com/watch?v=uZfV9U9B7TA",image:"vaddo-poster.webp",note:"A place, a rhythm, a little breathing room.",noteType:"A SMALL OBSERVATION"},
  {id:"music",title:"KTH, Innovation",ratio:"16-9",platform:"youtube",videoId:"wR9AfemNIOM",video:"https://www.youtube.com/watch?v=wR9AfemNIOM",image:"kth-innovation-poster.webp",note:"Curiosity turning into possibility.",noteType:"A STARTING POINT"},
  {id:"docfilm",title:"Skin — Short Film",ratio:"2-35",platform:"vimeo",videoId:"239191351",video:"https://vimeo.com/239191351",image:"https://vumbnail.com/239191351.jpg",note:"A story told in gestures and atmosphere.",noteType:"SHORT FILM"},
  {id:"new01",title:"Tele2",ratio:"16-9",platform:"youtube",videoId:"97A397zoDRQ",video:"https://www.youtube.com/watch?v=97A397zoDRQ",image:"tele2-project01-poster.webp"},

  {id:"new03",title:"Project 03",ratio:"16-9",platform:"mediaflow",videoId:"03LEWFM2AD",video:"https://m.mediaflow.com/m3u8/03LEWFM2AD?multiRes=1",image:"project03-poster.webp",posterText:""},
  {id:"new04",title:"Project 04",ratio:"16-9",platform:"vimeo",videoId:"420217296",video:"https://vimeo.com/420217296",image:"project04-poster.webp"},
  {id:"vimeo-905568898",title:"Unibet",ratio:"16-9",platform:"vimeo",videoId:"905568898",video:"https://vimeo.com/905568898",image:"unibet-poster.webp"},
  {id:"vimeo-894024734",title:"Airforestry",ratio:"16-9",platform:"vimeo",videoId:"894024734",video:"https://vimeo.com/894024734",image:"project06-poster.webp"},
  {id:"picadeli",title:"Picadeli",ratio:"16-9",platform:"youtube",videoId:"7bjct80YFVU",video:"https://www.youtube.com/watch?v=7bjct80YFVU",image:"picadeli-poster.webp"},
  {id:"new05",title:"Adelis Equity",ratio:"16-9",platform:"youtube",videoId:"rEvU1r6oW34",video:"https://www.youtube.com/watch?v=rEvU1r6oW34",image:"adelis-puuilo-poster.webp"},
  {id:"new12",title:"Adelis Equity — Interview",ratio:"16-9",platform:"youtube",videoId:"_ETUCknhvoU",video:"https://www.youtube.com/watch?v=_ETUCknhvoU",image:"adelis-interview-poster.webp"},
  {id:"new13",title:"Adelis Equity — Film 2",ratio:"16-9",platform:"youtube",videoId:"cuWWcfcdWY0",video:"https://www.youtube.com/watch?v=cuWWcfcdWY0",image:"adelis-countryside-poster.webp"},
  {id:"unjo-861204169",title:"Unjo",ratio:"16-9",platform:"vimeo",videoId:"861204169",video:"https://vimeo.com/861204169",image:"unjo-poster.webp"},
  {id:"ramudden-835713045",title:"Ramudden",ratio:"16-9",platform:"vimeo",videoId:"835713045",video:"https://vimeo.com/835713045",image:"ramudden-poster.webp"},
  {id:"vattenfall-824733715",title:"Vattenfall",ratio:"16-9",platform:"vimeo",videoId:"824733715",video:"https://vimeo.com/824733715",image:"vattenfall-second-poster.webp"},
  {id:"region-jonkoping-801621174",title:"Region Jönköpings län",ratio:"16-9",platform:"vimeo",videoId:"801621174",video:"https://vimeo.com/801621174",image:"region-jonkoping-1-poster.webp"},
  {id:"region-jonkoping-801621072",title:"Region Jönköpings län",ratio:"16-9",platform:"vimeo",videoId:"801621072",video:"https://vimeo.com/801621072",image:"region-jonkoping-2-poster.webp"},
  {id:"region-jonkoping-801621118",title:"Region Jönköpings län",ratio:"16-9",platform:"vimeo",videoId:"801621118",video:"https://vimeo.com/801621118",image:"region-jonkoping-3-poster.webp"},
  {id:"nacka-801634057",title:"Nacka Kommun",ratio:"16-9",platform:"vimeo",videoId:"801634057",video:"https://vimeo.com/801634057",image:"nacka-kommun-poster.webp"},
  {id:"vattenfall-byggavfall-798749655",title:"Vattenfall — Byggavfall",ratio:"16-9",platform:"vimeo",videoId:"798749655",video:"https://vimeo.com/798749655",image:"vattenfall-byggavfall-poster.webp"},
  {id:"vattenfall-the-grid-798749672",title:"Vattenfall — The Grid",ratio:"16-9",platform:"vimeo",videoId:"798749672",video:"https://vimeo.com/798749672",image:"vattenfall-the-grid-poster.webp"},
  {id:"amazon-aarke-748037788",title:"Amazon — Aarke",ratio:"16-9",platform:"vimeo",videoId:"748037788",video:"https://vimeo.com/748037788",image:"amazon-aarke-poster.webp"},
  {id:"amazon-linum-748037882",title:"Amazon — Linum",ratio:"16-9",platform:"vimeo",videoId:"748037882",video:"https://vimeo.com/748037882",image:"amazon-linum-poster.webp"},
  {id:"amazon-mr-bear-748037928",title:"Amazon — Mr Bear Family",ratio:"16-9",platform:"vimeo",videoId:"748037928",video:"https://vimeo.com/748037928",image:"amazon-mr-bear-family-poster.webp"},
  {id:"envigas-748036968",title:"Envigas",ratio:"16-9",platform:"vimeo",videoId:"748036968",video:"https://vimeo.com/748036968",image:"envigas-poster.webp"},
  {id:"kth-innovation-award-693091583",title:"KTH — Innovation Award",ratio:"16-9",platform:"vimeo",videoId:"693091583",video:"https://vimeo.com/693091583",image:"kth-innovation-award-poster.webp"},
  {id:"new06",title:"Osäker Framtid",ratio:"16-9",platform:"youtube",videoId:"SRKoVi9C5b8",video:"https://www.youtube.com/watch?v=SRKoVi9C5b8",image:"osaker-framtid-poster.webp",fallbackImage:"https://img.youtube.com/vi/SRKoVi9C5b8/hqdefault.jpg"},
  {id:"new07",title:"Welcome to Terracorp",ratio:"2-35",platform:"youtube",videoId:"Zq7xl2nZD2M",video:"https://www.youtube.com/watch?v=Zq7xl2nZD2M",image:"https://img.youtube.com/vi/Zq7xl2nZD2M/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/Zq7xl2nZD2M/hqdefault.jpg"},
  {id:"new08",title:"ZlideOn",ratio:"16-9",platform:"youtube",videoId:"j-7in2cY4rA",video:"https://www.youtube.com/watch?v=j-7in2cY4rA",image:"zlideon-poster.webp"},
  {id:"new09",title:"NICK’S",ratio:"16-9",platform:"youtube",videoId:"acMafsKQiK8",video:"https://www.youtube.com/watch?v=acMafsKQiK8",image:"nicks-poster.webp"},
  {id:"new10",title:"Happy Socks",ratio:"16-9",platform:"youtube",videoId:"lcQXgpyjHrw",video:"https://www.youtube.com/watch?v=lcQXgpyjHrw",image:"https://img.youtube.com/vi/lcQXgpyjHrw/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/lcQXgpyjHrw/hqdefault.jpg"},
  {id:"new11",title:"Project 11",ratio:"2-35",zoom:1.1,platform:"youtube",videoId:"hHhT0DtJwB4",video:"https://www.youtube.com/watch?v=hHhT0DtJwB4",image:"griffith-gift-for-the-lonely-heart-poster.webp",fallbackImage:"griffith-gift-for-the-lonely-heart-poster.webp"},
  {id:"ll-fest",title:"LL Fest",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",image:"LL_Fest-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900138/LL_Fest_1080p_under100MB.mp4",previewPoster:"LL_Fest-poster.webp"},
  {id:"salen-insta",title:"Sälen",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",image:"salen-insta-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899601/S%C3%A4len_Insta_1_1.mp4",previewPoster:"salen-insta-poster.webp"},
  {id:"visby",title:"Visby",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",image:"VISBY_1-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900135/VISBY_1_1080x1080_under100MB.mp4",previewPoster:"VISBY_1-poster.webp"},
  {id:"your-mind-festival",title:"Your Mind Festival 2026",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",image:"your-mind-festival-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795900126/YourMindFestival_2026_1080p_under100MB.mp4",previewPoster:"your-mind-festival-poster.webp"},
  {id:"kolmarden",title:"Kolmården Insta 1_1",ratio:"1",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",image:"Kolmarden_Insta_1_1_hd-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795899585/Kolmarden_Insta_1_1_hd.mp4",previewPoster:"Kolmarden_Insta_1_1_hd-poster.webp"},
  {id:"graded-v1",title:"GRADED V1",ratio:"16-9",platform:"cloudinary",video:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",image:"graded-v1-poster.webp",preview:"https://res.cloudinary.com/dzbjygtf/video/upload/v1795990291/GRADED_V1_Converted.mp4",previewPoster:"graded-v1-poster.webp"},
  {id:"nordea-facebook-reel",title:"Nordea",ratio:"16-9",platform:"facebook",video:"https://www.facebook.com/reel/584696052619871",videoId:"584696052619871",image:"nordea-poster.webp",note:"A moment that brings people together.",noteType:"BRAND FILM"}
];

const track = document.querySelector("#worldTrack");
const viewport = document.querySelector("#work");
const noteBox = document.querySelector("#hoverNote");
const noteKicker = noteBox.querySelector("span");
const noteText = noteBox.querySelector("p");
const projectModal = document.querySelector("#projectModal");
const projectModalFrame = document.querySelector("#projectModalFrame");
let lastFocusedTile = null;

let cycleWidth = 0;
let targetScroll = 0;
let animationFrame = 0;
let activeTile = null;
let activeInfoPanel = null;
let hoverTimer = 0;
let noteTimer = 0;
let noteTypeTimer = 0;
let dimTimer = 0; // showreel only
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
  const brandOverlay = ["light","music","new06","new04","kth-innovation-award-693091583"].includes(project.id)
    ? `<img class="brand-logo-overlay brand-logo-kth" src="kth-oscar-logo-navy.webp" alt="KTH Vetenskap och Konst" loading="lazy" decoding="async">`
    : project.id === "new10"
      ? `<span class="brand-scrim" aria-hidden="true"></span><img class="brand-logo-overlay brand-logo-happysocks" src="happy-socks-logo-white.webp" alt="Happy Socks" loading="lazy" decoding="async">`
      : project.id === "new03"
        ? `<img class="brand-logo-overlay brand-logo-nykvarn" src="nykvarn-kommun-logo-transparent.webp" alt="Nykvarns kommun" loading="lazy" decoding="async">`
        : ["wedding","spritfabriken-boe-2","spritfabriken-boe-3"].includes(project.id)
          ? `<img class="brand-logo-overlay brand-logo-ebo" src="ebo-logo-white.webp" alt="EBO" loading="lazy" decoding="async">`
          : project.id === "narrative"
            ? `<img class="brand-logo-overlay brand-logo-vattenfall" src="vattenfall-logo-transparent.webp" alt="Vattenfall" loading="lazy" decoding="async">`
            : project.id === "vimeo-905568898"
              ? `<img class="brand-logo-overlay brand-logo-unibet" src="unibet-logo-transparent.webp" alt="Unibet" loading="lazy" decoding="async">`
              : ["bts","campaign"].includes(project.id)
                ? `<img class="brand-logo-overlay brand-logo-demokrati" src="demokrati-pagar-logo-transparent.webp" alt="Sveriges Riksdag" loading="lazy" decoding="async">`
                : project.id === "doc"
                  ? `<img class="brand-logo-overlay brand-logo-beauty-golf" src="beauty-of-golf-logo-transparent.webp" alt="The Beauty of Golf" loading="lazy" decoding="async">`
                  : project.id === "new09"
                    ? `<img class="brand-logo-overlay brand-logo-nicks" src="nicks-logo-transparent.webp" alt="Nick's" loading="lazy" decoding="async">`
                    : project.id === "your-mind-festival"
                      ? `<img class="brand-logo-overlay brand-logo-your-mind" src="your-mind-festival-logo-transparent.webp" alt="Your Mind — The Wellness Festival" loading="lazy" decoding="async">`
                      : project.id === "selected"
                        ? `<img class="brand-logo-overlay brand-logo-art-clinic" src="art-clinic-logo-transparent.webp" alt="Art Clinic" loading="lazy" decoding="async">`
                        : project.id === "brand"
                          ? `<img class="brand-logo-overlay brand-logo-skanetrafiken" src="skanetrafiken-wordmark-transparent.webp" alt="Skånetrafiken" loading="lazy" decoding="async">`
                          : project.id === "picadeli"
                            ? `<img class="brand-logo-overlay brand-logo-picadeli" src="picadeli-logo-transparent.webp" alt="Picadeli" loading="lazy" decoding="async">`
                            : project.id === "commercial"
                              ? `<img class="brand-logo-overlay brand-logo-oresundsbron" src="oresundsbron-logo-transparent.webp" alt="Øresundsbron" loading="lazy" decoding="async">`
                              : project.id === "chasing"
                                ? `<img class="brand-logo-overlay brand-logo-vaddo" src="vaddo-logo-transparent.webp" alt="Väddö Gårdsmejeri" loading="lazy" decoding="async">`
                                : project.id === "nordea-facebook-reel"
                                  ? `<img class="brand-logo-overlay brand-logo-nordea" src="nordea-logo-transparent.webp" alt="Nordea" loading="lazy" decoding="async">`
                                  : ["new01","vimeo-894024734"].includes(project.id)
                                    ? `<img class="brand-logo-overlay brand-logo-tele2" src="tele2-airforestry-logo-transparent.webp" alt="Tele2" loading="lazy" decoding="async">`
                                    : ["new05","new12","new13"].includes(project.id)
                                      ? `<img class="brand-logo-overlay brand-logo-adelis" src="adelis-equity-logo-transparent.png" alt="Adelis Equity" loading="lazy" decoding="async">`
                                      : project.id === "new08"
                                        ? `<img class="brand-logo-overlay brand-logo-zlideon" src="zlideon-logo-transparent.webp" alt="ZlideOn" loading="lazy" decoding="async">`
                                        : project.id === "unjo-861204169"
                                          ? `<img class="brand-logo-overlay brand-logo-unjo" src="unjo-logo-transparent.webp" alt="Unjo" loading="lazy" decoding="async">`
                                          : project.id === "ramudden-835713045"
                                            ? `<img class="brand-logo-overlay brand-logo-ramudden" src="ramudden-logo-transparent.webp" alt="Ramudden" loading="lazy" decoding="async">`
                                            : ["vattenfall-824733715","vattenfall-byggavfall-798749655","vattenfall-the-grid-798749672"].includes(project.id)
                                              ? `<img class="brand-logo-overlay brand-logo-vattenfall" src="vattenfall-logo-transparent.webp" alt="Vattenfall" loading="lazy" decoding="async">`
                                              : ["region-jonkoping-801621174","region-jonkoping-801621072","region-jonkoping-801621118"].includes(project.id)
                                                ? `<img class="brand-logo-overlay brand-logo-region" src="region-jonkoping-logo-transparent.webp" alt="Region Jönköpings län" loading="lazy" decoding="async">`
                                                : project.id === "nacka-801634057"
                                                  ? `<img class="brand-logo-overlay brand-logo-nacka" src="nacka-kommun-logo-white-transparent.webp" alt="Nacka Kommun" loading="lazy" decoding="async">`
                                                  : ["amazon-aarke-748037788","amazon-linum-748037882","amazon-mr-bear-748037928"].includes(project.id)
                                                    ? `<img class="brand-logo-overlay brand-logo-amazon" src="amazon-logo-transparent-shadow.webp" alt="Amazon" loading="lazy" decoding="async">`
                                                    : project.id === "envigas-748036968"
                                                      ? `<img class="brand-logo-overlay brand-logo-envigas" src="envigas-logo-transparent.webp" alt="Envigas" loading="lazy" decoding="async">`
                                                      : "";
  const platformData = project.platform
    ? `data-platform="${esc(project.platform)}" data-video-id="${esc(project.videoId)}"`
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
    <img class="reel-poster" src="reel-poster.webp" alt="Lucas Lindgren cinematography showreel thumbnail" loading="eager" decoding="async">
    <div class="reel-invite"><span class="reel-play">▶</span><span class="reel-label">WATCH SHOWREEL</span></div>
  </article>`;
}

const HANDHELD = !!window.matchMedia?.("(hover: none) and (pointer: coarse)").matches;
const TILE_RATIOS = {"16-9":16/9, "2-35":2.35, "1":1, "4-3":4/3};

// V64 — keep the generated mosaic stable between page loads.
// The seed is stored per browser. Add ?newmosaic=1 to the URL to deliberately
// generate and save a fresh arrangement. Bump the storage key when the layout
// algorithm itself is intentionally changed in a future release.
const LAYOUT_STORAGE_KEY = "lindcine-layout-seed-v1";
function getLayoutSeed() {
  const params = new URLSearchParams(window.location.search);
  const forceNew = params.get("newmosaic") === "1";
  let saved = null;
  try { saved = window.localStorage.getItem(LAYOUT_STORAGE_KEY); } catch (_) {}
  let next;
  if (!forceNew && saved && /^\d+$/.test(saved)) {
    next = Number(saved) >>> 0;
  } else {
    next = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
    try { window.localStorage.setItem(LAYOUT_STORAGE_KEY, String(next)); } catch (_) {}
  }
  if (forceNew) {
    params.delete("newmosaic");
    const query = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : "") + window.location.hash);
  }
  return next;
}
let seed = getLayoutSeed();
const SEED0 = seed;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
// One complete ratio cycle mirrors the actual catalogue. This is shared by
// the whole first world, so all catalogue projects can be placed once before a cycle
// repeats, including all four square films (not just Höstprommis).
const ratioPattern = (() => {
  let base = projects.map(p => p.ratio).filter(r => TILE_RATIOS[r]);
  // There are only a few 1:1 films, so square tiles are made a little rarer
  // than their share of the catalogue. That keeps the same square film from
  // having to appear twice on one screen.
  const SQUARE_SHARE = .6;
  const squares = base.filter(r => r === "1").length;
  let keepSquares = Math.max(2, Math.round(squares * SQUARE_SHARE));
  base = base.filter(r => r !== "1" || keepSquares-- > 0);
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
/* ---- V108 scrapbook wall. One free canvas, T × 100 svh, periodic in x. No rotation: every tile is upright.
   Built like a loose brick wall in four lanes whose borders drift up and down. Every clip covers its own
   spot plus a little extra (a random amount on each side) and gets a random place in the pile. So there are
   no holes, no clip can be buried, and edges never line up into long straight seams.
   A plan tile is [x, y, height, ratio, z]. All geometry in svh.
   Tuning: DRIFT = how much the lanes wander, OVER = overlap range, HERO = size of the big priority tiles. ---- */
const T = HANDHELD && Math.min(window.screen?.width || 999, window.screen?.height || 999) < 600 ? 1700 : 2400, HM = 48, PANEL = REEL_RATIO * HM, ISL = 210, REEL_Y = 26;
const DRIFT = 2.5, OVER = [.5, 2.4], HERO = 1.22, HERO_EVERY = 3;
// How much of a clip can be seen (share of 60 sample points not covered by anything higher in the pile).
function visibleShare(t, near) {
  let seen = 0;
  for (let i = 0; i < 10; i++) for (let j = 0; j < 6; j++) {
    const x = t.x + t.w * (i + .5) / 10, y = t.y + t.h * (j + .5) / 6;
    if (y >= 0 && y <= 100 && !near.some(o => o.t.z > t.z && ((x - o.t.x - o.dx) % T + T) % T < o.t.w && y > o.t.y && y < o.t.y + o.t.h)) seen++;
  }
  return seen / 60;
}
// Move a buried clip to the top of the pile whenever that leaves its neighbourhood better off.
function restack(tiles) {
  tiles.map((t, i) => i).sort((a, b) => tiles[a].z - tiles[b].z).forEach((i, rank) => tiles[i].z = rank + 1);
  const near = tiles.map(a => tiles.filter(b => {
    if (a === b) return false;
    const d = ((b.x - a.x) % T + T * 1.5) % T - T / 2;
    return d < a.w && -d < b.w && a.y < b.y + b.h && b.y < a.y + a.h;
  }).map(t => ({t, dx: 0})));
  const low = i => Math.min(visibleShare(tiles[i], near[i]), ...near[i].map(o => visibleShare(o.t, near[tiles.indexOf(o.t)])));
  let top = tiles.length;
  for (let pass = 0; pass < 3; pass++) tiles.forEach((t, i) => {
    if (visibleShare(t, near[i]) >= .75) return;
    const before = low(i), z = t.z;
    t.z = ++top;
    if (low(i) <= before) t.z = z;
  });
}
function buildPlan() {
  const between = (a, b) => a + rand() * (b - a);
  const free = T - PANEL - 3 * ISL, wts = [0,1,2,3].map(() => .75 + rand() * .5), sum = wts.reduce((a, b) => a + b, 0);
  const reelX = free * wts[0] / sum, islands = [];
  let x = reelX + PANEL;
  ["about","rightnow","contact"].forEach((kind, i) => { x += free * wts[i + 1] / sum; islands.push({kind, x}); x += ISL; });

  // Lane borders. They wander, but stay straight-ish beside the text so it always has room.
  const waves = [1,2,3].map(() => ({n: 6 + Math.floor(rand() * 5), p: rand() * 6.283}));
  const calm = x => Math.min(1, ...islands.map(s => {
    const d = Math.abs(((x - s.x - ISL / 2) % T + T * 1.5) % T - T / 2);
    return Math.max(0, (d - 90) / 70);
  }));
  const border = (k, x) => k === 0 ? -1 : k === 4 ? 101 : 25 * k + DRIFT * calm(x) * Math.sin(waves[k - 1].n * 6.283 * x / T + waves[k - 1].p);
  // beside the showreel the outer lanes must reach its top and bottom edge
  const edge = (k, x) => {
    const v = border(k, x), d = ((x - reelX) % T + T) % T;
    if (d > PANEL + 6 && d < T - 6) return v;
    return k === 1 ? Math.max(v, REEL_Y + .3) : k === 3 ? Math.min(v, REEL_Y + HM - .3) : v;
  };
  const reach = (k, x0, x1, fn) => { let v = edge(k, x0); for (let x = x0; x <= x1; x += 4) v = fn(v, edge(k, x)); return fn(v, edge(k, x1)); };

  const context = [], tiles = [];
  // Few films are 1:1 or 2.35:1. Never put more of those tiles on one screen than there are films to fill
  // them with (each may have at most 3 same-shape neighbours); use 16:9 there instead.
  const scarce = [];
  function ratioAt(x) {
    const ratio = pickRatio(context);
    if (ratio === "16-9") return ratio;
    const near = scarce.filter(o => o.ratio === ratio && Math.abs(((o.x - x) % T + T * 1.5) % T - T / 2) < 380);
    if (near.length > 3 || near.some(o => o.neighbours > 2)) { context[context.length - 1] = "16-9"; return "16-9"; }
    near.forEach(o => o.neighbours++);
    scarce.push({ratio, x, neighbours: near.length});
    return ratio;
  }
  // Fill one lane from A to B. The first tile starts exactly at A and the last ends exactly at B.
  function run(lane, A, B, heroes, firstRatio) {
    const list = [], L = B - A;
    let total = 0;
    while (total < L) {
      let ratio;
      if (firstRatio && !list.length) { ratio = firstRatio; context.push(ratio); scarce.push({ratio, x: A, neighbours: 0}); }
      else ratio = ratioAt(A + total);
      const r = TILE_RATIOS[ratio];
      const top = reach(lane, A + total, A + total + 26 * r, Math.min), bottom = reach(lane + 1, A + total, A + total + 26 * r, Math.max);
      const e1 = lane ? between(...OVER) : between(0, 1), e2 = lane < 3 ? between(...OVER) : between(0, 1);
      const t = {ratio, r, e1, e2, h: bottom - top + e1 + e2, ov: list.length ? between(...OVER) : 0, hero: false};
      total += t.h * r - t.ov;
      list.push(t);
    }
    heroes(list);
    total = list.reduce((a, t) => a + t.h * t.r * (t.hero ? HERO : 1) - t.ov, 0);
    // One tile too many? Drop it if the others only need to grow a little.
    const last = list[list.length - 1], without = total - (last.h * last.r * (last.hero ? HERO : 1) - last.ov);
    if (list.length > 3 && !last.hero && L / without < 1.15) { list.pop(); context.pop(); total = without; }
    const widths = list.reduce((a, t) => a + t.h * t.r * (t.hero ? HERO : 1), 0), joints = widths - total;
    const grow = total < L ? (L + joints) / widths : 1;      // too short: slightly bigger tiles
    const squeeze = total > L ? (total - L) / Math.max(1, list.length - 1) : 0; // too long: a bit more overlap
    let cursor = A;
    list.forEach((t, i) => {
      const scale = grow * (t.hero ? HERO : 1);
      let h = t.h * scale, w = h * t.r;
      if (i) cursor -= t.ov + squeeze;
      const x0 = cursor;
      cursor += w;
      const top = reach(lane, x0, x0 + w, Math.min) - t.e1, bottom = reach(lane + 1, x0, x0 + w, Math.max) + t.e2;
      if (!t.hero && bottom - top > h) { h = bottom - top; w = h * t.r; } // never leave a gap when a border wanders
      const y = top - (h - (bottom - top)) * (lane === 0 ? 0 : lane === 3 ? 1 : .5);
      tiles.push({x: ((x0 % T) + T) % T, y, h, ratio: t.ratio, z: rand() - (t.hero ? 1 : 0)});
    });
  }
  const sprinkle = list => { // a big tile now and then, never at the end of a run (that is beside the text)
    for (let i = 2 + Math.floor(rand() * 3); i < list.length - 2; i += HERO_EVERY + Math.floor(rand() * 2)) list[i].hero = rand() < .6;
  };
  // The outer lanes start right above and below the showreel with a 2.35:1 tile (Skin and The Beauty of Golf).
  const reelMid = reelX + PANEL / 2, phase = [reelMid - between(20, 52), 0, 0, reelMid - between(20, 52)];
  run(0, phase[0], phase[0] + T + 2, () => {}, "2-35"); // no big tiles in the outer lanes: they would reach into the text
  [1, 2].forEach(lane => {
    let from = reelX + PANEL - 3;
    islands.forEach((s, i) => {
      run(lane, from, s.x + between(36, 52), list => { sprinkle(list); if (i === 0) list[0].hero = true; });
      from = s.x + ISL - between(36, 52);
    });
    run(lane, from, reelX + T + 3, list => { sprinkle(list); list[list.length - 1].hero = true; });
  });
  run(3, phase[3], phase[3] + T + 2, () => {}, "2-35");
  return {raw: tiles, reelX, islands, tiles: tiles.map(t => [+t.x.toFixed(2), +t.y.toFixed(2), +t.h.toFixed(2), t.ratio, 0])};
}
// How many of the priority films can get a tile of the right shape on the first screen?
function frontCount(p) {
  const rx = p.reelX + PANEL / 2, need = {}, have = {};
  PRIORITY_PROJECT_ORDER.forEach(id => { const pr = projects.find(q => q.id === id); if (pr) need[pr.ratio] = (need[pr.ratio] || 0) + 1; });
  p.tiles.forEach(([x, , h, ratio]) => {
    const w = h * TILE_RATIOS[ratio], d = Math.abs(x + w / 2 - rx) % T;
    if (onFirstScreen(Math.min(d, T - d), w) >= .5) have[ratio] = (have[ratio] || 0) + 1;
  });
  return Object.keys(need).reduce((n, k) => n + Math.min(need[k], have[k] || 0), 0);
}
// Settle the stacking order (the costly part), then drop the working data.
function finishPlan(p) {
  p.raw.forEach(t => { t.w = t.h * TILE_RATIOS[t.ratio]; });
  restack(p.raw);
  p.raw.forEach((t, i) => { p.tiles[i][4] = t.z; });
  delete p.raw;
}
// Lower is better: buried clips and long straight seams, measured on a 1 svh picture of the wall.
function scorePlan(p) {
  const owner = new Int16Array(T * 100).fill(-1), total = [], seen = [];
  const paint = (x, y, w, h, id) => {
    for (let j = Math.max(0, Math.round(y)); j < Math.min(100, Math.round(y + h)); j++)
      for (let i = Math.round(x); i < Math.round(x + w); i++) owner[j * T + (i + T) % T] = id;
  };
  p.tiles.map((t, i) => i).sort((a, b) => p.tiles[a][4] - p.tiles[b][4]).forEach(i => {
    const [x, y, h, ratio] = p.tiles[i], w = h * TILE_RATIOS[ratio];
    total[i] = w * h; seen[i] = 0; paint(x, y, w, h, i);
  });
  paint(p.reelX, REEL_Y, PANEL, HM, -2);
  owner.forEach(id => { if (id >= 0) seen[id]++; });
  const longest = (outer, inner, at, next) => {
    let best = 0;
    for (let a = 0; a < outer; a++) for (let b = 0, run = 0; b < inner; b++) {
      const one = owner[at(a, b)], two = owner[next(a, b)];
      run = one !== two && one >= 0 && two >= 0 ? run + 1 : 0;
      if (run > best) best = run;
    }
    return best;
  };
  const vertical = longest(T, 100, (x, y) => y * T + x, (x, y) => y * T + (x + 1) % T);
  const horizontal = longest(99, T, (y, x) => y * T + x, (y, x) => (y + 1) * T + x);
  const worst = Math.min(...seen.map((n, i) => n / total[i]));
  return Math.max(0, .75 - worst) * 500 + Math.max(0, vertical - 30) * 2 + Math.max(0, horizontal - 60) * .6;
}
// Make many cheap rough layouts, then spend time only on the few that fit the most priority films.
function buildPlanPool(candidates = 32) {
  const rough = Array.from({length: candidates}, () => { const plan = buildPlan(); return {plan, front: frontCount(plan)}; });
  rough.sort((a, b) => b.front - a.front);
  const list = rough.slice(0, 5).map(e => { finishPlan(e.plan); return {...e, score: scorePlan(e.plan)}; });
  list.sort((a, b) => (b.front - a.front) || (a.score - b.score));
  return list.slice(0, 3).map(e => e.plan);
}
//--pure-end
// Tiles retain their exact declared ratio. The ratio cycle follows the complete catalogue.
const ratioKeys = Object.keys(TILE_RATIOS);
const COMMENT_PROJECT_IDS = new Set([
  "doc", "commercial", "light", "wedding",
  "landscape", "bts", "events", "docfilm"
]);
const PRIORITY_PROJECT_ORDER = [ // order = who gets the most visible spots around the showreel
  "docfilm",             // Skin — Short Film
  "narrative",           // Vattenfall, Fjärrvärme
  "vimeo-905568898",     // Unibet
  "bts",                 // Demokrati Pågår
  "brand",               // Skånetrafiken
  "new01",               // Tele2
  "vimeo-894024734",     // Airforestry
  "picadeli",            // Picadeli
  "new09",               // NICK’S
  "new10",               // Happy Socks
  "doc",                 // The Beauty of Golf
  "kolmarden"            // Kolmården (square)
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
  const attrs = ["data-id","data-ratio","data-sequence","data-cycle","data-platform","data-video-id","data-note","data-note-type","aria-label","tabindex","role"];
  for (const attr of attrs) {
    slot.removeAttribute(attr);
    if (fresh.hasAttribute(attr)) slot.setAttribute(attr, fresh.getAttribute(attr));
  }
  slot.classList.toggle("hostprommis-tile", project.id === "hostprommis");
  if (project.zoom) slot.style.setProperty("--zoom", project.zoom); else slot.style.removeProperty("--zoom");
  slot.innerHTML = fresh.innerHTML;
}
/* ------------------------------------------------------------------
   V51 — world-wide, loop-aware clip assignment

   The wall is an endless loop of width T. Every film is placed once before
   any film is reused, and copies of the same film are spread out around the
   WHOLE loop (distance is measured around the loop, so the end of the wall
   counts as being next to its beginning). The nine priority films are placed
   first, in the tiles that are visible around the showreel when the page
   loads. One assignment is made and then copied to all three runs, so the
   endless-scroll jump is invisible.
   ------------------------------------------------------------------ */
const RELATED_GROUPS = {
  bts:"democracy", campaign:"democracy", events:"democracy",          // Riksdag / democracy films
  wedding:"spritfabriken", "spritfabriken-boe-2":"spritfabriken",     // same EBO logo
  new01:"tele2", "vimeo-894024734":"tele2",                           // both Tele2-branded thumbnails
  light:"kth", music:"kth", new06:"kth", new04:"kth", "kth-innovation-award-693091583":"kth",
  narrative:"vattenfall", "vattenfall-824733715":"vattenfall", "vattenfall-byggavfall-798749655":"vattenfall", "vattenfall-the-grid-798749672":"vattenfall",
  "region-jonkoping-801621174":"region-jonkoping", "region-jonkoping-801621072":"region-jonkoping", "region-jonkoping-801621118":"region-jonkoping",
  "amazon-aarke-748037788":"amazon", "amazon-linum-748037882":"amazon", "amazon-mr-bear-748037928":"amazon",
  new05:"adelis", new12:"adelis", new13:"adelis",
  commercial:"music-video", "ll-fest":"music-video"                   // concert / stage footage
};
const groupOf = id => RELATED_GROUPS[id] || id;
const torusDx = (a, b) => { const d = Math.abs(a - b) % T; return Math.min(d, T - d); };

// Tiles with more than this area (svh²) are the big "hero" tiles that come back now and then.
const HERO_AREA = 2250;
function collectWorldSlots(run) {
  const runRect = run.getBoundingClientRect();
  const unit = (runRect.width || 1) / T; // pixels per svh
  const slots = [...run.querySelectorAll('.tile[data-ratio]:not(.reel-tile)')].map((node, i) => {
    const r = node.getBoundingClientRect();
    const cx = (r.left - runRect.left + r.width / 2) / unit;
    return {node, i, ratio: node.dataset.ratio, x: ((cx % T) + T) % T, y: (r.top - runRect.top + r.height / 2) / unit,
            area: (r.width * r.height) / (unit * unit), w: r.width / unit, pinned: false, project: null, hero: (r.width * r.height) / (unit * unit) > HERO_AREA, heroLocked: false};
  });
  const reel = run.querySelector('.reel-tile').getBoundingClientRect();
  const reelX = ((((reel.left - runRect.left + reel.width / 2) / unit) % T) + T) % T;
  return {slots, reelX};
}

// Share of a tile's width that is on screen when the showreel is centred.
const onFirstScreen = (dx, w) => Math.max(0, Math.min(1, (window.innerWidth / (window.innerHeight / 100) / 2 - (dx - w / 2)) / w));

// Step 1: the priority films take the most visible tiles around the showreel.
// Returns how many of them ended up visible on the first screen.
function placePriorityFilms(world) {
  const {slots, reelX} = world;
  slots.forEach(s => { s.pinned = false; s.project = null; s.heroLocked = false; });
  const viewHalf = (window.innerWidth / (window.innerHeight / 100)) / 2;
  const order = PRIORITY_PROJECT_ORDER.map(id => projects.find(p => p.id === id)).filter(Boolean);
  let front = 0, maxDist = 0, quality = 0;
  for (const [rankIndex, project] of order.entries()) {
    const candidates = slots.filter(s => !s.pinned && s.ratio === project.ratio);
    if (!candidates.length) return {front: -1, total: order.length, maxDist: Infinity, quality: Infinity, goodEnough: 0};
    const score = s => { const dx = torusDx(s.x, reelX); return onFirstScreen(dx, s.w) * 10 + Math.min(s.area, 2400) / 1500 - dx / 100; };
    candidates.sort((a, b) => score(b) - score(a));
    const slot = candidates[0];
    slot.pinned = true; slot.project = project;
    const dx = torusDx(slot.x, reelX);
    if (onFirstScreen(dx, slot.w) >= .5) front++;
    maxDist = Math.max(maxDist, dx);
    quality += dx * (1 + (order.length - rankIndex) / order.length); // higher-ranked films count for more
  }
  return {front, total: order.length, maxDist, quality, goodEnough: Math.max(60, viewHalf * .78)};
}

// Step 2: give every other tile a film, then shuffle copies around the loop
// until same-film (and closely related) tiles are as far apart as possible.
function distributeRemainingFilms(world) {
  const {slots} = world;
  const N = slots.length;
  const rank = id => { const i = PRIORITY_PROJECT_ORDER.indexOf(id); return i >= 0 ? i : SECONDARY_PRIORITY_IDS.has(id) ? 100 : 1000; };

  for (const ratio of ratioKeys) {
    const ratioSlots = slots.filter(s => s.ratio === ratio);
    if (!ratioSlots.length) continue;
    const pool = projectPools[ratio];
    if (!pool.length) throw new Error(`No project supplied for tile ratio ${ratio}`);
    // Every film in a ratio gets floor(slots/films) tiles. The remainder goes
    // to the priority films first, so nothing is repeated more than necessary.
    // The Beauty of Golf is a signature project: show it only once per run.
    // Allocate the remaining slots among the other films of the same ratio.
    const pinned = ratioSlots.filter(s => s.pinned);
    const pinnedDocCount = pinned.filter(s => s.project.id === "doc").length;
    // The Beauty of Golf belongs only to the 2.35:1 pool. Do not try to add
    // it to other aspect ratios, or an undefined project can abort rendering.
    const docProject = pool.find(p => p.id === "doc");
    const docNeedsCopy = Boolean(docProject && pinnedDocCount === 0);
    // Fill exactly the unpinned slots. Pinned films are already placed.
    const fillCount = ratioSlots.length - pinned.length - (docNeedsCopy ? 1 : 0);
    const eligiblePool = pool.filter(p => p.id !== "doc");
    const byPriority = eligiblePool.slice().sort((a, b) => rank(a.id) - rank(b.id) || rand() - .5);
    const base = eligiblePool.length ? Math.floor(fillCount / eligiblePool.length) : 0;
    const extra = eligiblePool.length ? fillCount % eligiblePool.length : 0;
    const copies = [];
    byPriority.forEach((p, i) => { for (let k = 0; k < base + (i < extra ? 1 : 0); k++) copies.push(p); });
    if (docNeedsCopy) copies.push(docProject);
    // The big hero tiles are reserved for the priority films, shared out as evenly as possible.
    const heroUse = new Map();
    ratioSlots.filter(s => s.pinned && s.hero).forEach(s => heroUse.set(s.project.id, (heroUse.get(s.project.id) || 0) + 1));
    for (const slot of ratioSlots.filter(s => !s.pinned && s.hero)) {
      const options = copies.filter(p => PRIORITY_PROJECT_IDS.has(p.id));
      if (!options.length) break;
      options.sort((a, b) => (heroUse.get(a.id) || 0) - (heroUse.get(b.id) || 0) || rank(a.id) - rank(b.id));
      const pick = options[0];
      copies.splice(copies.indexOf(pick), 1);
      slot.project = pick; slot.heroLocked = true;
      heroUse.set(pick.id, (heroUse.get(pick.id) || 0) + 1);
    }
    for (let i = copies.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [copies[i], copies[j]] = [copies[j], copies[i]]; }
    const remainingSlots = ratioSlots.filter(s => !s.pinned && !s.heroLocked);
    if (copies.length !== remainingSlots.length || copies.some(p => !p)) {
      throw new Error(`Tile assignment mismatch for ${ratio}: ${copies.length} projects for ${remainingSlots.length} slots`);
    }
    remainingSlots.forEach(s => { s.project = copies.pop(); });
  }

  // Distances around the loop (a little weight on vertical offset).
  const D = slots.map(a => Float32Array.from(slots, b => torusDx(a.x, b.x) + Math.abs(a.y - b.y) * .15));
  const groupSlots = new Map();
  const addTo = (g, i) => { if (!groupSlots.has(g)) groupSlots.set(g, new Set()); groupSlots.get(g).add(i); };
  slots.forEach((s, i) => addTo(groupOf(s.project.id), i));
  const target = new Map();
  groupSlots.forEach((set, g) => target.set(g, .92 * T / set.size)); // ideal spacing: evenly spread around the loop
  const NEAR = Math.max(250, (window.innerWidth / (window.innerHeight / 100)) * 1.15);
  const weight = (a, b) => a === b ? 1 : groupOf(a) === groupOf(b) ? .55 : 0;
  const cost = (i, project) => {
    const g = groupOf(project.id), dt = target.get(g); let c = 0;
    for (const j of groupSlots.get(g)) {
      if (j === i) continue;
      const w = weight(project.id, slots[j].project.id);
      if (w) {
        const d = D[i][j];
        if (d < dt) { const k = 1 - d / dt; c += w * k * k; }
        if (d < NEAR) { const k = 1 - d / NEAR; c += w * 2.5 * k * k; } // never within one screen of each other
      }
    }
    return c;
  };
  const movable = slots.filter(s => !s.pinned);
  // Swaps only happen inside a class, so hero tiles keep priority films and ratios never mix.
  const classKey = s => `${s.ratio}|${s.heroLocked ? "H" : "N"}`;
  const byClass = new Map();
  movable.forEach(s => { const k = classKey(s); if (!byClass.has(k)) byClass.set(k, []); byClass.get(k).push(s); });
  const iterations = 60000;
  for (let it = 0; it < iterations; it++) {
    const temp = .25 * Math.pow(.004 / .25, it / iterations);
    const a = movable[Math.floor(rand() * movable.length)];
    const group = byClass.get(classKey(a));
    if (group.length < 2) continue;
    const b = group[Math.floor(rand() * group.length)];
    if (a === b || a.project.id === b.project.id) continue;
    const before = cost(a.i, a.project) + cost(b.i, b.project);
    const pa = a.project, pb = b.project;
    groupSlots.get(groupOf(pa.id)).delete(a.i); groupSlots.get(groupOf(pb.id)).delete(b.i);
    a.project = pb; b.project = pa;
    addTo(groupOf(pb.id), a.i); addTo(groupOf(pa.id), b.i);
    const after = cost(a.i, a.project) + cost(b.i, b.project);
    if (after > before && rand() >= Math.exp((before - after) / temp)) {
      groupSlots.get(groupOf(pb.id)).delete(a.i); groupSlots.get(groupOf(pa.id)).delete(b.i);
      a.project = pa; b.project = pb;
      addTo(groupOf(pa.id), a.i); addTo(groupOf(pb.id), b.i);
    }
  }
}

// Hard rule: the same clip is never visible twice on one screen. "One screen" is the space between two
// tiles, set generously (at least 260 svh, wider than a 21:9 window) so resizing does not break it.
function enforceUniqueOnScreen({slots}) {
  const view = Math.max(260, window.innerWidth / (window.innerHeight / 100) + 20);
  const near = slots.map(a => slots.filter(b => a !== b && a.ratio === b.ratio && torusDx(a.x, b.x) - (a.w + b.w) / 2 < view));
  const copies = new Map();
  slots.forEach(s => copies.set(s.project.id, (copies.get(s.project.id) || 0) + 1));
  const clashes = (slot, id) => near[slot.i].filter(o => o.project.id === id).length;
  for (let pass = 0; pass < 40; pass++) {
    let changed = false;
    for (const slot of slots) {
      if (slot.pinned || !clashes(slot, slot.project.id)) continue;
      // Fewest clashes first, then keep priority films on big tiles, then the least used film.
      const score = p => clashes(slot, p.id) * 1000 + (slot.hero && !PRIORITY_PROJECT_IDS.has(p.id) ? 100 : 0) + (copies.get(p.id) || 0) + rand() * .5;
      const options = projectPools[slot.ratio].filter(p => p.id !== "doc" && p.id !== slot.project.id);
      if (!options.length) continue;
      const pick = options.map(p => [score(p), p]).sort((a, b) => a[0] - b[0])[0][1];
      copies.set(slot.project.id, copies.get(slot.project.id) - 1);
      copies.set(pick.id, (copies.get(pick.id) || 0) + 1);
      slot.project = pick; changed = true;
    }
    if (!changed) break;
  }
}

function commitWorldAssignment(world) {
  world.slots.forEach(s => applyProjectToSlot(s.node, s.project, s.i));
  return world.slots.map(s => s.project.id);
}
function applyAssignmentToRun(run, ids) {
  const slots = [...run.querySelectorAll('.tile[data-ratio]:not(.reel-tile)')];
  if (slots.length !== ids.length) throw new Error(`Run layout mismatch: ${slots.length} tiles, ${ids.length} assignments`);
  slots.forEach((node, i) => applyProjectToSlot(node, projects.find(p => p.id === ids[i]), i));
}
const TRAILER = {id:"do-the-game", title:"Do The Game — Trailer", ratio:"16-9", platform:"youtube", videoId:"x7tVu_YEEGw",
  video:"https://youtu.be/x7tVu_YEEGw"};
const trailerCard = `<button class="trailer-card" type="button" aria-label="Play the Do The Game trailer">
  <img src="https://img.youtube.com/vi/${TRAILER.videoId}/maxresdefault.jpg" alt="" loading="lazy" decoding="async">
  <span class="trailer-play" aria-hidden="true"></span><span class="trailer-label" aria-hidden="true">WATCH TRAILER</span></button>`;

// Muted preview on hover, full player with sound on click (title and card both open it).
function bindTrailer() {
  track.querySelectorAll(".trailer-card").forEach(card => {
    const image = card.querySelector("img");
    let timer = 0;
    const fallback = () => { if (image.dataset.fell) { image.remove(); return; } image.dataset.fell = "1"; image.src = `https://img.youtube.com/vi/${TRAILER.videoId}/hqdefault.jpg`; };
    image.addEventListener("error", fallback);
    image.addEventListener("load", () => { if (image.naturalWidth <= 120) fallback(); });
    const stop = () => { clearTimeout(timer); card.querySelector("iframe")?.remove(); };
    card.addEventListener("mouseenter", () => {
      if (!window.matchMedia("(hover: hover)").matches) return;
      stop();
      timer = window.setTimeout(() => {
        const frame = document.createElement("iframe");
        frame.src = projectEmbedUrl(TRAILER, "preview");
        frame.allow = "autoplay; encrypted-media";
        frame.tabIndex = -1;
        frame.title = "Trailer preview";
        card.append(frame);
      }, 500);
    });
    card.addEventListener("mouseleave", stop);
    card.addEventListener("click", () => { stop(); openProjectPlayer(card, TRAILER); });
  });
  track.querySelectorAll(".trailer-link").forEach(link => link.addEventListener("click", () => openProjectPlayer(link, TRAILER)));
}

  const configs = {
    about: {
      copy:`<span class="kicker">BEHIND THE CAMERA</span><h1>Lucas<br>Lindgren<span>.</span></h1><p class="info-lead">Cinematographer, filmmaker and editor based in Stockholm.</p><div class="info-body"><p>I work across documentaries, commercials, branded films and other visual projects — moving between cinematography, camera, lighting and editing.</p><p>I’m interested in people, atmosphere and images that serve a story. Available for selected projects in Sweden and internationally.</p></div>`
    },
    rightnow: {
      copy:`<div class="now-text"><span class="kicker">A CURRENT CHAPTER</span><h2>Right<br>now<span>.</span></h2><div class="current-work"><span class="kicker">IN PRODUCTION</span><h3><button class="trailer-link" type="button">DO THE GAME <span aria-hidden="true">↗</span></button></h3><p>A documentary journey following the people behind the creation of Den of Wolves, and the personal cost of pursuing a dream.</p><span class="current-meta">DOCUMENTARY SERIES · STOCKHOLM</span></div></div>${trailerCard}`
    },
    contact: {
      copy:`<span class="kicker">HAVE SOMETHING IN MIND?</span><h2>Let's make<br>something<span>.</span></h2><a class="contact-email" href="mailto:lucas@lindcine.com">lucas@lindcine.com <span>↗</span></a><span class="contact-location">STOCKHOLM, SWEDEN · AVAILABLE INTERNATIONALLY</span>`
    }
  };
const infoPanel = kind => `<div class="info-copy info-copy--${kind}" data-anchor="${kind}">
  ${configs[kind].copy}
</div>`;
// Geometry is shared for a seamless loop, but each repeated world run gets
// its own project assignment. This prevents identical thumbnail patterns at
// the loop seam and gives the visible viewport a much larger unique pool.
// V85 — remember the finished layout (geometry + which film sits in which tile).
// It is keyed on the saved seed, the screen shape, the film catalogue and the
// script version, so any change to those quietly rebuilds it from scratch.
const LAYOUT_CACHE_KEY = "lindcine-layout-cache-v10";
const layoutTag = () => [
  SEED0, Math.round(window.innerWidth / window.innerHeight * 20),
  projects.map(p => p.id + p.ratio).join(","),
  (document.currentScript && document.currentScript.src.split("?")[1]) || "dev"
].join("|");
let cachedLayout = null;
try {
  const raw = window.localStorage.getItem(LAYOUT_CACHE_KEY);
  const parsed = raw && JSON.parse(raw);
  if (parsed && parsed.tag === layoutTag() && parsed.plan && Array.isArray(parsed.ids)) cachedLayout = parsed;
} catch (_) {}
let planPool = cachedLayout ? [cachedLayout.plan] : buildPlanPool();
let plan = planPool[0];
const BACKGROUNDS = {about:"about-bg.webp", rightnow:"rightnow-bg.webp", contact:"contact-bg.webp"};
function buildRunHTML() {
  const tiles = plan.tiles.map(([x, y, h, ratio, z], i) => tile({id:"__slot", ratio}, "wall-tile ovl", false,
    `--t:${i % 6};left:${x}svh;top:${y}svh;width:${(h * TILE_RATIOS[ratio]).toFixed(2)}svh;height:${h}svh;--z:${z}`, ratio)).join("");
  const reel = reelTile().replace('class="tile reel-tile"', `class="tile reel-tile" style="left:${plan.reelX.toFixed(2)}svh"`);
  const islands = plan.islands.map(({kind, x}) => `<div class="island info-copy--${kind}" style="left:${x.toFixed(2)}svh"><div class="info-backdrop" aria-hidden="true"><img class="section-background" src="${BACKGROUNDS[kind]}" alt="" decoding="async"><span class="info-backdrop-shade"></span></div>${infoPanel(kind)}</div>`).join("");
  return islands + reel + tiles;
}
const renderRun = copy => `<div class="world-run" data-copy="${copy}">${buildRunHTML()}</div>`;



function renderFromCache() {
  track.innerHTML = renderRun(1);
  const world = collectWorldSlots(track.firstElementChild);
  const byId = new Map(projects.map(p => [p.id, p]));
  if (world.slots.length !== cachedLayout.ids.length || cachedLayout.ids.some(id => !byId.has(id))) return false;
  world.slots.forEach((s, i) => { s.project = byId.get(cachedLayout.ids[i]); });
  const ids = commitWorldAssignment(world);
  track.insertAdjacentHTML("afterbegin", renderRun(0));
  track.insertAdjacentHTML("beforeend", renderRun(2));
  track.querySelectorAll('.world-run[data-copy="0"], .world-run[data-copy="2"]').forEach(run => applyAssignmentToRun(run, ids));
  return true;
}
function render() {
  validateProjectCatalogue();
  if (cachedLayout) {
    try { if (renderFromCache()) return; } catch (_) {}
    // Cache did not fit this page: rebuild everything the normal way.
    cachedLayout = null; planPool = buildPlanPool(); plan = planPool[0]; track.innerHTML = "";
  }
  // Find a layout where all priority films fit around the showreel on the
  // first screen (needs a couple of 2.35:1 tiles and a square tile in view).
  let world = null, best = null;
  for (let attempt = 0; attempt < planPool.length; attempt++) {
    track.innerHTML = renderRun(1);
    world = collectWorldSlots(track.firstElementChild);
    const result = placePriorityFilms(world);
    if (!best || result.front > best.front || (result.front === best.front && result.quality < best.quality)) best = {front: result.front, quality: result.quality, plan};
    if (result.front === result.total && result.maxDist <= result.goodEnough) { best = null; break; }
    plan = planPool[(attempt + 1) % planPool.length];
  }
  if (best) { // no perfect layout found: use the best one
    plan = best.plan;
    track.innerHTML = renderRun(1);
    world = collectWorldSlots(track.firstElementChild);
    placePriorityFilms(world);
  }
  distributeRemainingFilms(world);
  enforceUniqueOnScreen(world);
  const ids = commitWorldAssignment(world);
  // Identical copies before and after: the endless-scroll jump is invisible.
  track.insertAdjacentHTML("afterbegin", renderRun(0));
  track.insertAdjacentHTML("beforeend", renderRun(2));
  track.querySelectorAll('.world-run[data-copy="0"], .world-run[data-copy="2"]').forEach(run => applyAssignmentToRun(run, ids));
  try { window.localStorage.setItem(LAYOUT_CACHE_KEY, JSON.stringify({tag: layoutTag(), plan, ids})); } catch (_) {}
  const counts = {};
  ids.forEach(id => counts[id] = (counts[id] || 0) + 1);
  console.info("LINDCINE wall:", {tiles: ids.length, films: Object.keys(counts).length, copiesPerFilm: [Math.min(...Object.values(counts)), Math.max(...Object.values(counts))]});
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
  setHovered(null);
  if (!panel) return;
  if (activeInfoPanel === panel) return;
  stopActive();
  clearInfoPanelHover();
  activeInfoPanel = panel;
  panel.classList.add("info-hover-active");
  panel.closest(".island")?.classList.add("info-hover-active");
  document.body.classList.add("info-hover");
}
function deactivateInfoPanel(panel) {
  if (activeInfoPanel !== panel) return;
  clearInfoPanelHover();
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
    script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.5.20";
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
  const rect = {width: tileNode.offsetWidth, height: tileNode.offsetHeight}; // unaffected by hover scaling
  if (!rect.width || !rect.height) return;
  const zoom = project.zoom || 1;
  const tileRatio = rect.width / rect.height;
  const playerRatio = TILE_RATIOS[project.ratio] || (16 / 9);
  if (tileRatio > playerRatio) {
    frame.style.width = `${rect.width * zoom}px`;
    frame.style.height = `${rect.width / playerRatio * zoom}px`;
  } else {
    frame.style.height = `${rect.height * zoom}px`;
    frame.style.width = `${rect.height * playerRatio * zoom}px`;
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
  setHovered(null);
  if (!project || !project.video) return;
  stopActive();
  lastFocusedTile = tileNode;
  const localMode = project.platform === "local" || project.platform === "cloudinary";
  const mediaflowMode = project.platform === "mediaflow";
  projectModal.querySelector(".project-modal-dialog").classList.toggle("local-mode", localMode);
  projectModalFrame.classList.toggle("local-mode", localMode);
  projectModal.querySelector(".project-modal-dialog").classList.toggle("mediaflow-mode", mediaflowMode);
  projectModalFrame.classList.toggle("mediaflow-mode", mediaflowMode);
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
  if (tileNode.classList.contains("reel-tile")) dimTimer = window.setTimeout(() => document.body.classList.add("dim"), 800);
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

/* ---- Lift on hover. The clips lying on top of the hovered one glide apart, it moves to the top of the pile,
   and they glide back underneath. Leaving plays the same move in reverse. ---- */
const LIFT_DELAY = 400, LIFT_TIME = 850, LIFT_BACK = .62; // ms; going back takes LIFT_BACK of the time // ms: rest on a clip, then one continuous move
let liftZ = 2500;                         // above every wall tile and above the showreel (2000)
// Only ONE clip is ever raised or moving. A new one waits until the old one is back, so nothing can
// stack two movements on each other and make edges jitter.
const lift = {up: null, want: null, ready: null, busy: false};

const worldBox = n => { const x = n.offsetLeft + n.parentElement.offsetLeft, y = n.offsetTop; return {l: x, t: y, r: x + n.offsetWidth, b: y + n.offsetHeight}; };
// Which clips lie on top of this one, and how far must each move to stop covering it?
function coveringTiles(node) {
  const z = n => +n.style.getPropertyValue("--z"), a = worldBox(node), mine = z(node), found = [];
  for (const other of track.querySelectorAll(".wall-tile")) {
    if (other === node || z(other) < mine) continue;
    const b = worldBox(other), ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    if (ox <= 0 || oy <= 0) continue;
    const sx = b.l + b.r > a.l + a.r ? 1 : -1, sy = b.t + b.b > a.t + a.b ? 1 : -1;
    const outX = sx > 0 ? a.r - b.l : b.r - a.l, outY = sy > 0 ? a.b - b.t : b.b - a.t;
    found.push({node: other, x: outX < outY ? sx * (outX + 8) : 0, y: outX < outY ? 0 : sy * (outY + 8)});
  }
  return found;
}
// The showreel never moves. Instead the raised clip starts with a hole exactly where the showreel covers it
// (so changing the stacking order shows nothing) and then grows smoothly over the showreel's edge.
function reelHole(node) {
  const a = worldBox(node), w = a.r - a.l, h = a.b - a.t, M = 90; // M: room for the shadow
  for (const reel of track.querySelectorAll(".reel-tile")) {
    const b = worldBox(reel);
    const x0 = Math.max(0, b.l - a.l), x1 = Math.min(w, b.r - a.l), y0 = Math.max(0, b.t - a.t), y1 = Math.min(h, b.b - a.t);
    if (x1 <= x0 || y1 <= y0) continue;
    const left = x0 < .5, right = x1 > w - .5, top = y0 < .5, bottom = y1 > h - .5;
    return grown => { // 0 = hidden behind the showreel, 1 = fully in front
      let L = left ? -M : x0, R = right ? w + M : x1, T = top ? -M : y0, B = bottom ? h + M : y1;
      if (right && !left) { L = x0 + (w - x0) * grown; R = w + M * (1 - grown); }
      if (left && !right) { R = x1 * (1 - grown); L = -M * (1 - grown); }
      if (bottom && !top) { T = y0 + (h - y0) * grown; B = h + M * (1 - grown); }
      if (top && !bottom) { B = y1 * (1 - grown); T = -M * (1 - grown); }
      const points = [[-M, -M], [w + M, -M], [w + M, h + M], [-M, h + M], [-M, -M], [L, T], [L, B], [R, B], [R, T], [L, T], [-M, -M]];
      return `polygon(evenodd, ${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;
    };
  }
  return null;
}
// One smooth swell: away, turn without stopping, and back.
// Extra ease in and out: time itself is slowed at both ends (the middle, where the order changes, stays put).
const SWELL = Array.from({length: 41}, (_, i) => { const t = i / 40, eased = .5 * t + .5 * t * t * (3 - 2 * t); return Math.sin(Math.PI * eased) ** 1.6; });

function runLift(node, up) {
  lift.busy = true;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !node.animate;
  const covering = still ? [] : coveringTiles(node), hole = still ? null : reelHole(node);
  const time = still ? 0 : (covering.length ? LIFT_TIME : LIFT_TIME * .65) * (up ? 1 : LIFT_BACK);
  // The change of order happens while nothing overlaps: half way if clips must make room, otherwise at once/at the end.
  const swapAt = covering.length ? .5 : up ? 0 : 1;
  node.classList.toggle("is-rising", up);
  covering.forEach(c => c.node.animate(SWELL.map(v => ({translate: `${(c.x * v).toFixed(1)}px ${(c.y * v).toFixed(1)}px`})), {duration: time}));
  let swapped = false, grow = null;
  const swap = () => {
    swapped = true;
    if (up) {
      if (hole) node.style.clipPath = hole(0);
      node.style.zIndex = String(++liftZ);
      if (hole) grow = node.animate([{clipPath: hole(0)}, {clipPath: hole(1)}],
        {duration: time * (covering.length ? .5 : 1), easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards"});
    } else {
      grow?.cancel(); node.liftGrow?.cancel();
      node.style.zIndex = ""; node.style.clipPath = "";
    }
  };
  if (!up && hole) { // draw back behind the showreel before the order changes
    node.liftGrow?.cancel();
    node.liftGrow = node.animate([{clipPath: hole(1)}, {clipPath: hole(0)}],
      {duration: time * (covering.length ? .5 : 1), easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards"});
  }
  const start = performance.now();
  const tick = now => {
    const t = time ? Math.min(1, (now - start) / time) : 1;
    if (!swapped && t >= swapAt) { swap(); if (up && grow) node.liftGrow = grow; }
    if (up && t >= .7 && lift.want === node) { lift.ready?.(); lift.ready = null; } // preview starts within the move
    if (t < 1) { requestAnimationFrame(tick); return; }
    if (up) { node.liftGrow?.cancel(); node.style.clipPath = ""; }
    lift.up = up ? node : null; lift.busy = false;
    pumpLift();
  };
  requestAnimationFrame(tick);
}
function pumpLift() {
  if (lift.busy) return;
  if (lift.up && lift.up !== lift.want) runLift(lift.up, false);
  else if (!lift.up && lift.want) runLift(lift.want, true);
  else if (lift.up) { lift.ready?.(); lift.ready = null; }
}

/* Hover is decided by the pointer's own movement. Clips gliding under a resting pointer therefore never
   start or stop anything, which is what made edges dance. */
let hovered = null, lastPointerType = "mouse";
const TOUCH_TWO_TAPS = true; // false: one tap opens the video directly on phones and tablets
const pointer = {x: -1, y: -1};
function setHovered(node, delay) {
  if (node === hovered) return;
  clearTimeout(hoverTimer);
  const old = hovered;
  hovered = node;
  if (old) {
    if (activeTile === old && !old.classList.contains("is-full")) stopActive();
    if (old.classList.contains("reel-tile")) old.classList.remove("is-rising");
    else if (lift.want === old) { lift.want = null; lift.ready = null; pumpLift(); }
  }
  if (!node) return;
  const isReel = node.classList.contains("reel-tile");
  hoverTimer = window.setTimeout(() => {
    if (isReel) { node.classList.add("is-rising"); activate(node); return; }
    lift.want = node; lift.ready = () => activate(node); pumpLift();
  }, delay ?? (isReel ? 180 : LIFT_DELAY));
}
const holdsPointer = node => { const r = node.getBoundingClientRect(); return pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom; };
function bindHover() {
  viewport.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    pointer.x = event.clientX; pointer.y = event.clientY;
    // the raised clip keeps the hover for as long as the pointer is inside it
    if (hovered && hovered === lift.want && holdsPointer(hovered)) return;
    setHovered(event.target.closest?.(".tile") || null);
  });
  viewport.addEventListener("pointerleave", event => { if (event.pointerType !== "touch") setHovered(null); });
  // remember how the last press was made, and where
  viewport.addEventListener("pointerdown", event => { lastPointerType = event.pointerType; pointer.x = event.clientX; pointer.y = event.clientY; });
  viewport.addEventListener("click", event => { if (lastPointerType === "touch" && !event.target.closest(".tile")) setHovered(null); });
  viewport.addEventListener("scroll", () => { if (hovered && !holdsPointer(hovered)) setHovered(null); }, {passive: true});
  track.addEventListener("focusin", event => { const tile = event.target.closest(".tile"); if (tile?.matches(":focus-visible")) setHovered(tile); });
  track.addEventListener("focusout", event => { if (event.target.closest(".tile") === hovered) setHovered(null); });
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
    tileNode.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      if (TOUCH_TWO_TAPS && lastPointerType === "touch" && event.detail && hovered !== tileNode && !tileNode.classList.contains("reel-tile")) {
        setHovered(tileNode, 0);
        return;
      }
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

let viewCentre = 0;
function measure(keepPosition = false) {
  const oldCycle = cycleWidth;
  const first = track.querySelector('.world-run[data-copy="0"]');
  const middle = middleRun();
  const reel = middle?.querySelector(".reel-tile");
  if (!first || !middle || !reel) return;
  cycleWidth = middle.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const rect = reel.getBoundingClientRect();
  const center = rect.left - viewport.getBoundingClientRect().left + viewport.scrollLeft + rect.width / 2;
  const initial = cycleWidth + center - viewport.clientWidth / 2;
  const next = keepPosition && oldCycle ? viewCentre / oldCycle * cycleWidth - viewport.clientWidth / 2 : initial;
  stopFlight();
  viewport.scrollLeft = next;
  targetScroll = next;
  viewCentre = next + viewport.clientWidth / 2;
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

let scrollPos = 0, lastTime = 0;
function animate(now) {
  const dt = Math.min(50, lastTime ? now - lastTime : 16);
  lastTime = now;
  const delta = targetScroll - scrollPos;
  const done = Math.abs(delta) < .8;
  scrollPos = done ? targetScroll : scrollPos + delta * (1 - Math.pow(.001, dt / 1000));
  viewport.scrollLeft = scrollPos;
  const before = targetScroll;
  rebase();
  scrollPos += targetScroll - before;
  if (done) { animationFrame = 0; lastTime = 0; motionBlurBoost = 1; return; }
  animationFrame = requestAnimationFrame(animate);
}
function stopFlight() {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  animationFrame = 0; lastTime = 0; targetScroll = viewport.scrollLeft;
}

function scrollToX(value, navigationFlight = false) {
  targetScroll = value;
  if (navigationFlight) motionBlurBoost = 1.25;
  if (!animationFrame) { scrollPos = viewport.scrollLeft; animationFrame = requestAnimationFrame(animate); }
}

function nearestNode(selector) { // the copy of a section that is closest to where you are now
  const centre = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
  const distance = n => { const r = n.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - centre); };
  return [...track.querySelectorAll(selector)].sort((p, q) => distance(p) - distance(q))[0];
}
function goToAnchor(name) {
  const node = nearestNode(`[data-anchor="${name}"]`);
  if (!node) return;
  const rect = node.getBoundingClientRect();
  scrollToX(viewport.scrollLeft + rect.left + rect.width / 2 - viewport.clientWidth / 2, true);
}

function goToReel() {
  const node = nearestNode(".reel-tile");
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
  if (!animationFrame) { rebase(); targetScroll = viewport.scrollLeft; }
});

viewport.addEventListener("touchstart", stopFlight, {passive:true});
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

// A gold ring that slides between the four buttons in step with the position on the wall.
const navEl = document.querySelector(".main-nav");
const navRing = document.createElement("span");
navRing.className = "nav-ring";
navRing.setAttribute("aria-hidden", "true");
const navRing2 = navRing.cloneNode(); // enters from the left while the first ring leaves to the right
navEl.prepend(navRing2, navRing);
const NAV_ORDER = ["showreel", "about", "rightnow", "contact"];
let anchorX = {}, navBoxes = {};
function measureNav() {
  const middle = middleRun();
  if (!middle) return;
  const mr = middle.getBoundingClientRect();
  for (const name of NAV_ORDER) {
    const node = middle.querySelector(name === "showreel" ? ".reel-tile" : `[data-anchor="${name}"]`);
    if (node) { const r = node.getBoundingClientRect(); anchorX[name] = r.left - mr.left + r.width / 2; }
  }
  navEl.querySelectorAll("button[data-go]").forEach(b => { navBoxes[b.dataset.go] = {left: b.offsetLeft, width: b.offsetWidth}; });
}
function placeRing(el, left, width) {
  el.style.width = `${width}px`;
  el.style.transform = `translateX(${left}px)`;
  el.style.visibility = "visible";
}
let lastNavNearest = null;
function updateNavState() {
  if (!cycleWidth || NAV_ORDER.some(n => anchorX[n] === undefined || !navBoxes[n])) return;
  const c = ((viewport.scrollLeft + viewport.clientWidth / 2 - cycleWidth) % cycleWidth + cycleWidth) % cycleWidth;
  const first = anchorX[NAV_ORDER[0]], cc = c < first ? c + cycleWidth : c;
  let i = 0;
  for (let k = 0; k < NAV_ORDER.length; k++) if (cc >= anchorX[NAV_ORDER[k]]) i = k;
  const j = (i + 1) % NAV_ORDER.length, wraps = j === 0;
  const a = anchorX[NAV_ORDER[i]], b = wraps ? anchorX[NAV_ORDER[0]] + cycleWidth : anchorX[NAV_ORDER[j]];
  const t = Math.max(0, Math.min(1, (cc - a) / (b - a || 1)));
  const A = navBoxes[NAV_ORDER[i]], B = navBoxes[NAV_ORDER[j]], edge = navEl.clientWidth;
  if (!wraps) {
    placeRing(navRing, A.left + (B.left - A.left) * t, A.width + (B.width - A.width) * t);
    navRing2.style.visibility = "hidden";
  } else {
    // After Contact the ring keeps moving right, leaves through the right edge,
    // and a second ring enters from the left edge on its way to Showreel.
    placeRing(navRing, A.left + (edge - A.left) * t, A.width);
    placeRing(navRing2, -B.width + (B.left + B.width) * t, B.width);
  }
  const nearest = NAV_ORDER[t < .5 ? i : j];
  if (nearest === lastNavNearest) return;
  lastNavNearest = nearest;
  navEl.querySelectorAll("button[data-go]").forEach(btn => {
    if (btn.dataset.go === nearest) btn.setAttribute("aria-current", "true"); else btn.removeAttribute("aria-current");
  });
}
let navFrame = 0;
const queueNavState = () => { if (!navFrame) navFrame = requestAnimationFrame(() => { navFrame = 0; updateNavState(); }); };
viewport.addEventListener("scroll", () => { viewCentre = viewport.scrollLeft + viewport.clientWidth / 2; queueNavState(); }, {passive:true});

function decorateTiles() {
  track.querySelectorAll(".wall-tile[data-id]").forEach(node => {
    const project = projects.find(p => p.id === node.dataset.id);
    if (!project) return;
    const title = project.title.replace(/ Insta.*$/, "");
    const unnamed = /^(Project \d+|GRADED)/.test(title);
    node.setAttribute("aria-label", unnamed ? "Play project film" : `Play ${title}`);
    if (!unnamed) node.insertAdjacentHTML("beforeend", `<span class="tile-title" aria-hidden="true">${esc(title)}</span>`);
  });
  // The two outer copies only exist for the endless loop: keep them out of the tab order.
  track.querySelectorAll('.world-run:not([data-copy="1"]) :is(.tile, a, button)').forEach(n => n.tabIndex = -1);
}
// One opening moment: the wall lights up outwards from the showreel.
function playIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const mid = window.innerWidth / 2;
  track.querySelectorAll(".wall-tile").forEach(node => {
    const r = node.getBoundingClientRect();
    if (r.right < 0 || r.left > window.innerWidth) return;
    node.animate([{opacity:0}, {opacity:1}], {duration:700, delay:150 + Math.abs(r.left + r.width / 2 - mid) * .9, easing:"ease-out", fill:"backwards"});
  });
}

// V85 — logo fades and the info-section atmosphere only run while on screen.
// Several hundred CSS animations used to tick all the time, even far off-screen.
function watchVisibility() {
  if (!("IntersectionObserver" in window)) { track.querySelectorAll(".tile, .island").forEach(n => n.classList.add("is-on")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle("is-on", e.isIntersecting));
  }, {root: viewport, rootMargin: "0px 300px 0px 300px"});
  track.querySelectorAll(".tile, .island").forEach(n => io.observe(n));
}

render();
decorateTiles();
watchVisibility();
bindTiles();
bindHover();
bindTrailer();
requestAnimationFrame(() => {
  measure();
  measureNav();
  updateNavState();
  playIntro();
});
if (document.fonts?.ready) document.fonts.ready.then(() => { measureNav(); updateNavState(); });
let resizeTimer = 0, sizeSeen = [window.innerWidth, window.innerHeight];
window.addEventListener("resize", () => {
  if (HANDHELD && window.innerWidth === sizeSeen[0] && Math.abs(window.innerHeight - sizeSeen[1]) < 160) return;
  sizeSeen = [window.innerWidth, window.innerHeight];
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { measure(true); measureNav(); updateNavState(); }, 120);
});

/* Subtle horizontal motion blur. Navigation flights get a small extra lift;
   the filter fades away as soon as horizontal movement settles. */
document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="mblur" x="-18%" y="-8%" width="136%" height="116%" color-interpolation-filters="sRGB"><feGaussianBlur id="mblurStd" stdDeviation="0 0"/></filter></svg>');
(function motionBlur() {
  const std = document.querySelector("#mblurStd");
  let last = viewport.scrollLeft, amount = 0, active = false, running = false, still = 0;
  const finePointer = window.matchMedia("(pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function loop() {
    const current = viewport.scrollLeft;
    let dx = current - last;
    last = current;
    if (cycleWidth && Math.abs(dx) > cycleWidth * .3) dx = 0; // ignore seamless-loop rebasing
    const target = reduced.matches || !finePointer.matches ? 0 : Math.min(3.2, Math.abs(dx) * .065 * motionBlurBoost);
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
    still = dx || active ? 0 : still + 1;
    if (still < 10) requestAnimationFrame(loop); else running = false;
  }
  viewport.addEventListener("scroll", () => {
    if (!running) { running = true; still = 0; requestAnimationFrame(loop); }
  }, {passive:true});
})();


