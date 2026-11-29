# Min Test Portfolio

Portfoliosajt för William Bai, byggd i ren HTML och CSS (plus lite JavaScript för mobilmenyn och case-hovern) utifrån Figma-filen **Test Portfolio**.

Hela planen, besluten och avvikelserna från Figma finns i [PLAN.md](PLAN.md).

## Struktur

```
index.html        – hela sidan
css/tokens.css    – färger, typografi, grid och skalning från Figma
css/base.css      – reset, typografi och länkar
css/layout.css    – grid och sektioner
css/components.css – navigation, hero, Who am I, Competence, Case, Contact
js/main.js        – mobilmeny och case-hover
assets/           – bilder och video
source/           – originalfiler som inte används på sajten
```

## Förhandsvisa lokalt

Öppna `index.html` via en lokal webbserver (inte direkt som fil, då laddas inte allt). Till exempel med Ruby, som finns på macOS:

```bash
ruby -run -e httpd . -p 8080
```

Gå sedan till http://localhost:8080.

## Publicering

Sajten publiceras med GitHub Pages från grenen `main`, mappen `/` (root).
