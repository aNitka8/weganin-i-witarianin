/* Wiedza o jedzeniu: ranking „w czym najwięcej”, dzienne zapotrzebowanie, duety, gotowanie. Ten sam plik w obu apkach. */
(function () {
  'use strict';
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(c.nodeType ? c : document.createTextNode(c));
  }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in (attrs || {})) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function put() { var app = document.getElementById('app'); app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) add(app, arguments[i]); window.scrollTo(0, 0); }
  function num(x) { return String(x >= 100 ? Math.round(x) : Math.round(x * 10) / 10).replace('.', ',') ; }

  /* Normy dla dorosłych ok. 19–50 lat: „Normy żywienia dla populacji Polski”, NIZP PZH 2024.
     [nazwa, jednostka, kobieta, mężczyzna, numer w WIW.nutrients albo null] */
  var NEEDS = [
    ['Białko', 'g', '0,9 g na kg wagi', '0,9 g na kg wagi', 1], ['Błonnik', 'g', 25, 25, 5],
    ['Żelazo', 'mg', 18, 10, 10], ['Wapń', 'mg', 1000, 1000, 11], ['Magnez', 'mg', 320, 420, 12], ['Potas', 'mg', 3500, 3500, 23],
    ['Cynk', 'mg', 8, 11, null], ['Jod', 'µg', 150, 150, null], ['Selen', 'µg', 55, 55, null],
    ['Witamina A', 'µg', 700, 900, 13], ['Witamina C', 'mg', 75, 90, 6], ['Witamina D', 'µg', 15, 15, 7], ['Witamina E', 'mg', 8, 10, 14], ['Witamina K', 'µg', 55, 65, 15],
    ['Witamina B1', 'mg', 1.1, 1.3, 16], ['Witamina B2', 'mg', 1.1, 1.3, 17], ['Witamina B3', 'mg', 14, 16, 18], ['Witamina B5', 'mg', 5, 5, 19], ['Witamina B6', 'mg', 1.3, 1.3, 20], ['Biotyna (B7)', 'µg', 40, 40, 21],
    ['Kwas foliowy (B9)', 'µg', 400, 400, 9], ['Witamina B12', 'µg', 2.4, 2.4, 8], ['Omega-3', 'g', 1.6, 1.6, 25]
  ];
  var DAY = [
    ['🥦 Warzywa i owoce', 'Co najmniej 400 g, więcej warzyw niż owoców. Najlepiej pół talerza w każdym posiłku.'],
    ['🌾 Kasze, ryż, pieczywo', 'Około ćwierć talerza w głównych posiłkach, najlepiej pełnoziarniste.'],
    ['🫘 Strączki i inne białko', 'Porcja w każdym głównym posiłku. Strączki warto jeść kilka razy w tygodniu.'],
    ['🥜 Orzechy i pestki', 'Mała garść, około 30 g.'],
    ['🥛 Mleko lub zamienniki', 'Około 2 szklanek. Napoje roślinne wybieraj wzbogacane w wapń.'],
    ['🫒 Tłuszcze', 'Głównie oleje roślinne, np. rzepakowy i oliwa.'],
    ['💧 Woda', 'Co najmniej 1,5 litra, więcej w upał i przy wysiłku.'],
    ['🧂 Sól', 'Mniej niż 5 g, czyli płaska łyżeczka, razem z solą z gotowych produktów.'],
    ['🍬 Cukier dodany', 'Im mniej, tym lepiej: najwyżej około 50 g dziennie.']
  ];
  var DUOS = [
    ['👍 Pomagają sobie', [['Żelazo + witamina C', 'Do soczewicy, fasoli czy kaszy dodaj paprykę, natkę albo sok z cytryny.'], ['Witaminy A, D, E, K + tłuszcz', 'Marchew czy sałatę polej olejem, dodaj pestki lub awokado.'], ['Wapń + witamina D', 'Witamina D pomaga wchłaniać wapń.'], ['Kurkuma + czarny pieprz', 'Pieprz zwiększa przyswajanie kurkuminy.'], ['Cebula i czosnek + strączki, kasze', 'Mogą ułatwiać wchłanianie żelaza i cynku.']]],
    ['👎 Przeszkadzają sobie', [['Kawa i herbata + żelazo', 'Pij je godzinę przed posiłkiem lub po nim.'], ['Wapń + żelazo', 'Suplementów nie bierz razem.'], ['Fityniany (ziarna, strączki) + żelazo, cynk', 'Pomaga moczenie, kiełkowanie i zakwas.'], ['Szczawiany (szpinak, rabarbar) + wapń', 'Wapń ze szpinaku słabo się wchłania. Lepszy jest z jarmużu.'], ['Grejpfrut + niektóre leki', 'Może groźnie zmieniać działanie leków. Sprawdź ulotkę.'], ['Zielone warzywa + warfaryna', 'Witamina K osłabia lek. Jedz stałe ilości i mów o tym lekarzowi.']]]
  ];
  var COOK = [
    ['Gotuj na parze', 'Zostaje więcej witaminy C i B niż po gotowaniu w wodzie.'],
    ['Mało wody, krótko', 'Warzywa wrzucaj na wrzątek i nie rozgotowuj.'],
    ['Wykorzystaj wywar', 'Przechodzą do niego witaminy i potas. Dodaj do zupy lub sosu (przy chorych nerkach lepiej odlać).'],
    ['Krój tuż przed jedzeniem', 'Pokrojone warzywa i owoce tracą witaminę C na powietrzu.'],
    ['Mrożonki są w porządku', 'Często mają tyle witamin, co świeże warzywa.'],
    ['Lepsze po podgrzaniu', 'Z pomidorów łatwiej przyswoić likopen, a z marchwi beta-karoten. Dodaj trochę tłuszczu.'],
    ['Czosnek i brokuł', 'Po pokrojeniu odczekaj kilka minut przed gotowaniem: powstaje więcej cennych związków.'],
    ['Strączki gotuj do miękkości', 'Surowe lub niedogotowane fasole są trujące.']
  ];

  /* ===== W czym jest najwięcej ===== */
  var RANK = [10, 12, 11, 1, 5, 6, 9, 23, 13, 14, 15, 16, 17, 18, 20, 21, 7, 8, 25];
  var SKIP = /Drożdże suche|Bulion|Babka płesznik|Kawa|Żelatyna/;
  function allowed(name) {
    var diet = WIW.diet ? WIW.diet() : null;
    if (!diet) return true;
    if (WIW.gf && WIW.gf() && /pszen|jęczm|ramen|Chleb \/|owsian|Herbatniki|Sos sojowy|Budyń/.test(name)) return false;
    var animal = /^(Jajko|Masło$|Mleko 2%|Jogurt|Twaróg|Śmietanka|Ser (żółty|feta)|Mozzarella|Parmezan|Mascarpone|Camembert|Miód)/;
    if (diet === 'veg') return true;
    if (animal.test(name)) return false;
    if (diet === 'fruit') return /^(Jabłko|Banan|Truskawki|Maliny|Borówki|Pomarańcza|Sok z cytryny|Awokado|Orzechy|Migdały|Słonecznik|Pestki|Sezam|Nasiona|Siemię|Daktyle|Rodzynki|Suszone (morele|śliwki)|Wiórki|Woda kokosowa|Mango|Kiwi|Winogrona|Gruszka|Brzoskwinia|Melon|Arbuz|Ananas|Figi|Pomidor$|Ogórek$|Papryka|Cukinia|Dynia|Oliwki)/.test(name);
    if (diet === 'raw') return !/Makaron|Mąka|Chleb|Tortilla|z puszki|\(z puszki\)|Herbatniki|Budyń|Margaryna|Ser wegański|Cukier|Ryż|Wafle|Płatki|Kasza|Tofu|Sos|miso|Koncentrat|Czekolada|Dżem|Syrop|Ziemniaki|Soczewica|Aquafaba|Mleko|Kukurydza|Sok owocowy|Mleczko|Tahini/.test(name);
    return true;
  }
  var sex = 'k', picked = 10;
  function sexChips(redraw) {
    return h('div', { class: 'chips' }, [['k', '👩 Kobieta'], ['m', '👨 Mężczyzna']].map(function (s) {
      return h('button', { class: 'chip' + (sex === s[0] ? ' on' : ''), onclick: function () { sex = s[0]; redraw(); } }, s[1]);
    }));
  }
  function needFor(i) { return NEEDS.filter(function (n) { return n[4] === i; })[0]; }
  function top(arg) {
    if (arg != null && RANK.indexOf(+arg) >= 0) picked = +arg;
    var x = WIW.nutrients[picked], need = needFor(picked), daily = need ? need[sex === 'k' ? 2 : 3] : 0;
    var list = Object.keys(WIW.foods).map(function (k) { return WIW.foods[k]; })
      .filter(function (f) { return f.v[picked] > 0 && !SKIP.test(f.name) && allowed(f.name); })
      .sort(function (a, b) { return b.v[picked] - a.v[picked]; }).slice(0, 12);
    var sel = h('select', { class: 'inp', 'aria-label': 'Czego szukasz' }, RANK.map(function (i) { var n = needFor(i); return h('option', { value: i, selected: i === picked ? 'selected' : null }, n ? n[0] : WIW.nutrients[i][0]); }));
    sel.addEventListener('change', function () { picked = +sel.value; top(); });
    var max = list.length ? list[0].v[picked] : 1;
    put(h('h1', {}, 'W czym jest najwięcej?'), sel, sexChips(function () { top(); }),
      typeof daily === 'number' ? h('p', {}, h('b', {}, 'Dziennie potrzeba: ' + num(daily) + ' ' + x[1])) : h('p', {}, h('b', {}, 'Dziennie potrzeba: ' + daily)),
      picked === 8 ? h('p', { class: 'muted small' }, 'Na diecie roślinnej B12 trzeba brać jako suplement lub z produktów wzbogacanych.') : null,
      picked === 7 ? h('p', { class: 'muted small' }, 'Z samego jedzenia trudno pokryć witaminę D. Liczy się słońce i suplement.') : null,
      list.length ? h('ol', { class: 'ranks' }, list.map(function (f) {
        var v = f.v[picked], pct = typeof daily === 'number' ? Math.round(v / daily * 100) : null, grams = pct ? Math.round(daily / v * 10) * 10 : 0;
        return h('li', {}, h('b', {}, f.name), h('span', {}, num(v) + ' ' + x[1] + (pct !== null ? ' · ' + pct + '% dnia' : '')),
          h('i', { style: 'width:' + Math.max(3, Math.round(v / max * 100)) + '%' }),
          grams && grams <= 500 ? h('small', {}, 'żeby pokryć cały dzień: ok. ' + grams + ' g') : null);
      })) : h('p', { class: 'muted' }, 'W produktach z mojej listy pasujących do tej diety tego prawie nie ma.'),
      h('p', { class: 'muted small' }, 'Ilości na 100 g produktu, orientacyjne. Suche produkty (kasze, pestki, kakao) wypadają mocniej niż świeże, a ich porcje są mniejsze.'));
  }

  /* ===== Dzienne zapotrzebowanie ===== */
  function daily() {
    put(h('h1', {}, 'Dzienne zapotrzebowanie'), h('p', { class: 'muted' }, 'Dla zdrowych dorosłych w wieku ok. 19–50 lat. W ciąży, przy karmieniu, u dzieci, seniorów i w chorobie wartości są inne.'),
      sexChips(daily),
      h('section', { class: 'kcard' }, h('h2', {}, '💊 Witaminy i minerały'), h('table', { class: 'needs' }, h('tbody', {}, NEEDS.map(function (n) {
        var v = n[sex === 'k' ? 2 : 3];
        return h('tr', {}, h('td', {}, n[4] !== null && RANK.indexOf(n[4]) >= 0 ? h('a', { href: '#/top/' + n[4] }, n[0]) : n[0]), h('td', {}, typeof v === 'number' ? num(v) + ' ' + n[1] : v));
      }))), h('p', { class: 'muted small' }, 'Dotknij podkreślonej nazwy, żeby zobaczyć, w czym tego najwięcej. Źródło: Normy żywienia dla populacji Polski, NIZP PZH 2024; omega-3 to wartość orientacyjna.')),
      h('section', { class: 'kcard' }, h('h2', {}, '🍽️ Ile czego w ciągu dnia'), DAY.map(function (d) { return h('p', {}, h('b', {}, d[0] + ': '), d[1]); })));
  }
  function row(x) { return h('details', { class: 'canrow' }, h('summary', {}, x[0]), h('p', {}, x[1])); }
  function duos() { put(h('h1', {}, 'Duety w jedzeniu'), DUOS.map(function (g) { return h('section', { class: 'kcard' }, h('h2', {}, g[0]), g[1].map(row)); })); }
  function cooking() { put(h('h1', {}, 'Jak nie tracić witamin'), h('section', { class: 'kcard' }, COOK.map(row))); }
  function tiles() {
    return h('div', { class: 'quick four' }, [['🏆', 'Gdzie najwięcej?', 'top'], ['📏', 'Ile dziennie?', 'daily'], ['🤝', 'Duety', 'duos'], ['🍳', 'Gotowanie', 'cooking'], ['🩸', 'Cukrzyca', 'diab'], ['📈', 'Indeks glikemiczny', 'gi'], ['🧊', 'Przechowywanie', 'store']].map(function (t) {
      return h('a', { class: 'qtile', href: '#/' + t[2] }, h('span', { class: 'qi' }, t[0]), h('b', {}, t[1]));
    }));
  }
  /* ===== Co daje jedna porcja dania ===== */
  function dish(pp, recipe) {
    var box = h('section', { class: 'kcard dish' }), open = false;
    function draw() {
      var col = sex === 'k' ? 2 : 3, kcal = sex === 'k' ? 2000 : 2500;
      var rows = NEEDS.filter(function (n) { return n[4] !== null; }).map(function (n) {
        var v = pp[n[4]], daily = typeof n[col] === 'number' ? n[col] : (sex === 'k' ? 54 : 68);
        return { name: n[0], unit: n[1], v: v, daily: daily, pct: Math.round(v / daily * 100) };
      }).sort(function (a, b) { return b.pct - a.pct; });
      function line(r) {
        return h('li', {}, h('b', {}, r.name), h('span', {}, num(r.v) + ' z ' + num(r.daily) + ' ' + r.unit), h('em', {}, r.pct + '%'),
          h('i', {}, h('u', { style: 'width:' + Math.min(100, r.pct) + '%' })));
      }
      var more = h('details', { open: open ? 'open' : null }, h('summary', {}, 'Pokaż wszystkie witaminy i minerały'), h('ul', {}, rows.slice(6).map(line)),
        h('p', { class: 'small' }, 'Sód (z soli): ' + num(pp[22]) + ' mg, najlepiej poniżej 2000 mg dziennie. Cukry: ' + num(pp[4]) + ' g.'));
      more.addEventListener('toggle', function () { open = more.open; });
      box.innerHTML = '';
      add(box, [h('h2', {}, '📊 Ile daje jedna porcja'), h('p', { class: 'muted small' }, 'Procent dziennego zapotrzebowania. Energia: ' + Math.round(pp[0]) + ' kcal z ok. ' + kcal + ' (' + Math.round(pp[0] / kcal * 100) + '%).'),
        WIW.care.dishNote(pp, recipe), sexChips(draw), h('ul', {}, rows.slice(0, 6).map(line)), more,
        h('p', { class: 'muted small' }, 'Szacunek na podstawie składników, bez strat przy gotowaniu. Normy: NIZP PZH 2024, dorośli; białko liczone dla wagi ' + (sex === 'k' ? 60 : 75) + ' kg.')]);
    }
    draw();
    return box;
  }
  /* numer składnika w rankingu dla nazwy z listy niedoborów */
  function rankOf(name) { var n = NEEDS.filter(function (x) { return x[0] === name; })[0]; return n && n[4] !== null && RANK.indexOf(n[4]) >= 0 ? n[4] : null; }
  WIW.nutri = { top: top, daily: daily, duos: duos, cooking: cooking, tiles: tiles, rankOf: rankOf, dish: dish };
})();
