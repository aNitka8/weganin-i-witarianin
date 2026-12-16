/* Kod kreskowy: aparat odczytuje numer, a skład i alergeny pochodzą z bazy Open Food Facts.
   Czytnik: @zxing/browser (pobierany przy pierwszym użyciu). Do bazy wysyłany jest tylko numer kodu. */
window.WIW = window.WIW || {};
(function () {
  var LIB = 'https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js';
  var SRI = 'sha384-ylLhng89kD62+PVK1cjm4rAYg69zDlGrbbSfAE2Eb8Xqf8RoAQCMcRoUXZh7pAPC';
  var API = 'https://world.openfoodfacts.org/api/v2/product/';
  var FIELDS = '?fields=product_name,product_name_pl,brands,ingredients_text_pl,ingredients_text,allergens_tags,traces_tags,labels_tags,nutriments,serving_quantity,additives_tags,nova_group,nutriscore_grade,nutrient_levels,ingredients_analysis_tags,categories_tags';
  var close = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function loadLib() {
    if (window.ZXingBrowser) return Promise.resolve();
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = LIB; s.integrity = SRI; s.crossOrigin = 'anonymous';
      s.onload = ok; s.onerror = function () { s.remove(); no(new Error('lib')); };
      document.head.appendChild(s);
    });
  }

  /* dokłada ocenę glutenu; zielony tylko z oznaczeniem „bez glutenu” w bazie */
  function gluten(p, res, out, dietNo, name) {
    var has = function (list, tag) { return (list || []).indexOf(tag) >= 0; };
    var yes = has(p.allergens_tags, 'en:gluten') || res.bad.some(function (b) { return b.kind === 'gluten'; });
    if (yes) { out.kind = 'no'; out.msg = '⛔ Ma gluten' + (dietNo ? ' i nie dla diety: ' + name : ''); return; }
    if (dietNo) { out.kind = 'no'; out.msg = '⛔ Nie dla diety: ' + name; return; }
    if (has(p.traces_tags, 'en:gluten')) { out.kind = 'warn'; out.msg = '⚠️ Może zawierać ślady glutenu'; }
    else if (!has(p.labels_tags, 'en:no-gluten')) { out.kind = 'warn'; out.msg = '⚠️ Baza nie potwierdza, że jest bez glutenu. Szukaj przekreślonego kłosa.'; }
  }

  /* ocena produktu dla diety; zielony tylko przy oznaczeniu w bazie */
  WIW.judge = function (p, analyze) {
    var has = function (list, tag) { return (list || []).indexOf(tag) >= 0; };
    var diet = WIW.diet(), veg = diet === 'veg', name = WIW.diets[diet].name;
    var pl = (p.ingredients_text_pl || '').trim(), any = pl || (p.ingredients_text || '').trim();
    var res = any ? analyze(any.replace(/_/g, '')) : { bad: [], maybe: [] };
    var tag = veg ? 'vegetarian' : 'vegan';
    var labelled = has(p.labels_tags, 'en:' + tag) || has(p.ingredients_analysis_tags, 'en:' + tag);
    var animal = (veg ? ['fish', 'crustaceans', 'molluscs'] : ['milk', 'eggs', 'fish', 'crustaceans', 'molluscs']).some(function (a) { return has(p.allergens_tags, 'en:' + a); });
    var out = { text: any, bad: res.bad, maybe: res.maybe };
    if (animal || has(p.ingredients_analysis_tags, 'en:non-' + tag) || res.bad.length) { out.kind = 'no'; out.msg = '⛔ Nie dla diety: ' + name; }
    else if (!any) { out.kind = 'warn'; out.msg = '⚠️ Baza nie ma składu. Przeczytaj etykietę aparatem.'; }
    else if (labelled && diet !== 'raw' && diet !== 'fruit') { out.kind = 'ok'; out.msg = '✅ Pasuje według bazy. Zerknij na etykietę.'; }
    else if (!pl) { out.kind = 'warn'; out.msg = '⚠️ Skład w bazie jest w obcym języku. Sprawdź etykietę.'; }
    else { out.kind = 'warn'; out.msg = '⚠️ Nie widzę nic zakazanego, ale baza tego nie potwierdza. Sprawdź etykietę.'; }
    if (WIW.gf && WIW.gf()) gluten(p, res, out, animal || has(p.ingredients_analysis_tags, 'en:non-' + tag) || res.bad.some(function (b) { return b.kind !== 'gluten'; }), name);
    return out;
  };

  /* analyze: z zakładki „Ma gluten?”; label(): przejście do czytania etykiety */
  WIW.barcode = function (analyze, label, closed, extra) {
    if (close) return;
    var box = el('div', 'scan'), video = el('video'), shade = el('div', 'scan-frame bars'), canvas = document.createElement('canvas');
    var top = el('div', 'scan-top', 'Ustaw kod kreskowy w ramce'), panel = el('div', 'scan-panel');
    var verdict = el('div', 'scan-verdict wait', 'Włączam aparat…'), info = el('div', 'scan-found');
    var manual = el('div', 'addrow'), inp = el('input', 'inp'), go = el('button', 'btn', 'Sprawdź');
    inp.type = 'text'; inp.inputMode = 'numeric'; inp.placeholder = 'lub wpisz numer kodu'; manual.append(inp, go);
    var again = el('button', 'btn ghost', '↺ Następny produkt'), x = el('button', 'btn ghost', '✕ Zamknij');
    var row = el('div', 'row'); row.append(again, x);
    video.muted = true; video.autoplay = true; video.setAttribute('playsinline', '');
    panel.append(verdict, info, manual, row); box.append(video, shade, top, panel); document.body.appendChild(box);

    var stream = null, reader = null, alive = true, busy = false, timer = null, req = 0;
    function paint(kind, msg) { verdict.className = 'scan-verdict ' + kind; verdict.textContent = msg; }
    function stop() {
      alive = false; close = null; clearTimeout(timer);
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      box.remove(); window.removeEventListener('hashchange', stop);
    }
    close = stop; x.onclick = function () { stop(); if (closed) closed(); }; window.addEventListener('hashchange', stop);
    panel.prepend(WIW.scanSwitch('code', stop, label));
    again.onclick = function () { req++; busy = false; info.textContent = ''; inp.value = ''; paint('wait', 'Szukam kodu…'); };
    go.onclick = function () { var c = inp.value.replace(/\D/g, ''); if (c.length < 8) { paint('warn', 'Wpisz cały numer (8–13 cyfr).'); return; } lookup(c); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') go.onclick(); };

    /* Twoja wcześniejsza decyzja i przyciski zapisu; nie zmienia oceny z bazy */
    function mine_(code, name, kind) {
      var box = el('div', 'scan-mine'), note = el('p', 'f-bad'), nm = el('input', 'inp'), r = el('div', 'scan-save');
      var yes = el('button', 'btn ghost', '👍 Mogę jeść'), no = el('button', 'btn ghost', '👎 Nie kupuję');
      function show() {
        var s = WIW.products.get(code);
        note.textContent = s ? 'Masz zapisane (' + s.d + '): ' + (s.ok ? '👍 mogę jeść' : '👎 nie kupuję') : 'Zapisz na swojej liście:';
        if (s) nm.value = s.name;
        yes.classList.toggle('on', !!s && s.ok); no.classList.toggle('on', !!s && !s.ok);
      }
      function put(ok) {
        if (ok && kind === 'no' && !window.confirm('Ten produkt nie pasuje do Twojej diety. Na pewno zapisać jako „mogę jeść”?')) return;
        if (!WIW.products.save(code, nm.value.trim(), ok)) { note.textContent = 'Nie udało się zapisać w tym telefonie.'; return; }
        show();
      }
      nm.type = 'text'; nm.placeholder = 'nazwa produktu'; nm.value = name || '';
      yes.onclick = function () { put(true); }; no.onclick = function () { put(false); };
      r.append(yes, no); box.append(note, nm, r); show(); info.prepend(box);
    }

    function lookup(code) {
      var mine = ++req; busy = true; info.textContent = ''; paint('wait', 'Sprawdzam ' + code + '…');
      if (navigator.vibrate) navigator.vibrate(80);
      fetch(API + encodeURIComponent(code) + '.json' + FIELDS).then(function (r) {
        if (r.status === 404) return { status: 0 };
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function (d) {
        if (!alive || mine !== req) return;
        if (!d.product || d.status === 0) { paint('warn', 'Tego produktu nie ma w bazie.'); info.appendChild(el('p', '', 'Kod ' + code + '. Dotknij „Czytaj skład” i przeczytaj etykietę aparatem.')); mine_(code, '', 'warn'); return; }
        var p = d.product, j = WIW.judge(p, analyze);
        paint(j.kind, j.msg);
        info.appendChild(el('p', 'f-bad', (p.product_name_pl || p.product_name || 'Produkt bez nazwy') + (p.brands ? ' · ' + p.brands : '')));
        j.bad.slice(0, 5).forEach(function (i) { info.appendChild(el('p', '', '⛔ ' + i.why + ': „' + i.item.slice(0, 60) + '”')); });
        info.appendChild(WIW.healthBox(p));
        if (j.text) info.appendChild(el('p', 'f-text', 'Skład: ' + j.text.replace(/_/g, '')));
        info.appendChild(el('p', 'f-text', 'Dane: Open Food Facts (baza tworzona przez użytkowników, może mieć błędy). Kod ' + code + '.'));
        mine_(code, p.product_name_pl || p.product_name, j.kind);
        if (extra) { info.prepend(extra(p, code, j.kind)); info.parentNode.scrollTop = 0; }
      }).catch(function () {
        if (alive && mine === req) { paint('warn', 'Nie mogę połączyć się z bazą. Sprawdź internet i dotknij „Następny produkt”.'); mine_(code, '', 'warn'); }
      });
    }

    /* czyta tylko to, co widać w ramce */
    function tick() {
      if (!alive) return;
      if (!busy && video.videoWidth) {
        var v = video.getBoundingClientRect(), f = shade.getBoundingClientRect();
        var k = Math.max(v.width / video.videoWidth, v.height / video.videoHeight);
        var sx = (f.left - v.left - (v.width - video.videoWidth * k) / 2) / k, sy = (f.top - v.top - (v.height - video.videoHeight * k) / 2) / k;
        canvas.width = Math.round(f.width / k); canvas.height = Math.round(f.height / k);
        canvas.getContext('2d', { willReadFrequently: true }).drawImage(video, sx, sy, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
        try {
          var code = reader.decodeFromCanvas(canvas).getText();
          if (/^\d{8,14}$/.test(code)) lookup(code);
        } catch (e) { /* w tej klatce nie ma kodu */ }
      }
      timer = setTimeout(tick, 200);
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { paint('warn', 'Ta przeglądarka nie pozwala użyć aparatu. Wpisz numer spod kodu.'); return; }
    navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) {
      if (!alive) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      stream = s; video.srcObject = s; video.play().catch(function () {});
      loadLib().then(function () {
        if (!alive) return;
        reader = new window.ZXingBrowser.BrowserMultiFormatOneDReader();
        if (!busy) paint('wait', 'Szukam kodu…');
        tick();
      }).catch(function () { if (alive) paint('warn', 'Nie udało się pobrać czytnika. Sprawdź internet albo wpisz numer.'); });
    }).catch(function () { paint('warn', 'Brak dostępu do aparatu. Zezwól na aparat albo wpisz numer spod kodu.'); });
  };
})();
