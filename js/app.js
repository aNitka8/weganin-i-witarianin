/* Kuchnia Home Projekt – logika aplikacji */
(function () {
  'use strict';
  var KEY = 'wiw-v1';
  var S = { diet: 'vegan', shop: [], fav: [], mine: [], plan: {}, log: {}, goals: {}, mode: 'light', q: '', cat: 'Wszystkie' };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in saved) S[k] = saved[k]; } catch (e) {}
  if (!WIW.diets[S.diet]) S.diet = 'vegan';
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ diet: S.diet, shop: S.shop, fav: S.fav, mine: S.mine, plan: S.plan, log: S.log, goals: S.goals, mode: S.mode })); } catch (e) {} }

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
      h('div', { class: 'disc' }, h('p', {}, h('b', {}, '💡 Dobrze wiedzieć: '), 'wartości kalorii, białka i witamin w aplikacji są orientacyjne, więc warto je samodzielnie sprawdzać. W sprawach zdrowotnych pomocny będzie ', front ? [h('b', {}, 'S'), 'zaman, ', h('b', {}, 'W'), 'iedźma lub ', h('b', {}, 'A'), 'strolog.'] : 'lekarz lub dietetyk.')),
      h('p', { class: 'tagline' }, '🌍 OTWÓRZ SIĘ NA NOWE SMAKI!'),
      h('p', { class: 'sign' }, 'stworzone przez: aNitka ;)'));
  }
  function viewChoose() {
    put(h('h1', { class: 'center' }, 'Co dziś jemy?'), h('p', { class: 'muted center' }, 'Wybierz swoją drogę:'),
      h('div', { class: 'choices' }, choice('vegan'), choice('raw'), choice('veg'), choice('fruit')),
      h('a', { class: 'btn block lnk', href: '#/counter' }, '🧮 Licznik kalorii i witamin'),
      installCard(),
      disclaimer(true));
  }

  /* ===== Start wybranej diety ===== */
  function viewHome() {
    var d = D(), list = recipes();
    var day = list[Math.floor(Date.now() / 864e5) % list.length];
    put(
      h('div', { class: 'hero' }, h('div', { class: 'big' }, d.ico), h('h1', {}, d.name), h('p', {}, d.lead)),
      h('h2', {}, 'Przepis na dziś'),
      recipeCard(day),
      h('div', { class: 'quick' },
        quick('📖', 'Przepisy', list.length + ' do wyboru', '#/recipes'),
        quick('🛒', 'Zakupy', shopLeft() + ' do kupienia', '#/shop'),
        quick('🧮', 'Licznik', 'Kalorie i witaminy', '#/counter'),
        quick('📅', 'Plan', 'Tydzień posiłków', '#/plan'),
        quick('🔍', 'Czy mogę to zjeść?', 'Sprawdź składniki', '#/check'),
        quick('💡', 'Wiedza', 'Zasady i porady', '#/know')),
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
      h('span', { class: 'rbody' }, h('b', {}, r.title), h('small', {}, r.cat + ' · ' + r.time + ' min · ' + r.serv + ' por.')),
      fav ? h('span', { class: 'rfav' }, '★') : null);
  }
  function viewRecipes() {
    var cats = ['Wszystkie', 'Ulubione'];
    recipes().forEach(function (r) { if (cats.indexOf(r.cat) < 0) cats.push(r.cat); });
    var box = h('div', { class: 'rlist' });
    function draw() {
      var q = S.q.trim().toLowerCase();
      var out = recipes().filter(function (r) {
        if (S.cat === 'Ulubione' && S.fav.indexOf(r.id) < 0) return false;
        if (S.cat !== 'Wszystkie' && S.cat !== 'Ulubione' && r.cat !== S.cat) return false;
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
      pp ? h('details', { class: 'vit' }, h('summary', {}, '🔬 Witaminy i minerały (na porcję)'), WIW.groups.map(function (gr) { return [h('h4', {}, gr[0]), h('ul', {}, gr[1].map(function (i) { var x = WIW.nutrients[i]; return h('li', {}, x[0] + ': ' + fnum(pp[i]) + ' ' + x[1] + (x[2] ? ' (' + Math.round(pp[i] / x[2] * 100) + '% dnia)' : '')); }))]; }), h('small', {}, WIW.microNote)) : null,
      pp ? h('button', { class: 'btn block', onclick: function () { addLog(r.title + ' (1 porcja)', pp); toast('Dodano do licznika na dziś'); } }, '🍽️ Zjadłam 1 porcję – dodaj do licznika') : null,
      al.length ? h('p', { class: 'alerg' }, '⚠️ Może zawierać: ' + al.join(', ')) : null,
      vitsOf(r).length ? h('p', { class: 'vit' }, h('b', {}, '🔬 Bogate źródło (orientacyjnie): '), vitsOf(r).join(', '), h('small', {}, ' · wartości szacunkowe, sprawdzaj samodzielnie')) : null,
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

  /* ===== Zakupy ===== */
  function viewShop() {
    var inp = h('input', { class: 'inp', placeholder: 'Dopisz produkt…', onkeydown: function (e) { if (e.key === 'Enter') addIt(); } });
    function addIt() { var t = inp.value.trim(); if (!t) return; S.shop.push({ t: t, done: false }); save(); viewShop(); }
    var list = h('ul', { class: 'shop' });
    S.shop.forEach(function (x, i) {
      list.appendChild(h('li', { class: x.done ? 'done' : '' },
        h('label', {}, h('input', { type: 'checkbox', checked: x.done ? 'checked' : null, onchange: function () { x.done = !x.done; save(); viewShop(); } }), h('span', {}, x.t)),
        h('button', { class: 'x', 'aria-label': 'Usuń', onclick: function () { S.shop.splice(i, 1); save(); viewShop(); } }, '✕')));
    });
    put(h('h1', {}, 'Lista zakupów'),
      h('div', { class: 'addrow' }, inp, h('button', { class: 'btn', onclick: addIt }, 'Dodaj')),
      S.shop.length ? list : h('p', { class: 'muted' }, 'Lista jest pusta. Dodaj produkt albo otwórz przepis i kliknij „Dodaj składniki do zakupów”.'),
      S.shop.length ? h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: function () { S.shop = S.shop.filter(function (x) { return !x.done; }); save(); viewShop(); } }, 'Usuń kupione'),
        h('button', { class: 'btn ghost', onclick: function () { if (confirm('Wyczyścić całą listę?')) { S.shop = []; save(); viewShop(); } } }, 'Wyczyść wszystko')) : null);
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
    return { n: items.length, bad: bad };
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
      if (!r.bad.length) {
        add(out, h('div', { class: 'verdict ok' }, '✅ Nie znalazłam niczego zakazanego.'),
          h('p', { class: 'muted' }, 'To szybka kontrola po słowach. Zawsze sprawdź też całą etykietę (np. „ślady mleka”, aromaty, E-dodatki).'));
        return;
      }
      add(out, h('div', { class: 'verdict no' }, '⚠️ To raczej nie dla: ' + D().name));
      if (animal.length) add(out, h('h3', {}, 'Składniki odzwierzęce'), h('ul', { class: 'bad' }, animal.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      if (cooked.length) add(out, h('h3', {}, 'Obrobione cieplnie lub przetworzone'), h('ul', { class: 'bad' }, cooked.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      if (notfruit.length) add(out, h('h3', {}, 'To nie owoc, orzech ani nasiono'), h('ul', { class: 'bad' }, notfruit.map(function (b) { return h('li', {}, h('b', {}, b.item), ' – ' + b.why); })));
      add(out, h('p', { class: 'muted' }, 'To szybka kontrola po słowach, nie 100% pewność. Przy wątpliwościach sprawdź etykietę.'));
    }
    put(h('h1', {}, 'Czy mogę to zjeść?'), h('p', { class: 'muted' }, 'Sprawdzam dla: ' + D().ico + ' ' + D().name + '. Zmienisz to przyciskiem u góry.'),
      ta, h('button', { class: 'btn block', onclick: run }, '🔍 Sprawdź'), out);
  }

  /* ===== Wiedza ===== */
  function viewKnow() {
    put(h('h1', {}, 'Wiedza: ' + D().name),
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
      f.title, f.cat, f.time, f.serv, f.ing, f.steps,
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
    var rsel = h('select', { class: 'inp' }, h('option', { value: '' }, 'Wybierz przepis…'), WIW.recipes.slice().sort(function (x, y) { return x.title.localeCompare(y.title, 'pl'); }).map(function (r) { return h('option', { value: r.id }, r.title); }));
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
      h('section', { class: 'kcard' }, [0, 1, 2, 4, 3].map(bar)),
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

  /* ===== Router ===== */
  var TAB = { '': 'home', home: 'home', plan: 'plan', fridge: 'recipes', add: 'recipes', recipes: 'recipes', recipe: 'recipes', counter: 'counter', shop: 'shop', check: 'check', know: 'know' };
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var v = p[0];
    Array.prototype.forEach.call(document.querySelectorAll('#tabs a'), function (a) { a.classList.toggle('on', a.getAttribute('data-t') === TAB[v]); });
    ({ '': viewChoose, home: viewHome, recipes: viewRecipes, recipe: function () { viewRecipe(p[1]); }, plan: viewPlan, fridge: viewFridge, add: viewAdd, shop: viewShop, counter: viewCounter, check: viewCheck, know: viewKnow }[v] || viewChoose)();
  }
  var sw = document.getElementById('sw');
  Object.keys(WIW.diets).forEach(function (k) {
    sw.appendChild(h('button', { 'data-diet': k, title: WIW.diets[k].name, onclick: function () { setDiet(k); } }, h('span', {}, WIW.diets[k].ico), h('em', {}, ' ' + WIW.diets[k].name)));
  });
  window.addEventListener('hashchange', route);
  var mb = document.getElementById('modeBtn');
  if (mb) mb.onclick = function () { S.mode = S.mode === 'dark' ? 'light' : 'dark'; save(); applyDiet(); };
  applyDiet(); route();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
