# Weganin i witarianin – instrukcje dla Claude

Właścicielka: Anita (nietechniczna, po polsku, prosto). Rób sama, nie każ jej uruchamiać poleceń.
- Każdy krok zapisuj na GitHubie: sprawdź, commit (adres noreply, ustawiony lokalnie), tag przy etapach, `git push`. Dopisuj do `CHANGELOG.md`.
- Nigdy nie commituj kluczy API ani haseł.
- Pracuj w tym folderze (Claude, nie Antigravity).
- Repozytorium jest prywatne, dopóki Anita nie poprosi o publiczne.
- Aplikacja: statyczny HTML/CSS/JS bez budowania. `js/data.js` (przepisy, wiedza, słowniki), `js/app.js` (widoki), `css/style.css`.
- Nowy plik .js: dopisz do `index.html` i `FILES` w `sw.js`, podbij `CACHE`.
- Po zmianie: `node --check js/*.js`, commit, tag, push.
