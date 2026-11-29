# Plan – Min Test Portfolio

Portfoliosajt i ren HTML + CSS (plus en liten JS-fil för mobilmeny och case-hover), byggd utifrån Figma-filen **Test Portfolio**, sidan *Startsida*.

## Underlag från Figma

| Vad | Värde |
| --- | --- |
| Desktop-frame | 1440 px bred |
| Mobil-frame | 375 px bred |
| Typsnitt | Times New Roman, Regular 400 |
| Textstorlekar (desktop / mobil) | Body 20/16, Subheading 32/24, Heading 2 64/40, Link S 20/16, Link L 64/40 px (line-height 100 %) |
| Färger | Text `#000000`, hover `#484848`, bakgrund `#FFFFFF`, länk `#0000EE` |
| Grid (desktop / mobil) | 12/6 kolumner, marginal 16/8 px, gap 16/8 px |
| Komponenter | Navigation (desktop / mobil stängd / mobil öppen), Hero, Text Section, Kompetenser, CASE (4 varianter), CONTACT, Link (S/L, default/hover), Gallery Slider |

## Beslut

- **Case-hover:** projektbilder visas runt tabellen när man hovrar över en rad (bara desktop). Mobil visar bara tabellen.
- **SKOGEN.mp4:** spelas ljudlöst och loopande i SKOGEN-hovern.
- **PRJ3 SPÅR:** ingen hover än, men koden förbereds så att den är lätt att lägga till.
- **Gallery Slider:** byggs inte nu.
- **Responsivt:** en layoutbrytpunkt (~768 px). Storlekar skalar mjukt med `clamp()` mellan 375 och 1440 px. Över 1440 px centreras innehållet med maxbredd. Mobilens fritt placerade grafik och luft (`--u`) slutar växa vid 500 px skärmbredd, så att heron inte blir över 1100 px hög strax under brytpunkten (beslut i steg 10).
- **Hero-animation:** träd + ”WILLIAM BAI” är en bildruta-för-bildruta-animation med tre PNG-rutor (PFL11 → PFL12 → PFL13), ~0,2 s per ruta, loop på 0,614 s. Mobil får samma loop som desktop (uppehållet i Figmas mobiltidslinje var ett misstag). Byggs med ren CSS (`@keyframes` med `step-end`). Vid `prefers-reduced-motion` visas bara första rutan. Rutorna används i 1x (1920×1080). Större original kan bytas in senare.
- **Grafik:** rubrikerna (WHO AM I, COMPETENCE, CASE, CONTACT), figurerna och hero-rutorna är rasterbilder i Figma, inte vektorer. De används som PNG med genomskinlighet (redan små, 12–164 kB). WebP gick inte att skapa (`sips` saknar stöd och inga andra verktyg finns), så case-fotona är JPEG, nedskalade från 4000×3000 till 1024×768.
- **Rubrikerna är sticky** i Figma (`position: sticky; top: 0`) och stannar kvar överst medan man skrollar genom sektionen. Avvikelse (beslut i steg 10): bara sticky på desktop. På mobil lade sig de genomskinliga rubrikerna över texten.
- **Video:** skogen.mp4 är 1920×1080, 5 s, H.264, utan ljud (2,8 MB). Den visas 356×200 px och laddas först vid hover. Den kan göras om till mindre storlek senare om ffmpeg installeras.
- **Mobilmeny:** liten JS-toggle med `aria-expanded`. Avvikelse från Figma: den öppna menyn har transparent bakgrund (inte vit), så hero-teckningen syns bakom länkarna. Stängd meny är fortfarande vit.
- **Contact på mobil:** avvikelse från Figma (svart text). Kontaktlänkarna är blå och understrukna som på desktop, och mejlen visas som hela adressen baiwilliam@outlook.com. Desktop visar "baiwilliam" som i Figma.
- **Contact, tomrum i botten:** avvikelse från Figma. Tomrummet under kontaktuppgifterna är kortat från 412 → 60 px på mobil. Desktop följer Figma (480 px).
- **Repo:** lokalt git-repo och GitHub. Commit efter varje steg.

## Filstruktur

```
index.html
css/
  tokens.css      – variabler från Figma (färg, typografi, grid, spacing)
  base.css        – reset, typografi, länkar, hjälpklasser
  layout.css      – grid och sektioner
  components.css  – nav, hero, competence, case, contact
js/
  main.js         – mobilmeny + case-hover
assets/
  img/hero/       – pfl11–13 (animationsrutor), audience (figurerna)
  img/headings/   – handritade rubriker
  img/case/       – case-bilder (JPEG)
  video/          – skogen.mp4
source/           – originalfiler som inte används på sajten (t.ex. PFL1–3, bara trädet)
```

## Steg

Varje steg avslutas med en kontroll i webbläsaren mot Figma (375 och 1440 px) och en commit.

- [x] **0. Projektgrund:** git-repo, `.gitignore`, mappstruktur, flytta befintliga bilder och videon till `assets/`. *(Commit: planen.)*
- [x] **1. Design tokens och bas-CSS:** variabler från Figma, reset, typografi, `clamp()`-skala, 12-kolumners grid, länkstilar (S/L, default/hover).
- [x] **2. Export av grafik:** rubriker, figurer och hero-rutor som PNG, case-bilderna som JPEG (nedskalade) – allt hämtat från Figma.
- [x] **3. Navigation:** desktop (Case / About / Contact), mobil med Meny-knapp och öppet läge, ankarlänkar till sektionerna.
- [x] **4. Hero:** animationen med träd och namn (tre bildrutor i loop), figurerna och citatet ”Oh, he is a digital designer”.
- [x] **5. Who am I:** rubrik och högerställd brödtext.
- [x] **6. Competence:** rubrik och fyra listor (Tools, Clients, Education, Hobbies) med desktopens förskjutna layout och mobilens 2×2.
- [x] **7. Case-tabell:** semantisk tabell/lista, desktop med fyra kolumner, mobil med namn och beställare staplade.
- [x] **8. Case-hover:** bilder och video som visas vid hover/fokus per projekt, placerade som i Figma-varianterna, med respekt för `prefers-reduced-motion`.
- [x] **9. Contact:** rubrik och länkar för mail, Instagram och telefon (`mailto:`, `tel:`).
- [x] **10. Finjustering:** kontroll på 320–2560 px (ingen sidledsscroll, alla filer laddar), tillgänglighet (rubrikordning, alt-texter, etiketter, språk), lazy loading av rubrikbilder, tak för mobilskalningen och sticky bara på desktop.
- [ ] **11. GitHub:** skapa repo, pusha, och eventuellt publicera med GitHub Pages.

## Öppna frågor för senare

- Innehåll: riktig ”Who am I”-text (nu lorem ipsum) och riktiga kompetenslistor.
- Ska case-raderna länka till egna sidor längre fram?
- Hover-bilder för PRJ3 SPÅR.
- Favicon (nu en tom ikon för att slippa 404).
- Vektoriserade rubriker (skarpare än PNG) och större original av hero-rutorna för Retina-skärmar.
- Mindre version av skogen.mp4 (kräver ffmpeg).
