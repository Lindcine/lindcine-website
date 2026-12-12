LINDCINE V107 — scrapbook-mosaik (baserad på V106)

- Ny mosaikmotor: fri placering istället för rader/block. Lätt lutade (0,6–2,4°) och överlappande bilder av jämn storlek. Raka kanter bara kring showreel.
- About / Right now / Contact: bakgrunden tonar ut mjukt och bilderna runt om bildar en ojämn ram. Texten skalar även med skärmhöjden.
- Stabilare/snabbare: oanvänd startberäkning borttagen, resize fördröjd 120 ms, färre onödiga layoutförsök och halverad fördelningsloop.
- Layoutcache v7, ?v=107. Alla besökare får en ny vägg en gång.
- Finjustering i script.js: AREA (bildstorlek), AREA_SPREAD (storleksvariation), TILT (lutning), MIN_VISIBLE (max överlapp).
- Ny slumpad vägg: lägg till ?newmosaic=1 i adressen.
