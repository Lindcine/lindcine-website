/* LINDCINE v104 — organic edge-to-edge horizontal film wall (loop-aware clip distribution, priority hero tiles, endless nav ring).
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
  {id:"new11",title:"Project 11",ratio:"2-35",zoom:1.1,platform:"youtube",videoId:"hHhT0DtJwB4",video:"https://www.youtube.com/watch?v=hHhT0DtJwB4",image:"https://img.youtube.com/vi/hHhT0DtJwB4/maxresdefault.jpg",fallbackImage:"https://img.youtube.com/vi/hHhT0DtJwB4/hqdefault.jpg"},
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
    <img class="reel-poster" src="reel-poster.webp" alt="Lucas Lindgren cinematography showreel thumbnail" loading="eager" decoding="async">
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
const T = 2400, HT = 26, HM = 48, HB = 26, PANEL = REEL_RATIO*HM, ISL = 210;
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
  // A single tile that fills the whole band height is a "hero" tile (middle band only).
  if (out.length === 1) { const r = out[0]; return H === HM ? r.w <= 118 : r.h >= 10.5 && r.w >= 20 && r.w <= 72; }
  // Otherwise keep the clusters small and avoid tiny tiles.
  return out.length <= 4 && out.every(r => r.h >= 12.5 && r.w >= 21 && r.h <= 30 && r.w <= 72);
}
const genMid = ctx => {
  for (let tries = 0; ; tries++) {
    const c = ctx.slice();
    const hero = rand() < .17;
    const depth = rand() < .32 ? 3 : 2;
    const b = hero ? {leaf: pickRatio(c)} : genNode(c, depth, true);
    if (!hero && b.leaf) continue;
    if (okBlock(b, HM)) { ctx.splice(0, ctx.length, ...c); return b; }
    if (tries > 5000) { const fallback = {leaf: pickRatio(ctx)}; return fallback; }
  }
};
// The two middle-band segments touching the showreel must never be single,
// full-height hero tiles. Their geometry stays deliberately subdivided.
const genMidBesideReel = ctx => {
  for (let tries = 0; ; tries++) {
    const c = ctx.slice();
    const depth = rand() < .32 ? 3 : 2;
    const b = genNode(c, depth, true);
    if (b.leaf) continue;
    if (okBlock(b, HM)) { ctx.splice(0, ctx.length, ...c); return b; }
    if (tries > 5000) {
      const fallback = {v:[{leaf:pickRatio(ctx)},{leaf:pickRatio(ctx)}]};
      if (okBlock(fallback, HM)) return fallback;
    }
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
      if (best >= 49.5) return true;
    }
  }
  return false;
}
const shifted = (ev, d) => ev.map(e => ({x: (((e.x - d) % T) + T) % T, y0: e.y0, y1: e.y1}));
function chooseShift(layerEv, midEv) { for (let i = 0; i < 4000; i++) { const d = rand() * T; if (!hasLongSeam(shifted(layerEv, d).concat(midEv))) return d; } return 0; }
// V103 — the strips of tiles beside About / Right now / Contact used to be four
// thin rows (~12svh) of small tiles: a cluster of thumbnails at every section.
// Now three larger rows of unequal height, and each tile is drawn 9-18% larger
// (centred), so neighbours overlap by roughly 5-9% in a random stacking order.
// Overlap values live in the plan, so a cached layout looks the same every visit.
function genFlank(ctx) {
  for (let tries = 0; tries < 300; tries++) {
    const c = ctx.slice();
    const ws = [0, 1, 2].map(() => .8 + rand() * .5), sum = ws[0] + ws[1] + ws[2];
    const rows = ws.map(w => { const h = HM * w / sum; return {h, list: rangeList(h * 1.45, 52, h, c)}; });
    if (rows.every(r => { const w = sumOf(r.list) * r.h; return w >= 25 && w <= 51; })) {
      rows.forEach(r => {
        r.ov = r.list.map(() => +(1.09 + rand() * .09).toFixed(3));
        r.z = r.list.map(() => 1 + Math.floor(rand() * 3));
      });
      ctx.splice(0, ctx.length, ...c);
      return rows;
    }
  }
  return null;
}
// V104 — scattered overlap across the whole wall (not only beside the sections).
// About a third of the normal tiles get a 8-16% centred enlargement and a random
// stacking order. Tiles near the showreel stay untouched.
function leafRefs(n, x, y, w, h, out) {
  if (n.leaf) { out.push({n, x, y, w, h}); return; }
  if (n.h) { const s = rho(n); let cx = x; n.h.forEach(c => { const cw = w * rho(c) / s; leafRefs(c, cx, y, cw, h, out); cx += cw; }); }
  else { const s = n.v.reduce((a, c) => a + 1 / rho(c), 0); let cy = y; n.v.forEach(c => { const ch = h * (1 / rho(c)) / s; leafRefs(c, x, cy, w, ch, out); cy += ch; }); }
}
function assignOverlaps(p) {
  const wrap = v => ((v % T) + T) % T, cands = [];
  let x = 0, rx = 0;
  for (const seg of p.mid) {
    if (seg.kind === "seg") {
      const s = seg.w / seg.blocks.reduce((a, b) => a + HM * rho(b), 0); let cx = x;
      seg.blocks.forEach(b => { const bw = HM * rho(b) * s, lv = []; leafRefs(b, cx, HT, bw, HM, lv); lv.forEach(r => cands.push({n: r.n, c: r.x + r.w / 2, a: r.w * r.h})); cx += bw; });
    } else if (seg.kind === "reel") rx = x + PANEL / 2;
    x += seg.w;
  }
  for (const [blocks, H, y0, d] of [[p.top, HT, 0, p.dT], [p.bottom, HB, HT + HM, p.dB]]) {
    const s = T / blocks.reduce((a, b) => a + H * rho(b), 0); let cx = 0;
    blocks.forEach(b => { const bw = H * rho(b) * s, lv = []; leafRefs(b, cx - d, y0, bw, H, lv); lv.forEach(r => cands.push({n: r.n, c: wrap(r.x) + r.w / 2, a: r.w * r.h})); cx += bw; });
  }
  cands.forEach(k => {
    const dd = Math.abs(wrap(k.c) - rx), dist = Math.min(dd, T - dd);
    const pick = rand() < .32, ov = +(1.08 + rand() * .08).toFixed(3), z = 1 + Math.floor(rand() * 3);
    if (pick && dist > 135 && k.a < 1700) { k.n.ov = ov; k.n.z = z; }
  });
}
function buildPlanOnce() {
  const ratioContext = [];
  const mk = (H, target, tol, gen) => makeSeq(H, target, tol, gen, ratioContext);
  const plan = {top: [], bottom: [], mid: []};
  const free = T - PANEL - 3*ISL, wts = [0,1,2,3].map(() => .7 + rand()*.6), ws = wts.reduce((a,b) => a + b, 0), midEv = [];
  let x = 0, si = 0;
  for (const o of ["seg","reel","seg","about","seg","rightnow","seg","contact"]) {
    if (o === "seg") {
      const w = free * wts[si] / ws;
      const besideReel = si === 0 || si === 1;
      const blocks = mk(HM, w, .0005, c => besideReel ? genMidBesideReel(c) : genMid(c));
      si++;
      plan.mid.push({kind:"seg", w, blocks});
      const ev = layerEvents(blocks, HM, HT, w); ev.forEach(e => midEv.push({x: e.x + x, y0: e.y0, y1: e.y1})); x += w; }
    else if (o === "reel") { plan.mid.push({kind:"reel", w: PANEL}); midEv.push({x, y0: HT, y1: HT+HM}, {x: x+PANEL, y0: HT, y1: HT+HM}); x += PANEL; }
    else {
      const isl = {kind: o, w: ISL, L: [], R: []};
      for (const side of ["L","R"]) {
        let y = HT;
        const rows = genFlank(ratioContext) || splitHeight().map(h => ({h, list: rangeList(26, 52, h, ratioContext)}));
        rows.forEach(row => {
          const h = row.h, list = row.list, wd = sumOf(list) * h;
          const x0 = side === "L" ? x : x + ISL - wd;
          let c = 0;
          for (const k of [...list, null]) {
            midEv.push({x: x0 + c*h, y0: y, y1: y + h});
            if (k) c += TILE_RATIOS[k];
          }
          isl[side].push(row);
          y += h;
        });
      }
      plan.mid.push(isl); x += ISL;
    }
  }
  plan.top = mk(HT, T, .0003, c => genEdge(c, HT));
  plan.bottom = mk(HB, T, .0003, c => genEdge(c, HB));
  plan.dT = chooseShift(layerEvents(plan.top, HT, 0, T), midEv); plan.dB = chooseShift(layerEvents(plan.bottom, HB, HT+HM, T), midEv);
  assignOverlaps(plan);
  return plan;
}
function planRects(p) {
  const R = []; let x = 0;
  const wrap = v => ((v % T) + T) % T;
  for (const seg of p.mid) {
    if (seg.kind === "seg") {
      const s = seg.w / seg.blocks.reduce((a, b) => a + HM * rho(b), 0); let cx = x;
      seg.blocks.forEach(b => { const bw = HM * rho(b) * s, lv = []; leaves(b, cx, HT, bw, HM, lv); lv.forEach(r => R.push({x0: r.x, x1: r.x + r.w, y0: r.y, y1: r.y + r.h})); cx += bw; });
      x += seg.w;
    } else if (seg.kind === "reel") { R.push({x0: x, x1: x + PANEL, y0: HT, y1: HT + HM, fixed: true}); x += PANEL; }
    else {
      for (const side of ["L", "R"]) { let y = HT;
        seg[side].forEach(row => { const wd = sumOf(row.list) * row.h, x0 = side === "L" ? x : x + seg.w - wd; let c = 0;
          row.list.forEach(k => { R.push({x0: x0 + c * row.h, x1: x0 + (c + TILE_RATIOS[k]) * row.h, y0: y, y1: y + row.h}); c += TILE_RATIOS[k]; }); y += row.h; }); }
      x += seg.w;
    }
  }
  for (const [blocks, H, y0, d] of [[p.top, HT, 0, p.dT], [p.bottom, HB, HT + HM, p.dB]]) {
    const s = T / blocks.reduce((a, b) => a + H * rho(b), 0); let cx = 0;
    blocks.forEach(b => { const bw = H * rho(b) * s, lv = []; leaves(b, cx - d, y0, bw, H, lv); lv.forEach(r => { const x0 = wrap(r.x); R.push({x0, x1: x0 + r.w, y0: r.y, y1: r.y + r.h}); }); cx += bw; });
  }
  return R;
}
function longestSeam(edges) { // edges: [pos, a, b] collinear segments; longest continuous run along one line
  edges.sort((p, q) => p[0] - q[0]);
  let best = 0, i = 0;
  while (i < edges.length) {
    let j = i; const iv = [];
    while (j < edges.length && edges[j][0] - edges[i][0] <= .7) { iv.push([edges[j][1], edges[j][2]]); j++; }
    iv.sort((p, q) => p[0] - q[0]);
    let cur = null;
    for (const [a, b] of iv) { if (cur && a <= cur[1] + .8) cur[1] = Math.max(cur[1], b); else cur = [a, b]; best = Math.max(best, cur[1] - cur[0]); }
    i = j;
  }
  return best;
}
function scorePlan(p) {
  const R = planRects(p), vert = [], horiz = [], H100 = HT + HM + HB;
  R.forEach(r => {
    vert.push([r.x0, r.y0, r.y1], [r.x1, r.y0, r.y1]);
    [r.y0, r.y1].forEach(y => { if ([0, HT, HT + HM, H100].every(g => Math.abs(y - g) > 1)) horiz.push([y, r.x0, r.x1]); });
  });
  const v = longestSeam(vert), h = longestSeam(horiz);
  const small = R.filter(r => !r.fixed && (r.x1 - r.x0) * (r.y1 - r.y0) < 700);
  let cluster = 0;
  for (let s = 0; s < T; s += 20) cluster = Math.max(cluster, small.filter(r => { const c = (r.x0 + r.x1) / 2; return ((c - s + T) % T) < 120; }).length);
  const hero = R.filter(r => !r.fixed && (r.x1 - r.x0) * (r.y1 - r.y0) > 1700).length;
  return Math.max(0, v - 46) * 5 + Math.max(0, h - 55) * .9 + Math.max(0, cluster - 6) * 6 + small.length * .25 - Math.min(hero, 14) * .6;
}
function frontRadiusNow() {
  const viewHalf = (window.innerWidth / (window.innerHeight / 100)) / 2;
  return Math.max(viewHalf - 10, PANEL / 2 + 22);
}
// Can the nine priority films all get a tile of the right shape on the first screen around the showreel?
function frontFeasible(p) {
  const R = planRects(p), reel = R.find(r => r.fixed), rx = (reel.x0 + reel.x1) / 2, radius = frontRadiusNow();
  const need = {"16-9": 0, "2-35": 0, "1": 0};
  PRIORITY_PROJECT_ORDER.forEach(id => { const pr = projects.find(q => q.id === id); if (pr) need[pr.ratio]++; });
  const have = {"16-9": 0, "2-35": 0, "1": 0};
  R.filter(r => !r.fixed).forEach(r => {
    const c = (r.x0 + r.x1) / 2, d = Math.min(Math.abs(c - rx) % T, T - Math.abs(c - rx) % T);
    if (d > radius) return;
    const ratio = (r.x1 - r.x0) / (r.y1 - r.y0);
    have[ratio < 1.4 ? "1" : ratio < 2.05 ? "16-9" : "2-35"]++;
  });
  return Object.keys(need).every(k => have[k] >= need[k] + (k === "16-9" ? 2 : 0));
}
function buildPlanPool(candidates = 44, keep = 16) {
  // Several candidate layouts are generated and ranked: fewest long seams and
  // least clustering of small tiles first. Only layouts that leave room for the
  // priority films around the showreel are kept (the best few form a pool).
  const list = [];
  for (let k = 0; k < candidates; k++) { const cand = buildPlanOnce(); list.push({cand, score: scorePlan(cand), ok: frontFeasible(cand)}); }
  list.sort((p, q) => (q.ok - p.ok) || (p.score - q.score));
  return list.slice(0, keep).map(e => e.cand);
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
const HERO_AREA = 1900;
function collectWorldSlots(run) {
  const runRect = run.getBoundingClientRect();
  const unit = (runRect.width || 1) / T; // pixels per svh
  const slots = [...run.querySelectorAll('.tile[data-ratio]:not(.reel-tile)')].map((node, i) => {
    const r = node.getBoundingClientRect();
    const cx = (r.left - runRect.left + r.width / 2) / unit;
    return {node, i, ratio: node.dataset.ratio, x: ((cx % T) + T) % T, y: (r.top - runRect.top + r.height / 2) / unit,
            area: (r.width * r.height) / (unit * unit), pinned: false, project: null, hero: (r.width * r.height) / (unit * unit) > HERO_AREA, heroLocked: false};
  });
  const reel = run.querySelector('.reel-tile').getBoundingClientRect();
  const reelX = ((((reel.left - runRect.left + reel.width / 2) / unit) % T) + T) % T;
  return {slots, reelX};
}

// Step 1: the nine priority films take the best tiles around the showreel.
// Returns how many of them ended up visible on the first screen.
function placePriorityFilms(world) {
  const {slots, reelX} = world;
  slots.forEach(s => { s.pinned = false; s.project = null; s.heroLocked = false; });
  const viewHalf = (window.innerWidth / (window.innerHeight / 100)) / 2;
  const frontRadius = Math.max(viewHalf - 10, PANEL / 2 + 22);
  const order = PRIORITY_PROJECT_ORDER.map(id => projects.find(p => p.id === id)).filter(Boolean);
  let front = 0, maxDist = 0, quality = 0;
  for (const [rankIndex, project] of order.entries()) {
    const candidates = slots.filter(s => !s.pinned && s.ratio === project.ratio);
    if (!candidates.length) return {front: -1, total: order.length, maxDist: Infinity, quality: Infinity, goodEnough: 0};
    const score = s => { const dx = torusDx(s.x, reelX); return Math.min(s.area, 2400) / 900 - dx / 40 - (dx > frontRadius ? 3 : 0); };
    candidates.sort((a, b) => score(b) - score(a));
    const slot = candidates[0];
    slot.pinned = true; slot.project = project;
    const dx = torusDx(slot.x, reelX);
    if (dx <= frontRadius) front++;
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
  const iterations = 120000;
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

function commitWorldAssignment(world) {
  world.slots.forEach(s => applyProjectToSlot(s.node, s.project, s.i));
  return world.slots.map(s => s.project.id);
}
function applyAssignmentToRun(run, ids) {
  const slots = [...run.querySelectorAll('.tile[data-ratio]:not(.reel-tile)')];
  if (slots.length !== ids.length) throw new Error(`Run layout mismatch: ${slots.length} tiles, ${ids.length} assignments`);
  slots.forEach((node, i) => applyProjectToSlot(node, projects.find(p => p.id === ids[i]), i));
}
const tone = () => `--t:${Math.floor(rand() * 6)};`;
function nodeHTML(n, parent) { // tile geometry follows the layout ratio, artwork may come from any project
  const flex = parent === "col" ? 1 / rho(n) : rho(n);
  if (n.leaf) {
    // Geometry only: the film itself is assigned afterwards (see assignment code).
    return tile({id:"__slot", ratio:n.leaf}, n.ov ? "wall-tile ovl" : "wall-tile", false, `${tone()}flex:${(flex*1000).toFixed(3)} 1 0${n.ov ? `;--ov:${n.ov};--z:${n.z}` : ""}`, n.leaf);
  }
  const dir = n.h ? "row" : "col";
  return `<div class="cx ${dir}" style="flex:${(flex*1000).toFixed(3)} 1 0">${(n.h || n.v).map(c => nodeHTML(c, dir)).join("")}</div>`;
}
const exact = (list, row) => list.map((k, i) => tile({id:"__slot", ratio:k}, "wall-tile ovl", false, `${tone()}flex:0 0 calc(var(--h) * ${TILE_RATIOS[k]})${row && row.ov ? `;--ov:${row.ov[i]};--z:${row.z[i]}` : ""}`, k)).join("");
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
  const side = rows => rows.map(r => `<div class="mrow" style="--h:${r.h}svh">${exact(r.list, r)}</div>`).join("");
  const backgroundFile = {about:"about-bg.webp",rightnow:"rightnow-bg.webp",contact:"contact-bg.webp"}[s.kind];
  return `<div class="island info-copy--${s.kind}" style="width:${ISL}svh"><div class="info-backdrop" aria-hidden="true"><img class="section-background" src="${backgroundFile}" alt="" loading="eager" decoding="async"><span class="info-backdrop-shade"></span></div><div class="iside l">${side(s.L)}</div><div class="iside r">${side(s.R)}</div>${infoPanel(s.kind)}</div>`;
}
// Geometry is shared for a seamless loop, but each repeated world run gets
// its own project assignment. This prevents identical thumbnail patterns at
// the loop seam and gives the visible viewport a much larger unique pool.
// V85 — remember the finished layout (geometry + which film sits in which tile).
// It is keyed on the saved seed, the screen shape, the film catalogue and the
// script version, so any change to those quietly rebuilds it from scratch.
const LAYOUT_CACHE_KEY = "lindcine-layout-cache-v6";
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

function setWallGradientPositions() {
  // V101+ — read every rect first, then write: interleaving them forced a full
  // layout for each of the ~2000 tiles (the single biggest start-up cost on mobile).
  const writes = [];
  track.querySelectorAll(".world-run").forEach(run => {
    const runRect = run.getBoundingClientRect();
    const runWidth = runRect.width || run.offsetWidth;
    if (!runWidth) return;
    run.querySelectorAll(".tile").forEach(tile => {
      const rect = tile.getBoundingClientRect();
      writes.push([tile, runWidth, Math.max(0, Math.min(runWidth - rect.width, rect.left - runRect.left))]);
    });
  });
  for (const [tile, runWidth, x] of writes) {
    tile.style.setProperty("--wall-gradient-width", `${runWidth}px`);
    tile.style.setProperty("--wall-gradient-x", `${-x}px`);
  }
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
  const rect = tileNode.getBoundingClientRect();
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
      if (!window.matchMedia("(hover: hover)").matches) return;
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
  track.querySelectorAll('.world-run:not([data-copy="1"]) :is(.tile, a)').forEach(n => n.tabIndex = -1);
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
requestAnimationFrame(() => {
  measure();
  measureNav();
  setWallGradientPositions();
  updateNavState();
  playIntro();
});
if (document.fonts?.ready) document.fonts.ready.then(() => { measureNav(); updateNavState(); });
window.addEventListener("resize", () => requestAnimationFrame(() => {
  measure(true);
  measureNav();
  setWallGradientPositions();
  updateNavState();
}));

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


