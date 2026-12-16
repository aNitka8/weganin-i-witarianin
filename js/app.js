/* Kuchnia Home Projekt – logika aplikacji */
(function () {
  'use strict';
  var KEY = 'wiw-v1';
  var S = { diet: 'vegan', shop: [], fav: [], mine: [], plan: {}, log: {}, goals: {}, water: {}, profile: {}, days: {}, gf: false, mode: 'light', q: '', cat: 'Wszystkie' };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in saved) S[k] = saved[k]; } catch (e) {}
  if (!WIW.diets[S.diet]) S.diet = 'vegan';
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ diet: S.diet, shop: S.shop, fav: S.fav, mine: S.mine, plan: S.plan, log: S.log, goals: S.goals, water: S.water, profile: S.profile, days: S.days, gf: S.gf, mode: S.mode })); } catch (e) {} }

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
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.appendChild(c.nodeType ? c : document.createTextNode(c));
  }
  var app = document.getElementById('app');
  function put() { app.innerHTML = ''; for (var i = 0; i < arguments.length; i++) add(app, arguments[i]); window.scrollTo(0, 0); }
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function toast(t) { var e = h('div', { class: 'toast' }, t); document.body.appendChild(e); setTimeout(function () { e.remove(); }, 2200); }
  function D() { return WIW.diets[S.diet]; }
  function allRecipes() { return WIW.recipes.concat(S.mine); }
  function findR(id) { return allRecipes().filter(function (x) { return x.id === id; })[0]; }
  function recipes() { return allRecipes().filter(function (r) { return r.diet === S.diet; }); }

  function setDiet(d) {
    S.diet = d; S.cat = 'Wszystkie'; S.q = ''; save(); applyDiet(); if (location.hash.replace(/^#\/?/, '') === '') go('#/home'); else route();
  }
  function applyDiet() {
    document.documentElement.setAttribute('data-diet', S.diet);
    document.documentElement.setAttribute('data-mode', S.mode === 'dark' ? 'dark' : 'light');
    var mb = document.getElementById('modeBtn'); if (mb) mb.textContent = S.mode === 'dark' ? '☀️' : '🌙';
    Array.prototype.forEach.call(document.querySelectorAll('#sw button'), function (b) { b.classList.toggle('on', b.getAttribute('data-diet') === S.diet); });
  }

  function gfSwitch() {
    return h('div', { class: 'gfbox' },
      h('button', { class: 'gfbtn' + (S.gf ? ' on' : ''), role: 'switch', 'aria-checked': S.gf ? 'true' : 'false', onclick: function () { S.gf = !S.gf; S.cat = 'Wszystkie'; save(); toast(S.gf ? 'Sprawdzam też gluten' : 'Nie sprawdzam glutenu'); var y = window.scrollY; route(); window.scrollTo(0, y); } },
        h('span', {}, '🌾 Jem bez glutenu'), h('b', {}, S.gf ? 'TAK' : 'NIE')),
      h('a', { class: 'gflink', href: '#/gluten' }, 'Co to zmienia? Poradnik →'));
  }

  /* ===== Wybór: Weganin / Witarianin ===== */
  function pickPhoto(diet) {
    var id = { vegan: 'tile-vegan', raw: 'r2', veg: 'tile-veg', fruit: 'tile-fruit' }[diet];
    return (id && WIW.imgs && WIW.imgs[id]) ? 'img/' + id + '.jpg' : null;
  }
  function choice(diet) {
    var d = WIW.diets[diet], ph = pickPhoto(diet), n = allRecipes().filter(function (r) { return r.diet === diet; }).length;
    return h('button', { class: 'choice ' + diet, onclick: function () { S.diet = diet; S.cat = 'Wszystkie'; S.q = ''; save(); applyDiet(); go('#/home'); } },
      ph ? h('span', { class: 'cphoto', style: 'background-image:url(' + ph + ')' }) : null,
      h('span', { class: 'cshade' }),
      h('span', { class: 'ctext' }, h('span', { class: 'cico' }, d.ico), h('b', {}, d.name), h('small', {}, d.lead), h('em', {}, n + ' ' + plRecipes(n) + '  →')));
  }
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; var b = document.getElementById('instBtn'); if (b) b.style.display = ''; });
  function installCard() {
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return null;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return h('div', { class: 'inst' }, h('b', {}, '📲 Dodaj apkę na ekran telefonu'),
      h('p', {}, ios ? 'W Safari kliknij przycisk „Udostępnij” (kwadrat ze strzałką), potem „Do ekranu początkowego”.' : 'Kliknij przycisk poniżej. Gdyby nic się nie stało: w menu przeglądarki (⋮) wybierz „Dodaj do ekranu głównego”.'),
      h('button', { class: 'btn', id: 'instBtn', style: deferred || ios ? null : '', onclick: function () { if (deferred) { deferred.prompt(); } else toast('Użyj menu przeglądarki ⋮ → Dodaj do ekranu głównego'); } }, 'Dodaj na ekran główny'));
  }
  function plRecipes(n) {
    if (n === 1) return 'przepis';
    const d = n % 10, t = n % 100;
    return d >= 2 && d <= 4 && (t < 12 || t > 14) ? 'przepisy' : 'przepisów';
  }

  function disclaimer(front) {
    return h('div', { class: 'discwrap' },
      h('div', { class: 'disc' }, h('p', {}, h('b', {}, '💡 Dobrze wiedzieć: '), 'wartości kalorii, białka i witamin w aplikacji są orientacyjne, więc warto je samodzielnie sprawdzać. W sprawach zdrowotnych pomocny będzie ', front ? [h('b', {}, 'S'), 'zaman, ', h('b', {}, 'W'), 'iedźma lub ', h('b', {}, 'A'), 'strolog, a przy cukrzycy ', h('b', {}, 'Z'), 'nachor.'] : 'lekarz lub dietetyk.'),
        h('details', {}, h('summary', {}, 'Skąd te informacje?'), h('p', {}, 'Dzienne normy pochodzą z „Norm żywienia dla populacji Polski” (NIZP PZH, 2024), a ostrzeżenia o produktach z Głównego Inspektoratu Sanitarnego. Pozostałe porady to ogólna wiedza o żywieniu. Lekarz ich osobiście nie sprawdzał, więc traktuj je jak życzliwą podpowiedź 🙂'))),
      h('p', { class: 'tagline' }, h('img', { class: 'smak', src: 'img/smak.svg', alt: '' }), h('span', {}, 'OTWÓRZ SIĘ NA NOWE SMAKI!')),
      h('p', { class: 'sign' }, 'stworzone przez: aNitka ;)'));
  }
  function viewChoose() {
    put(h('h1', { class: 'center' }, 'Co dziś jemy?'), todayCard(), alertBanner(), h('p', { class: 'muted center' }, 'Wybierz swoją drogę:'),
      h('div', { class: 'choices' }, choice('vegan'), choice('raw'), choice('veg'), choice('fruit')),
      gfSwitch(),
      h('button', { class: 'btn block scanbtn', onclick: scanCode }, '🔍 Sprawdź produkt w sklepie'),
      h('a', { class: 'diablink', href: '#/diab' }, '🩸 Mam cukrzycę: informacje dla mnie →'),
      h('div', { class: 'quick' },
        quick('🧮', 'Licznik', 'Kalorie, woda, witaminy', '#/counter'),
        quick('⭐', 'Moje produkty', 'Mój notes zakupowy', '#/products'),
        quick('🏷️', 'Czytam etykiety', 'Kody, znaczki, zdrowie', '#/labels'),
        quick('🔄', 'Czym zastąpić?', 'Jajka, mleko, ser', '#/swaps'),
        quick('🕵️', 'Czy to roślinne?', 'Ukryte składniki', '#/hidden'),
        quick('📇', 'Karta dla kelnera', '12 języków', '#/card'),
        quick('📍', 'W pobliżu', 'Restauracje i sklepy', '#/near'),
        quick('💾', 'Kopia danych', 'Zapisz i przywróć', '#/backup'),
        quick('🍓', 'Teraz w sezonie', 'Owoce i warzywa', '#/season')),
      triviaCard(),
      installCard(),
      disclaimer(true));
  }

  /* ===== Start wybranej diety ===== */
  function viewHome() {
    var d = D(), list = recipes();
    var day = list[Math.floor(Date.now() / 864e5) % list.length];
    put(
      h('div', { class: 'hero' }, h('div', { class: 'big' }, d.ico), h('h1', {}, d.name), h('p', {}, d.lead)),
      gfSwitch(),
      h('h2', {}, 'Przepis na dziś'),
      recipeCard(day),
      h('div', { class: 'quick' },
        quick('📖', 'Przepisy', list.length + ' do wyboru', '#/recipes'),
        quick('🛒', 'Zakupy', shopLeft() + ' do kupienia', '#/shop'),
        quick('🧮', 'Licznik', 'Kalorie i witaminy', '#/counter'),
        quick('📅', 'Plan', 'Tydzień posiłków', '#/plan'),
        quick('🔍', 'Czy mogę to zjeść?', 'Skanuj lub wpisz', '#/check'),
        quick('🏷️', 'Czytam etykiety', 'Kody, znaczki, zdrowie', '#/labels'),
        quick('⭐', 'Moje produkty', 'Sprawdzone w sklepie', '#/products'),
        quick('🍓', 'Teraz w sezonie', 'Owoce i warzywa', '#/season'),
        quick('🌾', 'Bez glutenu', 'Poradnik i pułapki', '#/gluten'),
        quick('💡', 'Wiedza', 'Zasady i porady', '#/know')),
      triviaCard(),
      h('button', { class: 'btn ghost block', onclick: function () { go('#/'); } }, '↩ Zmień dietę'),
      disclaimer());
  }
  function quick(ico, t, sub, href) {
    return h('a', { class: 'qtile', href: href }, h('span', { class: 'qi' }, ico), h('b', {}, t), h('small', {}, sub));
  }
  function shopLeft() { return S.shop.filter(function (x) { return !x.done; }).length; }

  /* ===== Przepisy ===== */
  function recipeCard(r) {
    var fav = S.fav.indexOf(r.id) >= 0;
    return h('a', { class: 'rcard', href: '#/recipe/' + r.id },
      (WIW.imgs && WIW.imgs[r.id]) ? h('img', { class: 'rimg', src: 'img/' + r.id + '.jpg', alt: r.title, loading: 'lazy' }) : h('span', { class: 'rico' }, r.ico),
      h('span', { class: 'rbody' }, h('b', {}, r.title), h('small', {}, r.cat + ' · ' + r.time + ' min · ' + r.serv + ' por.'), S.gf ? h('small', { class: 'gfb ' + WIW.gluten.recipe(r).kind }, WIW.gluten.badge[WIW.gluten.recipe(r).kind]) : null),
      fav ? h('span', { class: 'rfav' }, '★') : null);
  }
  function viewRecipes() {
    var cats = ['Wszystkie', 'Ulubione'];
    recipes().forEach(function (r) { if (cats.indexOf(r.cat) < 0) cats.push(r.cat); });
    if (S.gf) cats.splice(2, 0, 'Bez zamian');
    else if (S.cat === 'Bez zamian') S.cat = 'Wszystkie';
    var box = h('div', { class: 'rlist' });
    function draw() {
      var q = S.q.trim().toLowerCase();
      var out = recipes().filter(function (r) {
        if (S.cat === 'Ulubione' && S.fav.indexOf(r.id) < 0) return false;
        if (S.cat === 'Bez zamian') { if (WIW.gluten.recipe(r).kind === 'swap') return false; }
        else if (S.cat !== 'Wszystkie' && S.cat !== 'Ulubione' && r.cat !== S.cat) return false;
        if (q && (r.title + ' ' + r.ing.join(' ')).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      box.innerHTML = '';
      if (!out.length) add(box, h('p', { class: 'muted' }, S.cat === 'Ulubione' ? 'Nie masz jeszcze ulubionych. Otwórz przepis i kliknij gwiazdkę ☆.' : 'Nic nie znaleziono.'));
      out.forEach(function (r) { add(box, recipeCard(r)); });
    }
    var chips = h('div', { class: 'chips' }, cats.map(function (c) {
      return h('button', { class: 'chip' + (S.cat === c ? ' on' : ''), onclick: function (e) {
        S.cat = c; Array.prototype.forEach.call(chips.children, function (x) { x.classList.remove('on'); }); e.currentTarget.classList.add('on'); draw();
      } }, c);
    }));
    var search = h('input', { type: 'search', class: 'inp', placeholder: 'Szukaj przepisu lub składnika…', value: S.q, oninput: function (e) { S.q = e.target.value; draw(); } });
    put(h('h1', {}, 'Przepisy: ' + D().name), search,
      h('button', { class: 'btn ghost', onclick: function () { var l = recipes(); go('#/recipe/' + l[Math.floor(Math.random() * l.length)].id); } }, '🎲 Wylosuj przepis'),
      h('a', { class: 'btn ghost lnk', href: '#/fridge' }, '🧊 Co mam w lodówce?'), h('a', { class: 'btn ghost lnk', href: '#/add' }, '➕ Mój przepis'), chips, box);
    draw();
  }
  /* ----- skalowanie składników ----- */
  var FR = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3 };
  function fmt(x) {
    var r = Math.round(x * 4) / 4; if (r === 0) r = .25;
    var w = Math.floor(r), f = r - w, fs = { 0: '', .25: '¼', .5: '½', .75: '¾' }[f];
    return (w ? w : '') + (fs || '') + (w || fs ? '' : '0');
  }
  var NOUNS = [['szklanka','szklanki','szklanek'],['łyżka','łyżki','łyżek'],['łyżeczka','łyżeczki','łyżeczek'],['puszka','puszki','puszek'],['ząbek','ząbki','ząbków'],['garść','garście','garści'],['pęczek','pęczki','pęczków'],['kawałek','kawałki','kawałków'],['główka','główki','główek'],['kromka','kromki','kromek'],['kromki','kromki','kromek'],['jajko','jajka','jajek'],['jajka','jajka','jajek'],['banan','banany','bananów'],['banany','banany','bananów'],['jabłko','jabłka','jabłek'],['jabłka','jabłka','jabłek'],['marchewka','marchewki','marchewek'],['marchewki','marchewki','marchewek'],['cebula','cebule','cebul'],['papryka','papryki','papryk'],['pomidor','pomidory','pomidorów'],['pomidory','pomidory','pomidorów'],['ogórek','ogórki','ogórków'],['ogórki','ogórki','ogórków'],['cukinia','cukinie','cukinii'],['cukinie','cukinie','cukinii'],['burak','buraki','buraków'],['buraki','buraki','buraków'],['ziemniak','ziemniaki','ziemniaków'],['ziemniaki','ziemniaki','ziemniaków'],['pomarańcza','pomarańcze','pomarańczy'],['pomarańcze','pomarańcze','pomarańczy'],['cytryna','cytryny','cytryn'],['limonka','limonki','limonek'],['brzoskwinia','brzoskwinie','brzoskwiń'],['brzoskwinie','brzoskwinie','brzoskwiń'],['porcja','porcje','porcji'],['liść','liście','liści'],['liście','liście','liści'],['daktyl','daktyle','daktyli'],['daktyle','daktyle','daktyli'],['płat','płaty','płatów'],['płaty','płaty','płatów'],['truskawka','truskawki','truskawek'],['kalafior','kalafiory','kalafiorów'],['kiwi','kiwi','kiwi'],['bułka','bułki','bułek'],['bułki','bułki','bułek'],['kotlet','kotlety','kotletów'],['liść','liście','liści']];
  function inflect(word, v) {
    var lw = word.toLowerCase(), row = null;
    for (var i = 0; i < NOUNS.length; i++) if (NOUNS[i].indexOf(lw) >= 0) { row = NOUNS[i]; break; }
    if (!row) return word;
    var whole = Math.abs(v - Math.round(v)) < 1e-6, n = Math.round(v);
    if (!whole) return row[1];
    if (n === 1) return row[0];
    var m10 = n % 10, m100 = n % 100;
    return (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) ? row[1] : row[2];
  }
  function scaleIng(str, k) {
    if (k === 1) return str;
    var re = /(\d+(?:[.,]\d+)?[½¼¾]?|[½¼¾⅓⅔])(?:–(\d+))?(\s*)([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż°%.]+)?/g;
    return str.replace(re, function (m, num, hi, sp, word) {
      if (word && /^(godz|min|°|%|c$)/i.test(word)) return m;
      var v = FR[num] != null ? FR[num] : (/[½¼¾]$/.test(num) ? parseFloat(num) + FR[num.slice(-1)] : parseFloat(num.replace(',', '.')));
      var nv = v * k, out = fmt(nv);
      if (hi) out += '–' + fmt(parseFloat(hi) * k);
      return out + sp + (word ? inflect(word, hi ? parseFloat(hi) * k : nv) : '');
    });
  }
  function allergensOf(r) {
    var txt = ' ' + r.ing.join(' , ').toLowerCase() + ' ';
    var vegan = r.diet === 'vegan' || r.diet === 'raw' || r.diet === 'fruit';
    return WIW.allergens.filter(function (a) {
      if (vegan && (a[0] === 'Mleko' || a[0] === 'Jajka')) return false;
      return a[1].some(function (w) { return txt.indexOf(w) >= 0; });
    }).map(function (a) { return a[0]; });
  }
  function vitsOf(r) {
    var txt = ' ' + r.ing.join(' , ').toLowerCase() + ' ';
    var vegan = r.diet !== 'veg';
    var out = [];
    WIW.nutrientTags.forEach(function (t) {
      if (vegan && (t[0] === 'B12' || t[0] === 'jod')) return;
      var c = 0; t[1].forEach(function (w) { if (txt.indexOf(w) >= 0) c++; });
      if (c) out.push([t[0], c]);
    });
    out.sort(function (a, b) { return b[1] - a[1]; });
    return out.slice(0, 6).map(function (x) { return x[0]; });
  }
  function shareText(r, n) {
    return r.title + ' (' + n + ' por.)\n\nSkładniki:\n- ' + r.ing.map(function (i) { return scaleIng(i, n / r.serv); }).join('\n- ') + '\n\nPrzygotowanie:\n' + r.steps.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\nZ aplikacji Kuchnia Home Projekt';
  }
  var portions = {};
  function viewRecipe(id) {
    var r = findR(id);
    if (!r) return go('#/recipes');
    if (r.diet !== S.diet) { S.diet = r.diet; save(); applyDiet(); }
    var n = portions[id] || r.serv;
    var fav = S.fav.indexOf(r.id) >= 0;
    var favBtn = h('button', { class: 'btn ghost', onclick: function () {
      var i = S.fav.indexOf(r.id); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(r.id); save(); viewRecipe(id);
    } }, fav ? '★ W ulubionych' : '☆ Dodaj do ulubionych');
    var pp = WIW.perPortion(r);
    var al = allergensOf(r);
    var daySel = h('select', { class: 'inp sel' }, ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'].map(function (d, i) { return h('option', { value: i }, d); }));
    put(
      h('a', { class: 'back', href: '#/recipes' }, '← Wszystkie przepisy'),
      photo(r),
      h('div', { class: 'rhead' }, h('span', { class: 'rbig' }, r.ico), h('div', {}, h('h1', {}, r.title), h('small', {}, r.cat + ' · ' + r.time + ' min' + (r.own ? ' · mój przepis' : '')))),
      h('div', { class: 'meta' },
        h('div', { class: 'stepper' }, h('button', { 'aria-label': 'Mniej porcji', onclick: function () { portions[id] = Math.max(1, n - 1); viewRecipe(id); } }, '−'), h('span', {}, n + (n === 1 ? ' porcja' : (n < 5 ? ' porcje' : ' porcji'))), h('button', { 'aria-label': 'Więcej porcji', onclick: function () { portions[id] = Math.min(24, n + 1); viewRecipe(id); } }, '+')),
        pp ? h('span', { class: 'nutri' }, '≈ ' + Math.round(pp[0]) + ' kcal / porcja') : null),
      pp ? h('div', { class: 'macro' }, [1, 2, 4, 3].map(function (i) { return h('div', {}, h('b', {}, fnum(pp[i]) + ' g'), h('small', {}, WIW.nutrients[i][0])); })) : null,
      pp ? WIW.nutri.dish(pp, r) : null,
      pp ? h('button', { class: 'btn block', onclick: function () { addLog(r.title + ' (1 porcja)', pp); toast('Dodano do licznika na dziś'); } }, '🍽️ Zjadłam 1 porcję – dodaj do licznika') : null,
      al.length ? h('p', { class: 'alerg' }, '⚠️ Może zawierać: ' + al.join(', ')) : null,
      vitsOf(r).length ? h('p', { class: 'vit' }, h('b', {}, '🔬 Bogate źródło (orientacyjnie): '), vitsOf(r).join(', '), h('small', {}, ' · wartości szacunkowe, sprawdzaj samodzielnie')) : null,
      S.gf ? gfRecipe(r) : null,
      h('h2', {}, 'Składniki'),
      h('ul', { class: 'ing' }, r.ing.map(function (i) { return h('li', {}, scaleIng(i, n / r.serv)); })),
      h('button', { class: 'btn', onclick: function () {
        var c = 0; r.ing.forEach(function (i) { var t = scaleIng(i, n / r.serv); if (!S.shop.some(function (x) { return x.t === t; })) { S.shop.push({ t: t, done: false }); c++; } });
        save(); toast(c ? 'Dodano do zakupów: ' + c : 'Wszystko już jest na liście');
      } }, '🛒 Dodaj składniki do zakupów'),
      h('h2', {}, 'Przygotowanie'),
      h('ol', { class: 'steps' }, r.steps.map(function (s2) { return h('li', {}, s2); })),
      h('div', { class: 'row' }, favBtn,
        h('button', { class: 'btn ghost', onclick: function () {
          var t = shareText(r, n);
          if (navigator.share) navigator.share({ title: r.title, text: t }).catch(function () {});
          else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Przepis skopiowany'); });
        } }, '📤 Udostępnij'),
        h('button', { class: 'btn ghost', onclick: function () { window.print(); } }, '🖨 Drukuj')),
      h('div', { class: 'addrow' }, daySel, h('button', { class: 'btn ghost', onclick: function () {
        var d = daySel.value; (S.plan[d] = S.plan[d] || []).push(r.id); save(); toast('Dodano do planu'); } }, '📅 Do planu')),
      r.own ? h('button', { class: 'btn ghost', onclick: function () { if (confirm('Usunąć ten przepis?')) { S.mine = S.mine.filter(function (x) { return x.id !== r.id; }); save(); go('#/recipes'); } } }, '🗑 Usuń mój przepis') : null);
  }
  function photo(r) {
    var c = WIW.imgs && WIW.imgs[r.id]; if (!c) return null;
    return h('figure', { class: 'photo' }, h('img', { src: 'img/' + r.id + '.jpg', alt: r.title }),
      h('figcaption', {}, 'Zdjęcie poglądowe: ' + c.author + ', ' + c.license + ', ', h('a', { href: c.url, target: '_blank', rel: 'noopener' }, 'Wikimedia Commons')));
  }

  function gfRecipe(r) {
    var g = WIW.gluten.recipe(r);
    if (g.kind === 'ok') return h('div', { class: 'verdict ok' }, '✅ W składnikach nie widzę glutenu.');
    return h('section', { class: 'kcard gfcard' }, h('h2', {}, g.kind === 'swap' ? '🌾 Żeby było bez glutenu' : '🔎 Bez glutenu: sprawdź'), h('ul', {}, g.tips.map(function (t) { return h('li', {}, t); })));
  }

  /* ===== Czy mogę to zjeść? ===== */
  var EXC = ['roślinn', 'wegańsk', 'sojow', 'owsian', 'migdałow', 'kokosow', 'ryżow', 'orzech', 'palmow', 'kakaow', 'agaw', 'daktylow', 'klonow', 'nerkowc', 'sezamow', 'ciecierzyc'];
  var VEG_OK = ['nabiał', 'jajka', 'zwykle zawiera jajka', 'miód', 'produkt pszczeli', 'wosk pszczeli'];
  function analyze(text, diet) {
    var items = text.toLowerCase().split(/[,;\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var bad = [], seen = {};
    items.forEach(function (it) {
      var hasExc = EXC.some(function (e) { return it.indexOf(e) >= 0; });
      var padded = ' ' + it + ' ';
      var found = null;
      WIW.animal.some(function (a) {
        if (padded.indexOf(a[0]) < 0) return false;
        if (hasExc && (a[1].indexOf('nabiał') === 0 || a[1] === 'miód')) return false;
        if (diet === 'veg' && VEG_OK.some(function (v) { return a[1].indexOf(v) === 0; })) return false;
        found = ['animal', a[1]]; return true;
      });
      if (!found && (diet === 'raw' || diet === 'fruit')) {
        WIW.cooked.some(function (a) { if (padded.indexOf(a[0]) >= 0) { found = ['cooked', a[1]]; return true; } });
      }
      if (!found && diet === 'fruit') {
        WIW.notfruit.some(function (a) { if (padded.indexOf(a[0]) >= 0) { found = ['notfruit', a[1]]; return true; } });
      }
      if (found) { var key = it + found[1]; if (!seen[key]) { seen[key] = 1; bad.push({ item: it, kind: found[0], why: found[1] }); } }
    });
    var g = S.gf ? WIW.gluten.analyze(text) : { bad: [], maybe: [] };
    return { n: items.length, bad: bad.concat(g.bad), maybe: g.maybe };
  }
  function viewCheck() {
    var ta = h('textarea', { class: 'inp', rows: '5', placeholder: 'Wklej lub wpisz składniki, oddzielone przecinkami.\nNp.: mąka pszenna, woda, mleko, cukier, jajka, sól' });
    var out = h('div', { class: 'result' });
    function run() {
      var r = analyze(ta.value, S.diet); out.innerHTML = '';
      if (!r.n) { add(out, h('p', { class: 'muted' }, 'Wpisz najpierw jakieś składniki.')); return; }
      var animal = r.bad.filter(function (b) { return b.kind === 'animal'; });
      var cooked = r.bad.filter(function (b) { return b.kind === 'cooked'; });
      var notfruit = r.bad.filter(function (b) { return b.kind === 'notfruit'; });
      var glu = r.bad.filter(function (b) { return b.kind === 'gluten'; });
      function row(b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); }
      function maybeList() { if (r.maybe.length) { add(out, h('h3', {}, '🌾 Gluten: do sprawdzenia')); add(out, h('ul', { class: 'bad' }, r.maybe.map(row))); } }
      if (!r.bad.length) {
        add(out, r.maybe.length ? h('div', { class: 'verdict warn' }, '⚠️ Sprawdź gluten przed zjedzeniem') : h('div', { class: 'verdict ok' }, '✅ Nie znalazłam niczego zakazanego.'));
        maybeList();
        add(out,
          h('p', { class: 'muted' }, 'To szybka kontrola po słowach. Zawsze sprawdź też całą etykietę (np. „ślady mleka”, aromaty, E-dodatki).'));
        add(out, WIW.healthBox({ ingredients_text_pl: ta.value }, true));
        return;
      }
      add(out, h('div', { class: 'verdict no' }, glu.length === r.bad.length ? '⛔ Zawiera gluten. Nie jedz.' : '⚠️ To raczej nie dla: ' + D().name));
      if (glu.length) { add(out, h('h3', {}, '🌾 Gluten')); add(out, h('ul', { class: 'bad' }, glu.map(row))); }
      maybeList();
      add(out, WIW.healthBox({ ingredients_text_pl: ta.value }));
      if (animal.length) add(out, h('h3', {}, 'Składniki odzwierzęce'), h('ul', { class: 'bad' }, animal.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      if (cooked.length) add(out, h('h3', {}, 'Obrobione cieplnie lub przetworzone'), h('ul', { class: 'bad' }, cooked.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      if (notfruit.length) add(out, h('h3', {}, 'To nie owoc, orzech ani nasiono'), h('ul', { class: 'bad' }, notfruit.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      add(out, h('p', { class: 'muted' }, 'To szybka kontrola po słowach, nie 100% pewność. Przy wątpliwościach sprawdź etykietę.'));
    }
    put(h('h1', {}, 'Czy mogę to zjeść?'), h('p', { class: 'muted' }, 'Sprawdzam dla: ' + D().ico + ' ' + D().name + (S.gf ? ' + 🌾 bez glutenu' : '') + '. Dietę zmienisz przyciskiem u góry.'),
      gfSwitch(),
      h('button', { class: 'btn block scanbtn', onclick: scanCode }, '▥ Skanuj kod kreskowy'),
      h('button', { class: 'btn block scanbtn', onclick: scanText }, '📷 Czytaj skład aparatem'),
      h('p', { class: 'muted small' }, 'Aparat i baza mogą się mylić. W razie wątpliwości obejrzyj etykietę.'),
      ta, h('button', { class: 'btn block', onclick: run }, '🔍 Sprawdź'), out);
    if (scanned) { ta.value = scanned; scanned = ''; run(); }
  }

  /* ===== Wiedza ===== */
  function symptomBox() {
    var out = h('div', {});
    var inp = h('input', { class: 'inp', type: 'search', placeholder: 'np. skurcze, zmęczenie, włosy, magnez', 'aria-label': 'Szukaj objawu lub witaminy' });
    function draw() {
      /* bez ostatniej litery, żeby „włosy” znalazło też „włosów” */
      var q = WIW.plain(inp.value).split(' ').filter(Boolean).map(function (w) { return w.length > 4 ? w.slice(0, -1) : w; });
      var list = WIW.symptoms.filter(function (x) { var t = WIW.plain(x[0] + ' ' + x[1]); return q.every(function (w) { return t.indexOf(w) >= 0; }); });
      out.innerHTML = '';
      if (!list.length) add(out, h('p', { class: 'muted' }, 'Nie mam tego na liście. Wpisz jedno słowo, np. „włosy”. Jeśli coś Cię niepokoi, idź do lekarza.'));
      add(out, list.map(function (x) {
        return h('details', { class: 'canrow' }, h('summary', {}, x[0]), h('p', {}, h('b', {}, 'Możliwe objawy braku: '), x[1]), h('p', {}, h('b', {}, 'Gdzie jest: '), x[2]), h('p', {}, h('b', {}, 'Uwaga: '), x[3]), WIW.nutri.rankOf(x[0]) !== null ? h('p', {}, h('a', { href: '#/top/' + WIW.nutri.rankOf(x[0]) }, 'W czym jest najwięcej? →')) : null);
      }));
    }
    inp.addEventListener('input', draw);
    draw();
    return h('section', { class: 'kcard' }, h('h2', {}, '🩺 Coś Ci dolega?'),
      h('p', { class: 'muted small' }, 'To ciekawostka, nie diagnoza. Te same objawy mają wiele przyczyn: zrób badania i porozmawiaj z lekarzem.'),
      h('p', { class: 'small' }, '🚑 Ból w klatce, omdlenie, duszność, nierówne bicie serca albo nagłe drętwienie jednej strony ciała: dzwoń pod 112.'),
      inp, out,
      h('p', { class: 'muted small' }, 'Więcej: ', WIW.symptomLinks.map(function (l, i) { return [i ? ' · ' : '', h('a', { href: l[1], target: '_blank', rel: 'noopener' }, l[0])]; })));
  }
  function viewKnow() {
    put(h('h1', {}, 'Wiedza: ' + D().name),
      WIW.nutri.tiles(),
      symptomBox(),
      WIW.knowledge[S.diet].map(function (b) {
        return h('section', { class: 'kcard' }, h('h2', {}, b.ico + ' ' + b.t), h('ul', {}, b.items.map(function (i) { return h('li', {}, i); })));
      }),
      h('h2', {}, '📚 Źródła'), h('ul', { class: 'src' }, WIW.sources.map(function (x) { return h('li', {}, h('a', { href: x[1], target: '_blank', rel: 'noopener' }, x[0])); })),
      h('p', { class: 'muted small' }, 'Zdjęcia na kafelkach: ', ['tile-vegan', 'tile-veg', 'tile-fruit'].map(function (k, i) { var c = WIW.imgs[k]; return h('a', { href: c.url, target: '_blank', rel: 'noopener' }, (i ? ', ' : '') + c.author + ' (' + c.license + ')'); }), ' · Wikimedia Commons, przycięte.'),
      disclaimer());
  }


  /* ===== Plan tygodnia ===== */
  var DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
  function viewPlan() {
    var list = recipes();
    var cols = DAYS.map(function (d, i) {
      var ids = S.plan[i] || [];
      var sel = h('select', { class: 'inp sel' }, h('option', { value: '' }, '+ dodaj danie…'), list.map(function (r) { return h('option', { value: r.id }, r.title); }));
      sel.addEventListener('change', function () { if (sel.value) { (S.plan[i] = S.plan[i] || []).push(sel.value); save(); viewPlan(); } });
      return h('section', { class: 'day' }, h('h3', {}, d),
        ids.map(function (id, k) { var r = findR(id); return r ? h('div', { class: 'prow' }, h('a', { href: '#/recipe/' + id }, r.ico + ' ' + r.title), h('button', { class: 'x', 'aria-label': 'Usuń', onclick: function () { S.plan[i].splice(k, 1); save(); viewPlan(); } }, '✕')) : null; }),
        sel);
    });
    put(h('h1', {}, 'Plan tygodnia'), h('p', { class: 'muted' }, 'Rozplanuj dania na każdy dzień, a lista zakupów zbierze się sama. Przepisy: ' + D().name + '.'), cols,
      h('button', { class: 'btn block', onclick: function () {
        var c = 0; Object.keys(S.plan).forEach(function (d) { (S.plan[d] || []).forEach(function (id) { var r = findR(id); if (!r) return; r.ing.forEach(function (i) { if (!S.shop.some(function (x) { return x.t === i; })) { S.shop.push({ t: i, done: false }); c++; } }); }); });
        save(); toast(c ? 'Dodano do zakupów: ' + c : 'Nic nowego do dodania'); } }, '🛒 Dodaj składniki z całego planu do zakupów'),
      h('button', { class: 'btn ghost block', onclick: function () { if (confirm('Wyczyścić plan?')) { S.plan = {}; save(); viewPlan(); } } }, 'Wyczyść plan'));
  }

  /* ===== Co mam w lodówce? ===== */
  var fridgeQ = '';
  function viewFridge() {
    var out = h('div', {});
    var inp = h('input', { class: 'inp', placeholder: 'Np.: ciecierzyca, szpinak, cebula', value: fridgeQ, oninput: function (e) { fridgeQ = e.target.value; draw(); } });
    function draw() {
      out.innerHTML = '';
      var words = fridgeQ.toLowerCase().split(/[,;\n]+/).map(function (w) { return w.trim().slice(0, Math.max(4, Math.min(6, w.trim().length - 1))); }).filter(function (w) { return w.length >= 3; });
      if (!words.length) { add(out, h('p', { class: 'muted' }, 'Wpisz, co masz w domu. Pokażę dania, które z tego zrobisz.')); return; }
      var res = recipes().map(function (r) {
        var t = r.ing.join(' ').toLowerCase(); var m = words.filter(function (w) { return t.indexOf(w) >= 0; });
        return { r: r, n: m.length };
      }).filter(function (x) { return x.n > 0; }).sort(function (a, b) { return b.n - a.n; });
      if (!res.length) { add(out, h('p', { class: 'muted' }, 'Nic nie pasuje. Spróbuj prostszych nazw.')); return; }
      res.forEach(function (x) { add(out, h('div', {}, recipeCard(x.r), h('small', { class: 'hit' }, 'Pasuje ' + x.n + ' z ' + words.length + ' Twoich składników'))); });
    }
    put(h('h1', {}, 'Co mam w lodówce?'), h('p', { class: 'muted' }, 'Dla: ' + D().ico + ' ' + D().name), inp, out); draw();
  }

  /* ===== Dodaj własny przepis ===== */
  function viewAdd() {
    var f = {
      title: h('input', { class: 'inp', placeholder: 'Nazwa dania' }),
      cat: h('select', { class: 'inp' }, ['Śniadanie', 'Obiad', 'Zupa', 'Deser', 'Przekąska'].map(function (c) { return h('option', {}, c); })),
      time: h('input', { class: 'inp', type: 'number', placeholder: 'Czas w minutach', min: '1' }),
      serv: h('input', { class: 'inp', type: 'number', placeholder: 'Liczba porcji', min: '1', value: '2' }),
      ing: h('textarea', { class: 'inp', rows: '6', placeholder: 'Składniki, każdy w nowej linii.\nNp.:\n2 marchewki\n1 szklanka soczewicy' }),
      steps: h('textarea', { class: 'inp', rows: '6', placeholder: 'Kroki, każdy w nowej linii.' })
    };
    put(h('a', { class: 'back', href: '#/recipes' }, '← Przepisy'), h('h1', {}, 'Mój przepis'), h('p', { class: 'muted' }, 'Zostanie w dziale: ' + D().ico + ' ' + D().name),
      h('p', { class: 'muted' }, '🎤 Dotknij mikrofonu i mów. Potem możesz poprawić tekst palcem.'),
      WIW.micField(f.title, 'name', toast), f.cat, WIW.micField(f.time, 'minutes', toast), WIW.micField(f.serv, 'number', toast), WIW.micField(f.ing, 'ing', toast), WIW.micField(f.steps, 'steps', toast),
      h('button', { class: 'btn block', onclick: function () {
        var ing = f.ing.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), st = f.steps.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        if (!f.title.value.trim() || !ing.length || !st.length) { toast('Uzupełnij nazwę, składniki i kroki'); return; }
        var id = 'm' + Date.now();
        S.mine.push({ id: id, diet: S.diet, cat: f.cat.value, ico: '👩‍🍳', own: true, title: f.title.value.trim(), time: parseInt(f.time.value, 10) || 30, serv: parseInt(f.serv.value, 10) || 2, ing: ing, steps: st });
        save(); go('#/recipe/' + id);
      } }, 'Zapisz przepis'));
  }

  /* ===== Licznik dnia ===== */
  function dayKey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var shown = null;
  function fnum(x) { return String(x >= 10 ? Math.round(x) : x >= 1 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100).replace('.', ','); }
  function addLog(name, v, key) { key = key || dayKey(new Date()); (S.log[key] = S.log[key] || []).push({ name: name, v: v.map(function (x) { return Math.round(x * 100) / 100; }) }); save(); }
  function num(el) { return parseFloat(String(el.value).replace(',', '.')) || 0; }
  function goal(i) { return S.goals[i] || WIW.nutrients[i][2]; }
  /* ===== Skaner, etykiety, zakupy, licznik ===== */
  var prodFilter = 'all', prodQ = '', shopOpen = false, weekMetric = 0, calcOpen = false, scanned = '';
  function plural(n, a, b, c) { if (n === 1) return a; var d = n % 10, t = n % 100; return d >= 2 && d <= 4 && (t < 12 || t > 14) ? b : c; }
  function longDate(d) { return d.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function todayCard() {
    var t = WIW.today(new Date(), S.days), who = t.saints ? t.saints.split(', ') : [];
    return h('details', { class: 'today' },
      h('summary', {}, h('small', {}, longDate(t.date)), t.names.length ? h('span', {}, '🎉 ' + t.names[0]) : null, h('em', {}, 'więcej ▾')),
      t.names.length > 1 ? h('p', {}, '🎉 ' + t.names.slice(1, 3).join(' · ')) : null,
      who.length ? h('p', {}, '🎂 Imieniny: ' + t.saints) : null,
      h('p', { class: 'proverb' }, '„' + t.proverb + '”'),
      h('p', {}, h('b', {}, 'Porada dnia: '), t.tip),
      h('a', { href: '#/days' }, 'Kalendarz świąt ›'));
  }
  function triviaCard() {
    var n = WIW.trivia.length, i = Math.floor(Date.now() / 864e5) % n, p = h('p', {}, WIW.trivia[i]);
    return h('section', { class: 'kcard trivia' }, h('h2', {}, 'Czy wiesz, że…'), p,
      h('button', { class: 'btn ghost', 'aria-label': 'Następna ciekawostka', onclick: function () { i = (i + 1) % n; p.textContent = WIW.trivia[i]; } }, '›'));
  }
  function alertBanner() {
    var f = WIW.alerts.fresh(); if (!f.length) return null;
    return h('a', { class: 'alertbar', href: '#/health' }, h('b', {}, '🚨 ' + f.length + ' ' + plural(f.length, 'nowe ostrzeżenie', 'nowe ostrzeżenia', 'nowych ostrzeżeń') + ' sanepidu'),
      h('span', {}, WIW.alerts.date(f[0].date) + ': ' + WIW.alerts.short(f[0].title)), h('small', {}, 'Przeczytaj ›'));
  }
  function alertList() {
    var A = WIW.alerts, fresh = A.fresh();
    if (!A.items.length) return h('p', { class: 'muted' }, 'Nie mogę teraz pobrać listy. Sprawdź internet albo otwórz stronę sanepidu poniżej.');
    function row(x) {
      return h('a', { class: 'alert' + (fresh.indexOf(x) >= 0 ? ' new' : ''), href: x.url, target: '_blank', rel: 'noopener' },
        h('small', {}, (fresh.indexOf(x) >= 0 ? 'NOWE · ' : '') + A.date(x.date)), h('span', {}, A.short(x.title)));
    }
    var box = h('div', {}, h('p', { class: 'muted small' }, 'Sprawdzone: ' + A.date(A.checked) + '.' + (A.stale() ? ' Uwaga: lista może być nieaktualna.' : ' Dotknij wiadomości, żeby przeczytać szczegóły.')),
      A.items.slice(0, 5).map(row), h('details', {}, h('summary', {}, 'Starsze ostrzeżenia'), A.items.slice(5).map(row)));
    A.read();
    return box;
  }
  function viewDays() {
    var M = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
    var name = h('input', { class: 'inp', type: 'text', maxlength: '60', placeholder: 'np. Dzień Przystojniaka, imieniny mamy', 'aria-label': 'Nazwa święta' });
    var day = h('select', { class: 'inp', 'aria-label': 'Dzień' }, Array.apply(null, Array(31)).map(function (_, i) { return h('option', { value: i + 1 }, String(i + 1)); }));
    var month = h('select', { class: 'inp', 'aria-label': 'Miesiąc' }, M.map(function (x, i) { return h('option', { value: i + 1 }, x); }));
    var keys = Object.keys(S.days).sort();
    var pick = h('input', { class: 'inp', type: 'date', 'aria-label': 'Wybierz dzień' }), found = h('div', { 'aria-live': 'polite' });
    function show(d) {
      found.innerHTML = '';
      var who = WIW.names[WIW.dayKey(d)];
      add(found, h('p', {}, h('b', {}, longDate(d))));
      add(found, h('ul', {}, WIW.holidays(d, S.days).map(function (x) { return h('li', {}, x); })));
      if (who) add(found, h('p', { class: 'muted small' }, 'Imieniny: ' + who));
    }
    var now = new Date(); pick.value = now.getFullYear() + '-' + WIW.dayKey(now);
    pick.addEventListener('change', function () { var p = pick.value.split('-'); if (p.length === 3) show(new Date(+p[0], p[1] - 1, +p[2])); });
    show(now);
    put(h('h1', {}, 'Kalendarz świąt'), h('section', { class: 'kcard' }, h('h2', {}, '🔎 Sprawdź dzień'), pick, found),
      h('p', { class: 'muted' }, 'Własne daty powtarzają się co roku i w ten dzień są pierwsze na górze apki.'),
      h('section', { class: 'kcard' }, h('h2', {}, '➕ Dodaj'), name, h('div', { class: 'dayrow' }, day, month),
        h('button', { class: 'btn block', onclick: function () {
          var t = name.value.trim(), d = +day.value, m = +month.value, x = new Date(2024, m - 1, d);
          if (!t) { toast('Wpisz nazwę'); return; }
          if (x.getMonth() !== m - 1) { toast('Nie ma takiej daty'); return; }
          var k = WIW.dayKey(x); S.days[k] = S.days[k] ? S.days[k] + ', ' + t : t; save(); viewDays(); toast('Zapisane');
        } }, 'Zapisz')),
      h('section', { class: 'kcard' }, h('h2', {}, '📌 Zapisane'), keys.length ? h('ul', { class: 'shop' }, keys.map(function (k) {
        var p = k.split('-');
        return h('li', {}, h('label', {}, h('span', {}, +p[1] + ' ' + M[+p[0] - 1] + ': ' + S.days[k])),
          h('button', { class: 'x', 'aria-label': 'Usuń ' + S.days[k], onclick: function () { if (confirm('Usunąć „' + S.days[k] + '”?')) { delete S.days[k]; save(); viewDays(); } } }, '✕'));
      })) : h('p', { class: 'muted' }, 'Jeszcze nic.')),
      h('p', { class: 'muted small' }, 'Święta nietypowe nie są oficjalne i w różnych kalendarzach bywają różne. Źródła: webp.pl, drukatek.pl, rodzicielskieinspiracje.pl; imieniny: Wikipedia (CC BY-SA).'),
      h('a', { class: 'btn ghost block lnk', href: '#/' }, '‹ Strona główna'));
  }
  function viewLabels() {
    put(h('h1', {}, 'Czytam etykiety'), h('p', { class: 'muted' }, 'Wszystko, co przydaje się przy półce w sklepie.'),
      h('button', { class: 'btn block scanbtn', onclick: scanCode }, '▥ Skanuj produkt'),
      h('div', { class: 'quick' },
        quick('🔖', 'Znaczki i daty', 'Co znaczą na opakowaniu', '#/signs'),
        quick('🍌', 'Kody z naklejek', 'Owoce, bio i GMO', '#/plu'),
        quick('🥚', 'Kody na jajkach', 'Jak żyła kura', '#/eggs'),
        quick('🛡️', 'Czy to zdrowe?', 'Dodatki i wycofania', '#/health'),
        quick('📷', 'Czytaj skład', 'Czy to ma gluten?', '#/check')));
  }
  function viewSigns() {
    put(h('h1', {}, 'Znaczki i daty'), h('p', { class: 'muted' }, 'Dotknij, żeby przeczytać.'),
      WIW.signs.map(function (g) {
        return h('section', { class: 'kcard' }, h('h2', {}, g[0]), g[1].map(function (x) {
          return h('details', { class: 'canrow' }, h('summary', {}, x[0] + ' ' + x[1]), h('p', {}, x[2]));
        }));
      }),
      h('a', { class: 'btn ghost block lnk', href: '#/labels' }, '‹ Czytam etykiety'));
  }
  function viewSeason() {
    var M = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
    var out = h('div', { 'aria-live': 'polite' }), now = new Date().getMonth();
    function chips(t) { return h('div', { class: 'seasonlist' }, t.split(', ').map(function (x) { return h('span', {}, x); })); }
    function draw(m) {
      var s = WIW.season[m]; out.innerHTML = '';
      add(out, h('section', { class: 'kcard' }, h('h2', {}, '🌱 Świeże: ' + M[m].toLowerCase()), chips(s[0])));
      if (s[1]) add(out, h('section', { class: 'kcard' }, h('h2', {}, '📦 Z przechowalni'), chips(s[1])));
    }
    var sel = h('select', { class: 'inp', 'aria-label': 'Miesiąc', onchange: function () { draw(+sel.value); } }, M.map(function (x, i) { return h('option', { value: i, selected: i === now ? 'selected' : null }, x); }));
    put(h('h1', {}, 'Teraz w sezonie'), h('p', { class: 'muted' }, 'Polskie owoce i warzywa. Terminy są orientacyjne i zależą od pogody.'), sel, out,
      h('section', { class: 'kcard' }, h('h2', {}, '🧺 Jak przechowywać'), WIW.keep.map(function (x) { return h('p', {}, h('b', {}, x[0] + '. '), x[1]); })));
    draw(now);
  }
  function viewEggs() {
    var inp = h('input', { class: 'inp pluinp', type: 'text', maxlength: '20', autocomplete: 'off', autocapitalize: 'characters', placeholder: '1-PL-30091304', 'aria-label': 'Kod ze skorupki jajka' }), out = h('div', { 'aria-live': 'polite' });
    inp.addEventListener('input', function () {
      out.innerHTML = '';
      var r = WIW.egg(inp.value); if (!r) return;
      add(out, h('div', { class: 'plures ' + r.kind }, h('b', {}, r.title), r.lines.map(function (x) { return h('p', {}, x); })));
    });
    put(h('h1', {}, 'Kody na jajkach'), h('p', { class: 'muted' }, 'Przepisz kod ze skorupki. Wystarczy sama pierwsza cyfra.'), inp, out,
      h('section', { class: 'kcard' }, h('h2', {}, '🐔 Pierwsza cyfra'), h('ul', {}, WIW.eggHow.map(function (x) { return h('li', {}, h('b', {}, x[1] + '. '), x[2]); }))),
      h('section', { class: 'kcard' }, h('h2', {}, '📏 Wielkość na pudełku'), h('ul', {}, ['S: małe, poniżej 53 g', 'M: średnie, 53–63 g', 'L: duże, 63–73 g', 'XL: bardzo duże, od 73 g'].map(function (x) { return h('li', {}, x); }))),
      h('section', { class: 'kcard' }, h('h2', {}, '🧊 Przechowywanie'), h('p', {}, 'W domu trzymaj w lodówce. Nie myj przed schowaniem, umyj dopiero przed rozbiciem. Pękniętych nie kupuj.')),
      h('a', { class: 'btn ghost block lnk', href: '#/labels' }, '‹ Czytam etykiety'));
  }
  function viewPlu() {
    var inp = h('input', { class: 'inp pluinp', type: 'text', inputmode: 'numeric', maxlength: '6', placeholder: 'np. 4011', 'aria-label': 'Numer z naklejki' }), out = h('div', { 'aria-live': 'polite' });
    function draw() {
      out.innerHTML = '';
      var r = WIW.plu(inp.value); if (!r) return;
      add(out, h('div', { class: 'plures ' + r.kind }, h('b', {}, r.title), r.sub ? h('span', {}, r.sub) : null, h('p', {}, r.note)));
    }
    inp.addEventListener('input', draw);
    function li(a, b) { return h('li', {}, h('b', {}, a + ' '), b); }
    put(h('h1', {}, 'Kody z naklejek i GMO'),
      h('p', { class: 'muted' }, 'Przepisz numer z naklejki na owocu lub warzywie.'), inp, out,
      h('section', { class: 'kcard' }, h('h2', {}, '🔢 Jak czytać numer'), h('ul', {},
        li('4 cyfry (zaczyna się od 3 lub 4):', 'zwykła uprawa.'),
        li('5 cyfr, pierwsza 9:', 'uprawa ekologiczna (bio), bez GMO.'),
        li('5 cyfr, pierwsza 8:', 'dawny pomysł na GMO, nieużywany. Nic nie znaczy.'),
        li('3 cyfry:', 'zwykle kod do wagi w danym sklepie.'))),
      h('section', { class: 'kcard' }, h('h2', {}, '🧬 Jak rozpoznać GMO'),
        h('p', {}, 'W Unii Europejskiej żywność z GMO musi mieć to napisane na etykiecie, np. „genetycznie zmodyfikowany”. Czytaj skład, szczególnie przy soi, kukurydzy i oleju rzepakowym.'),
        h('p', {}, 'Wyjątek: przypadkowa domieszka do 0,9% nie musi być oznaczona.'),
        h('p', {}, 'Znak „bio” (zielony listek) oznacza, że GMO nie wolno było celowo użyć.'),
        h('a', { class: 'btn block lnk', href: 'https://www.gov.pl/web/gis/zasady-znakowania-zywnosci-genetycznie-zmodyfikowanej', target: '_blank', rel: 'noopener' }, 'Zasady na stronie sanepidu')),
      h('p', { class: 'muted small' }, 'Lista kodów: IFPS (międzynarodowa organizacja), stan z 1.12.2025. Nazwy odmian są po angielsku. Kody są dobrowolne, więc nie każdy sklep ich używa.'));
  }
  function viewHealth() {
    function ext(label, href) { return h('a', { class: 'btn block lnk', href: href, target: '_blank', rel: 'noopener' }, label); }
    var inp = h('input', { class: 'inp', type: 'search', placeholder: 'np. E250 lub aspartam', 'aria-label': 'Numer E lub nazwa dodatku' }), out = h('div', { 'aria-live': 'polite' });
    var ICON = { bad: '🔴', warn: '🟡', info: 'ℹ️' };
    function draw() {
      out.innerHTML = '';
      var q = WIW.plain(inp.value).replace(/^e (\d)/, 'e$1');
      var list = WIW.additives.filter(function (a) { return !q || a[1].split(' ').indexOf(q) >= 0 || WIW.plain(a[2]).indexOf(q) >= 0; });
      if (!list.length) { add(out, h('p', { class: 'muted' }, 'Tego dodatku nie mam na liście zastrzeżeń. To nie znaczy, że jest na pewno dobry dla każdego.')); return; }
      add(out, list.map(function (a) { return h('details', { class: 'canrow', open: q ? 'open' : null }, h('summary', {}, ICON[a[0]] + ' ' + a[2]), h('p', {}, h('b', {}, a[1].toUpperCase().split(' ').join(', '))), h('p', {}, a[3])); }));
    }
    inp.addEventListener('input', draw);
    put(h('h1', {}, 'Zdrowie i wycofania'),
      h('section', { class: 'kcard' }, h('h2', {}, '🚨 Produkty wycofane'), h('p', {}, 'Porównaj nazwę, numer partii i datę na opakowaniu.'), alertList(),
        ext('🇵🇱 Wszystkie ostrzeżenia GIS (sanepid)', 'https://www.gov.pl/web/gis/ostrzezenia'), ext('🇪🇺 Unijny system alarmowy RASFF', 'https://webgate.ec.europa.eu/rasff-window/screen/search')),
      h('button', { class: 'btn block scanbtn', onclick: scanCode }, '▥ Skanuj produkt'),
      h('p', { class: 'muted small' }, 'Po zeskanowaniu pod oceną glutenu zobaczysz część „Zdrowie”.'),
      h('a', { class: 'btn ghost block lnk', href: '#/plu' }, '🍌 Kody z naklejek i GMO'),
      h('section', { class: 'kcard' }, h('h2', {}, '🧪 Dodatki, na które warto uważać'), inp, out),
      h('section', { class: 'kcard' }, h('h2', {}, 'Czego skan nie sprawdzi'), h('ul', {}, ['Ile metali ciężkich, pestycydów czy pleśni jest w tej konkretnej paczce.', 'Czy ta partia została wycofana. Sprawdź na stronie GIS.', 'Produktów, których nie ma w bazie. Wtedy użyj „Czytaj skład”.'].map(function (x) { return h('li', {}, x); }))),
      h('p', { class: 'muted small' }, 'Dozwolone dodatki mają ustalone bezpieczne ilości. Uwaga przy nich to zachęta do umiaru, nie dowód, że produkt szkodzi.'));
    draw();
  }
  function viewProducts() {
    var list = WIW.products.list(), out = h('div', { 'aria-live': 'polite' }), open = {};
    var FILTERS = [['all', 'Wszystkie'], ['ok', '👍 Mogę'], ['no', '👎 Nie'], ['old', '🔄 Do sprawdzenia']];
    function count(f) { return list.filter(function (p) { return match(p, f); }).length; }
    function match(p, f) { return f === 'all' || (f === 'ok' && p.ok) || (f === 'no' && !p.ok) || (f === 'old' && p.old); }
    function redo() { list = WIW.products.list(); draw(); }
    function card(p) {
      var shop = h('input', { class: 'inp', type: 'text', value: p.shop, placeholder: 'np. Biedronka', 'aria-label': 'Sklep' });
      var note = h('textarea', { class: 'inp', rows: '2', placeholder: 'np. smaczny, drogi, tylko ten smak', 'aria-label': 'Notatka' }); note.value = p.note;
      function keep() { WIW.products.update(p.code, { shop: shop.value.trim(), note: note.value.trim() }); }
      shop.addEventListener('change', keep); note.addEventListener('change', keep);
      var d = h('details', { class: 'kcard prod ' + (p.ok ? 'ok' : 'no'), open: open[p.code] ? 'open' : null },
        h('summary', {}, h('b', {}, (p.ok ? '👍 ' : '👎 ') + p.name), h('small', { class: 'muted' }, [p.shop, p.old ? '🔄 sprawdź ponownie' : ''].filter(Boolean).join(' · '))),
        h('p', { class: 'muted small' }, 'Sprawdzone: ' + p.d + (p.manual ? ' · dodane ręcznie' : ' · kod ' + p.code)),
        h('label', {}, 'Sklep', shop), h('label', {}, 'Notatka', note),
        h('div', { class: 'prodbtns' },
          p.ok ? h('button', { class: 'btn ghost', onclick: function () { var k = addShop(p.name); save(); toast(k ? 'Dodano do zakupów' : 'Już jest na liście'); } }, '🛒 Na zakupy') : null,
          h('button', { class: 'btn ghost', onclick: function () { if (!p.ok && !confirm('Na pewno przenieść do „mogę jeść”?')) return; keep(); WIW.products.update(p.code, { ok: !p.ok }); redo(); } }, p.ok ? '👎 Jednak nie' : '👍 Jednak mogę'),
          h('button', { class: 'btn ghost', onclick: function () { keep(); WIW.products.checked(p.code); toast('Zapisano dzisiejszą datę'); redo(); } }, '✓ Skład sprawdzony dziś'),
          h('button', { class: 'btn ghost', onclick: function () { if (confirm('Usunąć „' + p.name + '” z listy?')) { WIW.products.del(p.code); redo(); } } }, '🗑 Usuń')));
      d.addEventListener('toggle', function () { open[p.code] = d.open; });
      return d;
    }
    var chips = h('div', { class: 'prodchips' });
    function draw() {
      chips.innerHTML = ''; out.innerHTML = '';
      FILTERS.forEach(function (f) { add(chips, h('button', { class: 'btn ghost' + (prodFilter === f[0] ? ' on' : ''), onclick: function () { prodFilter = f[0]; draw(); } }, f[1] + ' (' + count(f[0]) + ')')); });
      var q = WIW.plain(prodQ.trim()), items = list.filter(function (p) { return match(p, prodFilter) && (!q || WIW.plain(p.name + ' ' + p.shop + ' ' + p.note).indexOf(q) >= 0); });
      if (!items.length) { add(out, h('p', { class: 'muted' }, list.length ? 'Nic tu nie pasuje.' : 'Jeszcze nic. Zeskanuj produkt albo dodaj go ręcznie.')); return; }
      items.forEach(function (p) { add(out, card(p)); });
    }
    var search = h('input', { class: 'inp', type: 'search', value: prodQ, placeholder: '🔎 Szukaj: nazwa, sklep, notatka', 'aria-label': 'Szukaj w moich produktach' });
    search.addEventListener('input', function () { prodQ = search.value; draw(); });
    var nn = h('input', { class: 'inp', type: 'text', placeholder: 'nazwa, np. hummus', 'aria-label': 'Nazwa produktu' }),
      ns = h('input', { class: 'inp', type: 'text', placeholder: 'sklep (niekoniecznie)', 'aria-label': 'Sklep' }),
      nt = h('input', { class: 'inp', type: 'text', placeholder: 'notatka (niekoniecznie)', 'aria-label': 'Notatka' });
    function manual(ok) {
      if (!nn.value.trim()) { toast('Wpisz nazwę'); return; }
      if (!WIW.products.add(nn.value.trim(), ok, ns.value.trim(), nt.value.trim())) { toast('Nie udało się zapisać'); return; }
      prodFilter = 'all'; prodQ = ''; viewProducts(); toast('Zapisane');
    }
    function send() {
      var good = WIW.products.list().filter(function (p) { return p.ok; });
      if (!good.length) { toast('Brak produktów „mogę jeść”'); return; }
      var t = 'Produkty, które mogę jeść (skład może się zmienić):\n' + good.map(function (p) { return '- ' + p.name + (p.shop ? ' (' + p.shop + ')' : ''); }).join('\n');
      if (navigator.share) navigator.share({ title: 'Moje produkty', text: t }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Lista skopiowana'); });
      else toast('Ta przeglądarka nie pozwala wysłać listy');
    }
    put(h('h1', {}, 'Moje produkty'), h('p', { class: 'muted' }, 'Twój notes zakupowy. Lista jest tylko w tym telefonie.'),
      h('button', { class: 'btn block scanbtn', onclick: scanCode }, '▥ Skanuj produkt'),
      h('details', { class: 'kcard' }, h('summary', {}, '➕ Dodaj ręcznie (bez kodu)'), nn, ns, nt,
        h('div', { class: 'prodbtns' }, h('button', { class: 'btn', onclick: function () { manual(true); } }, '👍 Mogę jeść'), h('button', { class: 'btn ghost', onclick: function () { manual(false); } }, '👎 Nie kupuję'))),
      search, chips, out,
      h('button', { class: 'btn ghost block', onclick: send }, '📤 Wyślij listę „mogę jeść”'),
      h('a', { class: 'btn ghost block lnk', href: '#/backup' }, '💾 Zrób kopię listy'),
      h('p', { class: 'muted small' }, 'Producent może zmienić skład. Po pół roku apka przypomni, żeby spojrzeć na etykietę jeszcze raz.'));
    draw();
  }
  function addShop(t) { if (S.shop.some(function (x) { return x.t.toLowerCase() === t.toLowerCase(); })) return false; S.shop.push({ t: t, done: false }); return true; }
  function shopText() {
    return 'Lista zakupów\n' + WIW.shopCats.map(function (c) {
      var items = S.shop.filter(function (x) { return !x.done && WIW.shopCat(x.t) === c; });
      return items.length ? '\n' + c + '\n' + items.map(function (x) { return '- ' + x.t; }).join('\n') : '';
    }).join('');
  }
  function viewShop(keep) {
    var y = window.scrollY;
    function redraw() { save(); viewShop(true); }
    var inp = h('input', { class: 'inp', placeholder: 'Dopisz produkt…', 'aria-label': 'Dopisz produkt', onkeydown: function (e) { if (e.key === 'Enter') addIt(); } });
    function addIt() { var t = inp.value.trim(); if (!t) return; if (!addShop(t)) { toast('Już jest na liście'); return; } redraw(); }
    function item(x) {
      var note = WIW.shopNote(x.t);
      return h('li', { class: x.done ? 'done' : '' },
        h('label', {}, h('input', { type: 'checkbox', checked: x.done ? 'checked' : null, onchange: function () { x.done = !x.done; redraw(); } }),
          h('span', {}, x.t, note && !x.done ? h('small', { class: 'snote ' + note.kind }, note.text) : null)),
        h('button', { class: 'x', 'aria-label': 'Usuń ' + x.t, onclick: function () { S.shop.splice(S.shop.indexOf(x), 1); redraw(); } }, '✕'));
    }
    var done = S.shop.filter(function (x) { return x.done; }), left = S.shop.length - done.length;
    var quickBox = h('details', { class: 'kcard cancat', open: shopOpen ? 'open' : null }, h('summary', {}, '➕ Szybko dodaj (dotknij produktu)'),
      WIW.shopQuick.map(function (g) {
        return [h('h3', {}, g[0]), h('div', { class: 'chips langs' }, g[1].map(function (p) {
          var on = S.shop.some(function (x) { return x.t.toLowerCase() === p.toLowerCase(); });
          return h('button', { class: 'chip' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', onclick: function () {
            if (on) S.shop = S.shop.filter(function (x) { return x.t.toLowerCase() !== p.toLowerCase(); }); else addShop(p);
            redraw(); } }, p);
        }))];
      }));
    quickBox.addEventListener('toggle', function () { shopOpen = quickBox.open; });
    var mic = h('button', { class: 'btn mic', 'aria-label': 'Podyktuj produkty', 'aria-pressed': 'false', onclick: listen }, '🎤');
    var heard = h('p', { class: 'muted small', 'aria-live': 'polite' }, 'Dotknij 🎤 i powiedz np. „jabłka, tofu i mleko owsiane”.');
    function listen() {
      WIW.dictate({
        state: function (on) { mic.classList.toggle('on', on); mic.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) heard.textContent = '🔴 Słucham… mów teraz.'; else if (/Słucham/.test(heard.textContent)) heard.textContent = 'Dotknij 🎤, żeby dyktować dalej.'; },
        live: function (t) { heard.textContent = '🔴 ' + t; },
        items: function (list) {
          var added = list.filter(addShop);
          toast(added.length ? 'Dodano: ' + added.join(', ') : 'To już jest na liście');
          if (added.length && location.hash === '#/shop') redraw();
        },
        error: function (msg) { heard.textContent = msg; }
      });
    }
    put(h('h1', {}, 'Lista zakupów'), h('div', { class: 'addrow' }, inp, mic, h('button', { class: 'btn', onclick: addIt }, 'Dodaj')), heard,
      quickBox,
      S.shop.length ? h('div', { class: 'sprog' }, h('b', {}, left ? 'Do kupienia: ' + left : '🎉 Wszystko kupione!'), h('progress', { max: S.shop.length, value: done.length, 'aria-label': 'Ile już kupione' })) :
        h('p', { class: 'muted' }, 'Lista jest pusta. Dopisz produkt, użyj „Szybko dodaj” albo weź składniki z przepisu.'),
      WIW.shopCats.map(function (c) {
        var items = S.shop.filter(function (x) { return !x.done && WIW.shopCat(x.t) === c; });
        return items.length ? [h('h3', { class: 'shead' }, c), h('ul', { class: 'shop' }, items.map(item))] : null;
      }),
      done.length ? [h('h3', { class: 'shead' }, '✔️ Już w koszyku'), h('ul', { class: 'shop' }, done.map(item))] : null,
      h('button', { class: 'btn block', onclick: scanCode }, '🔍 Sprawdź produkt w sklepie'),
      h('button', { class: 'btn ghost block', onclick: function () { var k = planToShop(); toast(k ? 'Dodano z planu: ' + k : 'W planie nie ma nic nowego'); if (k) viewShop(true); } }, '📅 Dodaj składniki z planu tygodnia'),
      left ? h('button', { class: 'btn ghost block', onclick: function () {
        var t = shopText();
        if (navigator.share) navigator.share({ title: 'Lista zakupów', text: t }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Lista skopiowana'); });
        else toast('Ta przeglądarka nie pozwala wysłać listy');
      } }, '📤 Wyślij listę (SMS, komunikator)') : null,
      S.shop.length ? h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: function () { S.shop = S.shop.filter(function (x) { return !x.done; }); redraw(); } }, 'Usuń kupione'),
        h('button', { class: 'btn ghost', onclick: function () { if (confirm('Wyczyścić całą listę?')) { S.shop = []; redraw(); } } }, 'Wyczyść wszystko')) : null);
    if (keep === true) window.scrollTo(0, y);
  }
  function scanText() { WIW.scan(analyze, showText, scanCode); }
  function showText(t) { scanned = t; if (location.hash === '#/check') viewCheck(); else location.hash = '#/check'; }
  function scanCode() { WIW.barcode(analyze, scanText, function () { if (location.hash === '#/products') viewProducts(); }); }
  function scanToCounter(key) {
    WIW.barcode(analyze, scanText, function () { if (location.hash === '#/counter') viewCounter(); }, function (p, code, kind) {
      var v = WIW.fromOFF(p.nutriments), name = p.product_name_pl || p.product_name || 'Produkt ' + code;
      var box = h('div', { class: 'scan-mine' });
      if (!v) { add(box, h('p', { class: 'f-bad' }, 'Baza nie zna kalorii tego produktu. Wpisz go w „Coś innego”.')); return box; }
      var g = h('input', { class: 'inp', type: 'number', inputmode: 'numeric', min: '1', max: '5000', value: +p.serving_quantity > 0 ? Math.round(+p.serving_quantity) : 100, 'aria-label': 'Ile gramów' }), pre = h('p', {});
      function count() { var x = num(g); pre.textContent = x > 0 ? '= ' + Math.round(v[0] * x / 100) + ' kcal' : ''; }
      g.addEventListener('input', count); count();
      var btn = h('button', { class: 'btn block', onclick: function () {
        var x = num(g); if (!(x > 0 && x <= 5000)) { pre.textContent = 'Wpisz, ile gramów zjadłaś.'; return; }
        addLog(name + ' (' + fnum(x) + ' g)', v.map(function (n) { return n * x / 100; }), key);
        btn.disabled = true; btn.textContent = '✔ Dodano do licznika'; } }, '➕ Dodaj do licznika');
      add(box, [h('p', { class: 'f-bad' }, 'Ile gramów (lub ml) zjadłaś?'), g, pre, kind === 'no' ? h('p', { class: 'f-bad' }, '⛔ Uwaga: ten produkt nie pasuje do diety.') : null, btn]);
      return box;
    });
  }
  function waterCard(key) {
    var n = S.water[key] || 0, g = S.goals.water || 8;
    function set(x) { if (x > 0) S.water[key] = Math.min(30, x); else delete S.water[key]; save(); viewCounter(); }
    var glasses = [];
    for (var i = 0; i < Math.max(g, n); i++) glasses.push(h('button', { class: 'glass' + (i < n ? ' on' : ''), 'aria-label': 'Szklanka ' + (i + 1), 'aria-pressed': i < n ? 'true' : 'false', onclick: (function (k) { return function () { set(k + 1 === n ? k : k + 1); }; })(i) }, '🥛'));
    return h('section', { class: 'kcard' }, h('h2', {}, '💧 Woda: ' + n + ' z ' + g + ' szklanek'), h('div', { class: 'glasses' }, glasses),
      h('p', { class: 'muted small' }, n >= g ? '🎉 Cel wody na ten dzień osiągnięty!' : 'Zostało ' + (g - n) + ' (szklanka to 250 ml).'),
      h('button', { class: 'btn', onclick: function () { set(n + 1); } }, '+ 1 szklanka'), h('button', { class: 'btn ghost', onclick: function () { set(n - 1); } }, '− 1'));
  }
  function weekCard() {
    var M = [['Kalorie', 0, 'kcal'], ['Białko', 1, 'g'], ['Cukry', 4, 'g'], ['Woda', null, 'szkl.']], m = M[weekMetric];
    var days = [6, 5, 4, 3, 2, 1, 0].map(function (back) {
      var d = new Date(shown.getFullYear(), shown.getMonth(), shown.getDate() - back), k = dayKey(d);
      var val = m[1] === null ? S.water[k] || 0 : (S.log[k] || []).reduce(function (a, e) { return a + (e.v[m[1]] || 0); }, 0);
      return { d: d, v: Math.round(val) };
    });
    var goalV = m[1] === null ? S.goals.water || 8 : goal(m[1]), top = Math.max.apply(null, days.map(function (x) { return x.v; }).concat(goalV, 1));
    var used = days.filter(function (x) { return x.v > 0; }), avg = used.length ? Math.round(used.reduce(function (a, x) { return a + x.v; }, 0) / used.length) : 0;
    return h('section', { class: 'kcard' }, h('h2', {}, '📊 Ostatnie 7 dni'),
      h('div', { class: 'chips langs' }, M.map(function (x, i) { return h('button', { class: 'chip' + (i === weekMetric ? ' on' : ''), onclick: function () { weekMetric = i; viewCounter(); } }, x[0]); })),
      h('div', { class: 'week' }, days.map(function (x) {
        var label = x.d.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }) + ': ' + x.v + ' ' + m[2];
        return h('button', { class: 'wcol', title: label, 'aria-label': label, onclick: function () { shown = x.d; viewCounter(); window.scrollTo(0, 0); } },
          h('span', { class: 'wval' }, x.v ? String(x.v) : ''), h('span', { class: 'wplot' }, h('i', { style: 'height:' + Math.round(x.v / top * 100) + '%' }), h('u', { style: 'bottom:' + Math.round(goalV / top * 100) + '%' })),
          h('span', { class: 'wday' }, x.d.toLocaleDateString('pl-PL', { weekday: 'short' })));
      })),
      h('p', { class: 'muted small' }, 'Przerywana linia to cel: ' + goalV + ' ' + m[2] + '. ' + (avg ? 'Średnio w dniach z wpisami: ' + avg + ' ' + m[2] + '.' : 'Jeszcze brak wpisów w tym tygodniu.') + ' Dotknij słupka, żeby otworzyć ten dzień.'));
  }
  function needsCard() {
    var p = S.profile;
    function field(name, label, attrs) { var el = h('input', Object.assign({ class: 'inp', type: 'number', inputmode: 'numeric', value: p[name] || '' }, attrs)); el.addEventListener('input', function () { p[name] = el.value.replace(',', '.'); save(); show(); }); return h('label', { class: 'goal' }, label, el); }
    function choice(name, label, opts) { var el = h('select', { class: 'inp' }, opts.map(function (o) { return h('option', { value: o[0], selected: String(p[name] || '') === o[0] ? 'selected' : null }, o[1]); })); el.addEventListener('change', function () { p[name] = el.value; save(); show(); }); return h('label', { class: 'goal' }, label, el); }
    var res = h('div', { 'aria-live': 'polite' });
    function show() {
      res.innerHTML = '';
      var r = WIW.needs(p);
      if (!r) { add(res, h('p', { class: 'muted small' }, 'Uzupełnij wszystkie pola. Kalkulator jest dla osób dorosłych (od 18 lat).')); return; }
      add(res, [h('ul', { class: 'calc' }, [['kalorie', r.kcal + ' kcal'], ['białko', r.protein + ' g'], ['tłuszcz', r.fat + ' g'], ['węglowodany', r.carbs + ' g'], ['woda', r.water + ' szklanek']].map(function (x) { return h('li', {}, h('b', {}, x[1]), ' ' + x[0]); })),
        h('button', { class: 'btn block', onclick: function () { S.goals[0] = r.kcal; S.goals[1] = r.protein; S.goals[2] = r.carbs; S.goals[3] = r.fat; S.goals.water = r.water; calcOpen = false; save(); viewCounter(); toast('Ustawiono Twoje cele'); } }, 'Ustaw jako moje cele')]);
    }
    var d = h('details', { class: 'kcard', open: calcOpen ? 'open' : null }, h('summary', {}, '🧮 Policz cele dla mnie'),
      choice('sex', 'Płeć', [['', 'wybierz…'], ['k', 'kobieta'], ['m', 'mężczyzna']]), field('age', 'Wiek (lata)'), field('weight', 'Waga (kg)'), field('height', 'Wzrost (cm)'),
      choice('activity', 'Ile się ruszasz?', [['', 'wybierz…'], ['1.2', 'mało: praca siedząca'], ['1.375', 'trochę: ćwiczę 1–3 razy w tygodniu'], ['1.55', 'średnio: 3–5 razy w tygodniu'], ['1.725', 'dużo: prawie codziennie']]),
      res, h('p', { class: 'muted small' }, 'To orientacyjne wyliczenie na utrzymanie wagi. W ciąży, przy karmieniu piersią, lub chorobach ustal cele z lekarzem albo dietetykiem.'));
    d.addEventListener('toggle', function () { calcOpen = d.open; });
    show(); return d;
  }
  function viewCounter() {
    if (!shown) shown = new Date();
    var key = dayKey(shown), today = key === dayKey(new Date()), list = S.log[key] || [];
    var sum = WIW.nutrients.map(function (_, i) { return list.reduce(function (a, e) { return a + (e.v[i] || 0); }, 0); });
    function move(d) { shown = new Date(shown.getFullYear(), shown.getMonth(), shown.getDate() + d); viewCounter(); }
    function bar(i) {
      var x = WIW.nutrients[i], g = goal(i), pct = g ? Math.round(sum[i] / g * 100) : 0;
      if (!g) return h('div', { class: 'bar' }, h('div', { class: 'blabel' }, h('b', {}, x[0]), h('span', {}, fnum(sum[i]) + ' ' + x[1])));
      return h('div', { class: 'bar' + (pct > 100 && (i === 0 || i === 3 || i === 4 || i === 22) ? ' over' : '') },
        h('div', { class: 'blabel' }, h('b', {}, x[0]), h('span', {}, fnum(sum[i]) + ' / ' + fnum(g) + ' ' + x[1] + ' · ' + pct + '%')),
        h('div', { class: 'track' }, h('i', { style: 'width:' + Math.min(100, pct) + '%' })));
    }
    var rsel = h('select', { class: 'inp' }, h('option', { value: '' }, 'Wybierz przepis…'), WIW.recipes.map(function (r) { return h('option', { value: r.id }, r.title); }));
    var rn = h('input', { class: 'inp', type: 'number', value: '1', min: '0.25', step: '0.25', 'aria-label': 'Liczba porcji' });
    var keys = Object.keys(WIW.foods).sort(function (a, b) { return WIW.foods[a].name.localeCompare(WIW.foods[b].name, 'pl'); });
    var fsel = h('select', { class: 'inp' }, h('option', { value: '' }, 'Wybierz produkt…'), keys.map(function (k) { return h('option', { value: k }, WIW.foods[k].name); }));
    var fg = h('input', { class: 'inp', type: 'number', min: '1', placeholder: 'ile gramów', 'aria-label': 'Gramy' });
    fsel.addEventListener('change', function () { if (fsel.value) fg.value = WIW.foods[fsel.value].portion; });
    var own = ['Nazwa', 'kcal', 'białko g', 'węglowodany g', 'tłuszcz g', 'cukry g'].map(function (p, i) { return h('input', { class: 'inp', type: i ? 'number' : 'text', placeholder: p, 'aria-label': p }); });
    var goals = WIW.nutrients.map(function (x, i) { var el = h('input', { class: 'inp', type: 'number', value: goal(i) }); el.addEventListener('change', function () { var v = num(el); if (v > 0) S.goals[i] = v; else delete S.goals[i]; save(); viewCounter(); }); return h('label', { class: 'goal' }, x[0] + ' (' + x[1] + ')', el); });
    var y = window.scrollY, openGoals = !!document.querySelector('#goalsBox[open]');
    put(h('h1', {}, 'Licznik'),
      h('div', { class: 'daynav' }, h('button', { class: 'btn ghost', 'aria-label': 'Poprzedni dzień', onclick: function () { move(-1); } }, '‹'),
        h('b', {}, today ? 'Dzisiaj' : shown.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })),
        h('button', { class: 'btn ghost', 'aria-label': 'Następny dzień', onclick: function () { move(1); } }, '›')),
      h('button', { class: 'btn block scanbtn', onclick: function () { scanToCounter(key); } }, '▥ Zeskanuj produkt do licznika'),
      h('section', { class: 'kcard' }, [0, 1, 2, 4, 3].map(bar)),
      waterCard(key), weekCard(), needsCard(),
      WIW.groups.map(function (gr) { return h('section', { class: 'kcard' }, h('h2', {}, gr[0]), gr[1].map(bar)); }),
      h('p', { class: 'muted small' }, WIW.microNote),
      h('h2', {}, 'Zjedzone'),
      list.length ? h('ul', { class: 'shop' }, list.map(function (e, i) { return h('li', {}, h('label', {}, h('span', {}, e.name + ' · ' + Math.round(e.v[0]) + ' kcal')), h('button', { class: 'x', 'aria-label': 'Usuń', onclick: function () { list.splice(i, 1); save(); viewCounter(); } }, '✕')); })) : h('p', { class: 'muted' }, 'Jeszcze nic. Dodaj poniżej, co zjadłaś.'),
      h('section', { class: 'kcard' }, h('h2', {}, '➕ Danie z przepisów'), rsel, rn,
        h('button', { class: 'btn block', onclick: function () {
          var r = findR(rsel.value), n = num(rn); if (!r || n <= 0) { toast('Wybierz przepis i liczbę porcji'); return; }
          addLog(r.title + ' (' + fnum(n) + ' por.)', WIW.perPortion(r).map(function (x) { return x * n; }), key); viewCounter(); } }, 'Dodaj danie')),
      h('section', { class: 'kcard' }, h('h2', {}, '➕ Pojedynczy produkt'), fsel, fg,
        h('button', { class: 'btn block', onclick: function () {
          var f = WIW.foods[fsel.value], g = num(fg); if (!f || g <= 0) { toast('Wybierz produkt i gramy'); return; }
          addLog(f.name + ' (' + fnum(g) + ' g)', f.v.map(function (x) { return x * g / 100; }), key); viewCounter(); } }, 'Dodaj produkt')),
      h('details', { class: 'kcard' }, h('summary', {}, '➕ Coś innego (wpisz z etykiety)'), own,
        h('button', { class: 'btn block', onclick: function () {
          var name = own[0].value.trim(); if (!name || !num(own[1])) { toast('Wpisz nazwę i kalorie'); return; }
          var v = WIW.nutrients.map(function () { return 0; }); [0, 1, 2, 3, 4].forEach(function (i, j) { v[i] = num(own[j + 1]); });
          addLog(name, v, key); viewCounter(); } }, 'Dodaj')),
      h('details', { class: 'kcard', id: 'goalsBox', open: openGoals ? 'open' : null }, h('summary', {}, '🎯 Moje cele dzienne'), goals),
      h('p', { class: 'muted small' }, 'Wszystkie liczby to szacunki. Cele domyślne to ogólne wartości dla dorosłego, nie indywidualne zalecenia. Własne przepisy dodasz przez „Coś innego”.'));
    if (y) window.scrollTo(0, y);
  }
  WIW.diet = function () { return S.diet; };
  WIW.gf = function () { return !!S.gf; };
  WIW.shopNote = function (t) {
    var r = analyze(t, S.diet);
    if (r.bad.some(function (b) { return b.kind !== 'gluten'; })) return { kind: 'no', text: '⛔ nie dla: ' + D().name };
    if (r.bad.length) return { kind: 'no', text: '🌾 ma gluten' };
    return S.gf && r.maybe.length ? { kind: 'warn', text: '🌾 kup bezglutenowe' } : null;
  };
  WIW.plain = WIW.plain || function (t) { return String(t).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); };

  /* ===== Zamienniki ===== */
  function viewSwaps() {
    put(h('h1', {}, 'Czym to zastąpić?'), h('p', { class: 'muted' }, 'Roślinne zamienniki. Proporcje są orientacyjne.'),
      WIW.swaps.map(function (g) { return h('section', { class: 'kcard' }, h('h2', {}, g[0]), g[1].map(function (x) { return h('p', {}, h('b', {}, x[0] + ': '), x[1]); })); }));
  }
  /* ===== Czy to roślinne? ===== */
  function viewHidden() {
    var ICON = { no: '⛔', maybe: '⚠️', ok: '✅' }, out = h('div', {});
    var inp = h('input', { class: 'inp', type: 'search', placeholder: 'np. żelatyna, E120, cukier', 'aria-label': 'Szukaj składnika' });
    function draw() {
      out.innerHTML = '';
      var q = WIW.plain(inp.value), list = WIW.hidden.filter(function (x) { return !q || WIW.plain(x[0] + ' ' + x[2]).indexOf(q) >= 0; });
      if (!list.length) { add(out, h('p', { class: 'muted' }, 'Nie mam tego na liście. Sprawdź skład w „Czy mogę?”.')); return; }
      add(out, list.map(function (x) { return h('details', { class: 'canrow', open: q ? 'open' : null }, h('summary', {}, ICON[x[1]] + ' ' + x[0]), h('p', {}, x[2])); }));
    }
    inp.addEventListener('input', draw);
    put(h('h1', {}, 'Czy to roślinne?'), h('p', { class: 'muted' }, 'Ukryte składniki. ⛔ nie dla wegan, ⚠️ trzeba sprawdzić, ✅ roślinne.'), inp, out);
    draw();
  }
  /* ===== Karta dla kelnera ===== */
  var cardLang = 'en';
  function viewCard() {
    var veg = S.diet === 'veg', c = WIW.cards.filter(function (x) { return x[0] === cardLang; })[0] || WIW.cards[1], pl = WIW.cards[0];
    put(h('h1', {}, 'Karta dla kelnera'), h('p', { class: 'muted' }, 'Wersja: ' + (veg ? 'wegetariańska' : 'wegańska') + '. Wybierz język i pokaż ekran obsłudze.'),
      h('div', { class: 'chips langs' }, WIW.cards.map(function (x) { return h('button', { class: 'chip' + (x[0] === c[0] ? ' on' : ''), onclick: function () { cardLang = x[0]; viewCard(); } }, x[1] + ' ' + x[2]); })),
      h('section', { class: 'kcard waiter' }, h('p', { lang: c[0] }, c[veg ? 4 : 3]), S.gf ? h('p', { lang: c[0] }, WIW.gluten.card[c[0]]) : null),
      c[0] !== 'pl' ? h('p', { class: 'muted small' }, 'Po polsku: ' + pl[veg ? 4 : 3] + (S.gf ? ' ' + WIW.gluten.card.pl : '')) : null,
      gfSwitch(),
      S.diet === 'raw' || S.diet === 'fruit' ? h('p', { class: 'muted small' }, 'Dla witarian i frutarian to karta wegańska. O surowość dania dopytaj osobno.') : null);
  }
  /* ===== W pobliżu ===== */
  function viewNear() {
    function map(ico, label, query) { return h('a', { class: 'btn block lnk scanbtn', href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query), target: '_blank', rel: 'noopener' }, ico + ' ' + label); }
    var v = (S.diet === 'veg' ? 'wegetariańska' : 'wegańska') + (S.gf ? ' bezglutenowa' : '');
    put(h('h1', {}, 'W pobliżu'), h('p', { class: 'muted' }, 'Otworzą się Mapy Google. Włącz w telefonie lokalizację.'),
      map('🍽️', 'Restauracje', 'restauracja ' + v), map('☕', 'Kawiarnie', 'kawiarnia ' + v), map('🛒', 'Sklepy', S.gf ? 'sklep bezglutenowy' : 'sklep ze zdrową żywnością'), map('🥕', 'Targi i warzywniaki', 'targ warzywny'),
      h('a', { class: 'btn ghost lnk', href: '#/card' }, '📇 Karta dla kelnera'));
  }

  /* ===== Kopia danych ===== */
  function viewBackup() {
    var name = 'kuchnia-kopia-' + new Date().toISOString().slice(0, 10) + '.txt';
    function file() { return new File([WIW.backup.make()], name, { type: 'text/plain' }); }
    function download() {
      var u = URL.createObjectURL(file()), l = h('a', { href: u, download: name });
      document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
      toast('Zapisano w „Pobrane”');
    }
    var canSend = !!(navigator.canShare && window.File && navigator.canShare({ files: [new File(['x'], 'x.txt', { type: 'text/plain' })] }));
    var pick = h('input', { class: 'inp', type: 'file', accept: '.txt,.json,text/plain,application/json' });
    pick.addEventListener('change', function () {
      var f = pick.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        var b = WIW.backup.read(r.result);
        if (!b) { toast('To nie jest kopia z tej aplikacji'); pick.value = ''; return; }
        if (!confirm('Przywrócić kopię z dnia ' + String(b.date).slice(0, 10) + '? Zastąpi to, co jest teraz w aplikacji.')) { pick.value = ''; return; }
        try { WIW.backup.restore(b); } catch (e) { toast('Nie udało się zapisać'); return; }
        location.hash = ''; location.reload();
      };
      r.readAsText(f);
    });
    put(h('h1', {}, 'Kopia moich danych'), h('p', { class: 'muted' }, 'Zapisane produkty, ulubione, własne przepisy, licznik, plan i zakupy są tylko w tym telefonie. Zrób kopię, żeby ich nie stracić.'),
      h('section', { class: 'kcard' }, h('h2', {}, '1. Zrób kopię'),
        h('button', { class: 'btn block', onclick: download }, '💾 Zapisz plik w telefonie'),
        canSend ? h('button', { class: 'btn block', onclick: function () { navigator.share({ files: [file()], title: 'Kopia danych Kuchnia' }).catch(function () {}); } }, '📤 Wyślij (np. na e-mail lub dysk)') : null),
      h('section', { class: 'kcard' }, h('h2', {}, '2. Przywróć z kopii'), h('p', {}, 'Na nowym telefonie wybierz zapisany plik:'), pick));
  }

  /* ===== Bez glutenu ===== */
  function viewGluten() {
    put(h('h1', {}, '🌾 Bez glutenu'), h('p', { class: 'muted' }, 'Dla osób, które jedzą roślinnie i bez glutenu.'), gfSwitch(),
      S.gf ? h('p', {}, 'Włączone: przepisy pokazują zamienniki, a skaner, lista zakupów i karta dla kelnera uwzględniają gluten.') : h('p', {}, 'Włącz przełącznik, a apka zacznie pilnować glutenu w przepisach, skanerze, zakupach i karcie dla kelnera.'),
      WIW.gluten.info.map(function (g) { return h('section', { class: 'kcard' }, h('h2', {}, g[0]), h('ul', {}, g[1].map(function (t) { return h('li', {}, t); }))); }),
      h('button', { class: 'btn block', onclick: scanCode }, '🔍 Sprawdź produkt w sklepie'),
      h('a', { class: 'btn ghost lnk', href: 'https://anitka8.github.io/bezglutenowa-aldona/', target: '_blank', rel: 'noopener' }, '👩‍🍳 Przepisy Bezglutenowej Aldony (nie wszystkie roślinne)'));
  }

  /* ===== Router ===== */
  var TAB = { '': 'home', home: 'home', plan: 'plan', fridge: 'recipes', add: 'recipes', recipes: 'recipes', recipe: 'recipes', counter: 'counter', shop: 'shop', check: 'check', products: 'check', health: 'check', plu: 'check', labels: 'check', signs: 'check', eggs: 'check', season: 'home', days: 'home', swaps: 'know', hidden: 'know', card: 'know', near: 'home', backup: 'home', gluten: 'know', know: 'know', top: 'know', daily: 'know', duos: 'know', cooking: 'know', diab: 'know', gi: 'know', store: 'know' };
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var v = p[0];
    Array.prototype.forEach.call(document.querySelectorAll('#tabs a'), function (a) { a.classList.toggle('on', a.getAttribute('data-t') === TAB[v]); });
    ({ '': viewChoose, home: viewHome, recipes: viewRecipes, recipe: function () { viewRecipe(p[1]); }, plan: viewPlan, fridge: viewFridge, add: viewAdd, shop: viewShop, counter: viewCounter, check: viewCheck, know: viewKnow, products: viewProducts, health: viewHealth, plu: viewPlu, labels: viewLabels, signs: viewSigns, season: viewSeason, eggs: viewEggs, days: viewDays, swaps: viewSwaps, hidden: viewHidden, card: viewCard, near: viewNear, backup: viewBackup, gluten: viewGluten, top: function () { WIW.nutri.top(p[1]); }, daily: WIW.nutri.daily, duos: WIW.nutri.duos, cooking: WIW.nutri.cooking, diab: WIW.care.diab, gi: WIW.care.gi, store: WIW.care.store }[v] || viewChoose)();
  }
  var sw = document.getElementById('sw');
  Object.keys(WIW.diets).forEach(function (k) {
    sw.appendChild(h('button', { 'data-diet': k, title: WIW.diets[k].name, onclick: function () { setDiet(k); } }, h('span', {}, WIW.diets[k].ico), h('em', {}, ' ' + WIW.diets[k].name)));
  });
  window.addEventListener('hashchange', route);
  var mb = document.getElementById('modeBtn');
  if (mb) mb.onclick = function () { S.mode = S.mode === 'dark' ? 'light' : 'dark'; save(); applyDiet(); };
  applyDiet(); route();
  function loadAlerts() { WIW.alerts.load(function () { var v = location.hash.replace(/^#\/?/, ''); if (v === '' || v === 'health') route(); }); }
  if (location.protocol.indexOf('http') === 0) { loadAlerts(); document.addEventListener('visibilitychange', function () { if (!document.hidden) loadAlerts(); }); }
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
