LINDCINE V118

- Prioritet kring showreel: Skin, Vattenfall Fjärrvärme, Unibet, Demokrati Pågår, Skånetrafiken, Tele2, Airforestry, Picadeli, NICK'S, Happy Socks, The Beauty of Golf, Kolmården. Ändra ordningen i PRIORITY_PROJECT_ORDER i script.js.
- Hover: 0,45 s väntan, sedan en sammanhängande rörelse. Bara ett klipp i rörelse åt gången. Klipp under showreel växer fram över kanten; showreel står helt still. LIFT_DELAY och LIFT_TIME i script.js.
- Ingen nedtoning på vanliga klipp (finns kvar för showreel, About, Right now och Contact).
- Do The Game: trailerkort i Right now (tyst förhandsvisning vid hover, spelare vid klick). Titeln är också klickbar.
- Snabbare layoutsökning, nedtoning bara av det som syns, klipp utanför skärmen ritas inte.
- Samma klipp syns aldrig två gånger på en skärm (från V110).
- Layoutcache v10, ?v=118. Ny slumpad vägg: ?newmosaic=1.
- Mjukare easy ease: LIFT_TIME 1300 ms, extra långsam start och stopp.
- Mobil/surfplatta: första tryck lyfter klippet fram och förhandsvisar, andra trycket öppnar (TOUCH_TWO_TAPS i script.js). Kortare slinga och lättare skuggor på telefoner, ingen onödig omräkning när adressfältet glider, liggande telefon har egen textstorlek, större knappar.
- Ren spelare: ingen titel, ingen länk till YouTube/Vimeo. Inga externa länkar eller käll-adresser kvar i sidans HTML.
- Snabbare lyft: LIFT_TIME 850 ms, tillbaka på 62 % av tiden (LIFT_BACK), väntan 400 ms. Byte mellan två klipp ca 1,1 s (tidigare ca 2,3 s).
- Kortare vägg: loopen är 1850 svh (tidigare 2400), ca 5 klipp mellan sektionerna.
- Fix: loopens bredd i CSS (--T) sätts nu från koden. På telefoner (kortare loop) stämde den inte i V114–V116.
- Ny fördelning av klipp: alla klipp används en gång innan något används igen (överskott går till prioriteringsklippen först). Samma klipp syns aldrig två gånger på en skärm. Samma företag/logga undviks så långt det går. Stora rutor föredrar prioriteringsklipp.
- Layoutcache v11, ?v=118.
- Klipp vid showreel: klippet själv glider åt sidan, byter lager och glider tillbaka framför showreel (showreel står still). Lagerbytet ligger i själva animationen så det inte kan hamna fel i tid.
