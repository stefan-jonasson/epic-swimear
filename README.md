# Tredje Benet 🩳

En humoristisk men proffsig demo-webbshop för premium badbyxor. Konceptet:
dödsseriös skandinavisk lyx-look där humorn ligger i copy, produktnamn och
deadpan-tekniska produktblad — inte i plumpa bilder.

## Köra

Ren statisk sajt utan byggsteg. Öppna `index.html` direkt, eller starta en
lokal server:

```bash
python3 -m http.server 8000
# öppna http://localhost:8000
```

## Innehåll

- `index.html` — struktur och allt innehåll
- `styles.css` — designsystem (färg, typografi, layout)
- `app.js` — produktrendering, varukorg (localStorage), animerad vattenyta

## Funktioner

- Responsiv produktgrid som renderas från en katalog i `app.js`
- Fungerande varukorg med kvantitet, summa och fri-frakt-gräns (sparas lokalt)
- Animerad vågyta i canvas (respekterar `prefers-reduced-motion`)
- Tillgänglighet: tangentbordsfokus, ARIA-roller, hoppa-till-innehåll-länk

## Anpassa sortimentet

Produkterna ligger i `PRODUCTS`-arrayen högst upp i `app.js`. Lägg till ett
objekt med `id`, `name`, `sub`, `price`, valfri `tag`, två `colors` och `specs`
så dyker det upp i butiken automatiskt.
