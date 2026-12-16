# Kuchnia Home Projekt – instrukcje dla Claude (dawniej: Weganin i witarianin)

Właścicielka: Anita (nietechniczna, po polsku, prosto). Rób sama, nie każ jej uruchamiać poleceń.
- Każdy krok zapisuj na GitHubie: sprawdź, commit (adres noreply, ustawiony lokalnie), tag przy etapach, `git push`. Dopisuj do `CHANGELOG.md`.
- Nigdy nie commituj kluczy API ani haseł.
- Pracuj w tym folderze (Claude, nie Antigravity).
- Repozytorium jest PUBLICZNE (na prośbę Anity). Publiczny link (GitHub Pages z main, odświeża się ~1–2 min po pushu): https://anitka8.github.io/weganin-i-witarianin/
- Aplikacja: statyczny HTML/CSS/JS bez budowania. `js/data.js` (przepisy, wiedza, słowniki), `js/app.js` (widoki), `css/style.css`.
- Nowy plik .js: dopisz do `index.html` i `FILES` w `sw.js`, podbij `CACHE`.
- Po zmianie: `node --check js/*.js`, commit, tag, push.

## Wygląd
- Firmowy kolor Anity: turkus `#1c6f7a` (nagłówek) i tło w kratkę `#eef0ed`, jak na stronie home-projekt. Stosować we wszystkich jej apkach.

## Licznik
- `js/foods.js`: produkty (na 100 g) i gramy składników przepisów (`WIW.grams`). Nowy przepis wymaga wpisu. `WIW.nutri` i `WIW.macro` nie są już wyświetlane.

## Moduły wspólne z apką Aldony
- `js/{days,today,labels,plu,health,alerts,tracker,voice,shop,products,scan,barcode}.js`, `css/extra.css`. Poprawkę w jednej apce rozważ też w drugiej.
- Obie apki mają ten sam adres (anitka8.github.io): klucze localStorage i nazwy cache MUSZĄ być różne (`wiw-` / `bga-`).
- `js/gluten.js`: tryb bez glutenu (`S.gf`, niezależny od diety). Słowniki BAD/MAYBE/GOOD to kopia z `facts.js` Aldony. Nowy składnik z glutenem w przepisie musi łapać się w `SWAPS`.
- `gis.json` zapisuje bot (`.github/workflows/gis.yml`): przed pushem `git pull --rebase`.
