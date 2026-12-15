/* Weganin i witarianin – logika aplikacji */
(function () {
  'use strict';
  var KEY = 'wiw-v1';
  var S = { diet: 'vegan', shop: [], fav: [], q: '', cat: 'Wszystkie' };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in saved) S[k] = saved[k]; } catch (e) {}
  if (!WIW.diets[S.diet]) S.diet = 'vegan';
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ diet: S.diet, shop: S.shop, fav: S.fav })); } catch (e) {} }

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
  function recipes() { return WIW.recipes.filter(function (r) { return r.diet === S.diet; }); }

  function setDiet(d) {
    S.diet = d; S.cat = 'Wszystkie'; S.q = ''; save(); applyDiet(); if (location.hash.replace(/^#\/?/, '') === '') go('#/home'); else route();
  }
  function applyDiet() {
    document.documentElement.setAttribute('data-diet', S.diet);
    Array.prototype.forEach.call(document.querySelectorAll('#sw button'), function (b) { b.classList.toggle('on', b.getAttribute('data-diet') === S.diet); });
  }

  /* ===== Wybór: Weganin / Witarianin ===== */
  function pickPhoto(diet) {
    var id = { vegan: 'v6', raw: 'r2' }[diet];
    return (id && WIW.imgs && WIW.imgs[id]) ? 'img/' + id + '.jpg' : null;
  }
  function choice(diet) {
    var d = WIW.diets[diet], ph = pickPhoto(diet), n = WIW.recipes.filter(function (r) { return r.diet === diet; }).length;
    return h('button', { class: 'choice ' + diet, onclick: function () { S.diet = diet; S.cat = 'Wszystkie'; S.q = ''; save(); applyDiet(); go('#/home'); } },
      ph ? h('span', { class: 'cphoto', style: 'background-image:url(' + ph + ')' }) : null,
      h('span', { class: 'cshade' }),
      h('span', { class: 'ctext' }, h('span', { class: 'cico' }, d.ico), h('b', {}, d.name), h('small', {}, d.lead), h('em', {}, n + ' przepisów  →')));
  }
  function viewChoose() {
    put(h('h1', { class: 'center' }, 'Co dziś jemy?'), h('p', { class: 'muted center' }, 'Wybierz swoją drogę:'),
      h('div', { class: 'choices' }, choice('vegan'), choice('raw'), choice('veg'), choice('fruit')),
      h('p', { class: 'foot' }, 'Weganin i witarianin · Anita Uchnast-Klimczyk · Porady mają charakter ogólny i nie zastępują lekarza ani dietetyka.'));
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
        quick('🔍', 'Czy mogę to zjeść?', 'Sprawdź składniki', '#/check'),
        quick('💡', 'Wiedza', 'Zasady i porady', '#/know')),
      h('button', { class: 'btn ghost block', onclick: function () { go('#/'); } }, '↩ Zmień dietę'),
      h('p', { class: 'foot' }, 'Weganin i witarianin · Anita Uchnast-Klimczyk · Porady mają charakter ogólny i nie zastępują lekarza ani dietetyka.'));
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
      h('button', { class: 'btn ghost', onclick: function () { var l = recipes(); go('#/recipe/' + l[Math.floor(Math.random() * l.length)].id); } }, '🎲 Wylosuj przepis'), chips, box);
    draw();
  }
  function viewRecipe(id) {
    var r = WIW.recipes.filter(function (x) { return x.id === id; })[0];
    if (!r) return go('#/recipes');
    if (r.diet !== S.diet) { S.diet = r.diet; save(); applyDiet(); }
    var fav = S.fav.indexOf(r.id) >= 0;
    var favBtn = h('button', { class: 'btn ghost', onclick: function () {
      var i = S.fav.indexOf(r.id); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(r.id); save(); viewRecipe(id);
    } }, fav ? '★ W ulubionych' : '☆ Dodaj do ulubionych');
    put(
      h('a', { class: 'back', href: '#/recipes' }, '← Wszystkie przepisy'),
      photo(r),
      h('div', { class: 'rhead' }, h('span', { class: 'rbig' }, r.ico), h('div', {}, h('h1', {}, r.title), h('small', {}, r.cat + ' · ' + r.time + ' min · ' + r.serv + ' por.'))),
      h('h2', {}, 'Składniki'),
      h('ul', { class: 'ing' }, r.ing.map(function (i) { return h('li', {}, i); })),
      h('button', { class: 'btn', onclick: function () {
        var n = 0; r.ing.forEach(function (i) { if (!S.shop.some(function (x) { return x.t === i; })) { S.shop.push({ t: i, done: false }); n++; } });
        save(); toast(n ? 'Dodano do zakupów: ' + n : 'Wszystko już jest na liście');
      } }, '🛒 Dodaj składniki do zakupów'),
      h('h2', {}, 'Przygotowanie'),
      h('ol', { class: 'steps' }, r.steps.map(function (s) { return h('li', {}, s); })),
      favBtn);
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
      h('p', { class: 'foot' }, 'To ogólne informacje, nie porada medyczna. Przy chorobach, ciąży lub dzieciach porozmawiaj z lekarzem lub dietetykiem.'));
  }

  /* ===== Router ===== */
  var TAB = { '': 'home', home: 'home', recipes: 'recipes', recipe: 'recipes', shop: 'shop', check: 'check', know: 'know' };
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var v = p[0];
    Array.prototype.forEach.call(document.querySelectorAll('#tabs a'), function (a) { a.classList.toggle('on', a.getAttribute('data-t') === TAB[v]); });
    ({ '': viewChoose, home: viewHome, recipes: viewRecipes, recipe: function () { viewRecipe(p[1]); }, shop: viewShop, check: viewCheck, know: viewKnow }[v] || viewChoose)();
  }
  var sw = document.getElementById('sw');
  Object.keys(WIW.diets).forEach(function (k) {
    sw.appendChild(h('button', { 'data-diet': k, title: WIW.diets[k].name, onclick: function () { setDiet(k); } }, h('span', {}, WIW.diets[k].ico), h('em', {}, ' ' + WIW.diets[k].name)));
  });
  window.addEventListener('hashchange', route);
  applyDiet(); route();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
