/* Cukrzyca, indeks glikemiczny, przechowywanie. Ten sam plik w obu apkach. */
(function () {
  'use strict';
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(c.nodeType ? c : document.createTextNode(c));
  }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in (attrs || {})) if (attrs[k] != null && attrs[k] !== false) el.setAttribute(k === 'class' ? 'class' : k, attrs[k]);
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function put() { var app = document.getElementById('app'); app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) add(app, arguments[i]); window.scrollTo(0, 0); }
  function noGluten() { return !WIW.diet || !!(WIW.gf && WIW.gf()); }
  function plantOnly() { var d = WIW.diet && WIW.diet(); return !!d && d !== 'veg'; }
  function list(title, items) { return h('section', { class: 'kcard' }, h('h2', {}, title), h('ul', {}, items.filter(Boolean).map(function (t) { return h('li', {}, t); }))); }

  function diab() {
    put(h('h1', {}, '🩸 Dla cukrzyków'),
      h('p', { class: 'muted' }, 'Informacje ogólne. O diecie, lekach i dawkach decyduje Twój lekarz. Nie ustawiaj dawki insuliny tylko na podstawie tej apki.'),
      h('section', { class: 'kcard alarm' }, h('h2', {}, '🚨 Cukier za niski (poniżej 70 mg/dl)'),
        h('p', {}, 'Drżenie, poty, głód, kołatanie serca, splątanie, dziwne zachowanie.'),
        h('ol', {},
          h('li', {}, 'Od razu zjedz lub wypij 15 g szybkiego cukru: tabletki glukozy, 150 ml soku albo zwykłej coli, 3 łyżeczki cukru w wodzie.'),
          h('li', {}, 'Po 15 minutach zmierz cukier. Jeśli nadal niski, powtórz.'),
          h('li', {}, 'Gdy wróci do normy, zjedz przekąskę lub posiłek.')),
        h('p', {}, h('b', {}, 'Osoba nieprzytomna: dzwoń 112, ułóż na boku, nic nie wkładaj do ust. Podaj glukagon, jeśli go ma i umiesz.')),
        h('p', { class: 'small' }, 'Czekolada działa za wolno, nie nadaje się do ratowania.')),
      list('🔺 Cukier bardzo wysoki', ['Silne pragnienie, częste sikanie, senność, zamglony wzrok', 'Zapach owoców lub acetonu z ust, wymioty, ból brzucha, szybki głęboki oddech: dzwoń 112']),
      list('🍽️ Na talerzu', ['Pół talerza warzyw, ćwierć białka, ćwierć kaszy, ryżu lub pieczywa', 'Regularne posiłki o podobnych porach', 'Woda zamiast słodkich napojów i soków', 'Owoce w całości, nie jako sok', 'Dużo błonnika: warzywa, strączki, pełne ziarna']),
      list('🧮 Wymiennik węglowodanowy (WW)', ['1 WW to 10 g węglowodanów przyswajalnych, czyli węglowodany bez błonnika', 'Przy każdym przepisie jest przybliżona liczba WW w porcji']),
      list('🔎 Na etykiecie', ['Patrz na „węglowodany, w tym cukry” i wielkość porcji', 'Cukier kryje się jako: syrop glukozowo-fruktozowy, glukoza, dekstroza, maltodekstryna, koncentrat soku', '„Bez dodatku cukru” nie znaczy „bez cukru”', 'Maltitol i inne poliole też mogą podnosić cukier']),
      list('✅ O czym pamiętać', ['Alkohol może wywołać spadek cukru nawet wiele godzin później', 'Ruch obniża cukier: miej przy sobie glukozę', 'HbA1c i kontrole u lekarza według jego zaleceń, oczy co najmniej raz w roku, stopy oglądaj codziennie', 'Metformina z czasem może obniżać witaminę B12' + (plantOnly() ? ', a na diecie roślinnej tym bardziej ją kontroluj' : ''),
        noGluten() ? 'Gotowe produkty bez glutenu często szybko podnoszą cukier: wybieraj te z błonnikiem, np. gryczane' : null, noGluten() ? 'Celiakia częściej towarzyszy cukrzycy typu 1' : null]),
      h('a', { class: 'btn block lnk', href: '#/gi' }, '📈 Indeks glikemiczny produktów'));
  }

  /* [nazwa, IG orientacyjnie, znacznik: g = ma gluten, a = odzwierzęce] */
  var GI = [
    ['Soczewica', 30], ['Ciecierzyca', 30], ['Fasola', 25], ['Soja, tofu', 15], ['Orzechy', 15], ['Zielone warzywa, pomidor, ogórek, papryka', 15], ['Marchew surowa', 30], ['Napój sojowy', 34], ['Mleko', 39, 'a'], ['Jogurt naturalny', 40, 'a'],
    ['Jabłko', 36], ['Gruszka', 38], ['Pomarańcza', 43], ['Truskawki', 40], ['Czekolada gorzka', 25], ['Makaron pszenny al dente', 50, 'g'], ['Kasza gryczana', 50], ['Komosa ryżowa', 53], ['Banan dojrzały', 51], ['Mango', 51], ['Płatki owsiane (zwykłe)', 55],
    ['Ananas', 59], ['Miód', 61], ['Ryż brązowy', 68], ['Popcorn', 65], ['Cukier stołowy', 65], ['Kuskus', 65, 'g'], ['Dynia gotowana', 65],
    ['Kasza jaglana', 70], ['Chleb bezglutenowy (zwykły)', 75], ['Chleb biały', 75, 'g'], ['Ryż biały', 73], ['Arbuz', 76], ['Ziemniaki gotowane', 78], ['Płatki kukurydziane', 81], ['Ziemniaki puree', 87], ['Wafle ryżowe', 87], ['Napój ryżowy', 86]
  ];
  function gi() {
    var shown = GI.filter(function (x) { return !(x[2] === 'g' && noGluten()) && !(x[2] === 'a' && plantOnly()); });
    function group(title, cls, min, max) {
      return h('section', { class: 'kcard gi ' + cls }, h('h2', {}, title), h('ul', {}, shown.filter(function (x) { return x[1] >= min && x[1] <= max; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return h('li', {}, h('span', {}, x[0]), h('b', {}, '≈ ' + x[1])); })));
    }
    put(h('h1', {}, '📈 Indeks glikemiczny'), h('p', { class: 'muted' }, 'Mówi, jak szybko produkt podnosi cukier we krwi. Ważne też, ile go zjesz. Liczby są przybliżone: zależą od odmiany, dojrzałości i gotowania.'),
      group('🟢 Niski (do 55): jedz chętnie', 'low', 0, 55), group('🟡 Średni (56–69): z umiarem', 'mid', 56, 69), group('🔴 Wysoki (70 i więcej): rzadziej', 'high', 70, 999),
      list('🔄 Jak obniżyć', ['Makaron i kaszę gotuj krócej, nie rozgotowuj', 'Ugotowane i schłodzone ziemniaki lub ryż działają nieco łagodniej', 'Dodaj warzywa, białko i trochę tłuszczu', 'Zamiast białego ryżu: gryczana, komosa, strączki', 'Zamiast soku: cały owoc']),
      h('a', { class: 'btn ghost lnk', href: '#/diab' }, '🩸 Dla cukrzyków'));
  }

  function store() {
    put(h('h1', {}, '🧊 Jak przechowywać jedzenie'), h('p', { class: 'muted' }, 'Orientacyjnie. Ważniejsza jest data i opis na opakowaniu. Gdy coś pachnie lub wygląda podejrzanie, wyrzuć.'),
      list('🌡️ Temperatura', ['Lodówka: do 5°C', 'Zamrażarka: -18°C', 'Ugotowane jedzenie schowaj najpóźniej po 2 godzinach, ryż po godzinie']),
      list('⏳ W lodówce', ['Ugotowany ryż: 1 dzień', 'Gotowe dania, zupy, ugotowane strączki: 2–3 dni', 'Otwarte napoje roślinne i mleko: 3–5 dni, sprawdź opakowanie', 'Otwarte tofu w świeżej wodzie: 2–3 dni', !plantOnly() ? 'Surowe mięso i ryby: 1–2 dni, na najniższej półce' : null, !plantOnly() ? 'Jajka: do daty na opakowaniu' : null, 'Odgrzewaj raz, do mocnego gorąca']),
      list('❄️ W zamrażarce', ['Zupy, sosy, strączki, gotowe dania: najlepiej do 3 miesięcy', 'Pieczywo w kromkach: do 3 miesięcy', 'Zioła zamroź w oleju lub wodzie', 'Rozmrażaj w lodówce, nie zamrażaj drugi raz surowego']),
      list('🧺 Poza lodówką', ['Ziemniaki i cebula w ciemnym miejscu, ale osobno', 'Banany, pomidory, awokado do dojrzenia na blacie', 'Jabłka przyspieszają dojrzewanie innych owoców', 'Orzechy i mielone siemię szybko jełczeją: trzymaj w chłodzie']),
      list('♻️ Mniej wyrzucaj', ['Starsze produkty stawiaj z przodu', '„Najlepiej spożyć przed” mówi o jakości, „Należy spożyć do” o bezpieczeństwie: po tej dacie nie jedz', 'Zwiędłe warzywa dodaj do zupy']),
      noGluten() ? list('🌾 Bez glutenu w domu', ['Produkty bezglutenowe w zamkniętych pojemnikach i na półce nad zwykłymi', 'Osobne masło, dżem i deska do krojenia']) : null);
  }

  /* jedna porcja: węglowodany przyswajalne i WW */
  function dishNote(pp, recipe) {
    var side = !!recipe && recipe.ing.some(function (i) { return /(ryż|chleb|pieczyw|makaron|kasz|bułk|ziemniak)[^;]*do podania/i.test(i); });
    var net = Math.max(0, pp[2] - pp[5]), ww = Math.round(net) / 10;
    return h('p', { class: 'wwline' }, '🩸 Dla cukrzyków: ok. ' + Math.round(net) + ' g węglowodanów przyswajalnych = ' + String(ww).replace('.', ',') + ' WW (w tym cukry ' + Math.round(pp[4]) + ' g). ', side ? h('b', {}, '⚠️ Dodatek „do podania” (np. ryż, pieczywo) może nie być wliczony: dolicz go. ') : null, h('a', { href: '#/diab' }, 'Więcej →'));
  }
  WIW.care = { diab: diab, gi: gi, store: store, dishNote: dishNote };
})();
