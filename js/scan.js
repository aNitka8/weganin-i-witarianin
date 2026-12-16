/* Czytanie składu aparatem na żywo. Obraz nie opuszcza telefonu i nie jest zapisywany.
   Czytnik tekstu: Tesseract.js (pobierany przy pierwszym użyciu, potrzebny internet). */
window.WIW = window.WIW || {};
(function () {
  var LIB = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var SRI = 'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F';
  var workerPromise = null, close = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function loadLib() {
    if (window.Tesseract) return Promise.resolve();
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = LIB; s.integrity = SRI; s.crossOrigin = 'anonymous';
      s.onload = ok; s.onerror = function () { s.remove(); no(new Error('lib')); };
      document.head.appendChild(s);
    });
  }
  function getWorker() {
    if (!workerPromise) workerPromise = loadLib().then(function () { return window.Tesseract.createWorker('pol', 1); })
      .then(function (w) { return w.setParameters({ tessedit_pageseg_mode: '6' }).then(function () { return w; }); })
      .catch(function (e) { workerPromise = null; throw e; });
    return workerPromise;
  }

  /* wycina z obrazu dokładnie to, co widać w ramce, i poprawia kontrast */
  function grab(video, frame, canvas) {
    var v = video.getBoundingClientRect(), f = frame.getBoundingClientRect();
    var k = Math.max(v.width / video.videoWidth, v.height / video.videoHeight);
    var ox = (v.width - video.videoWidth * k) / 2, oy = (v.height - video.videoHeight * k) / 2;
    var sx = (f.left - v.left - ox) / k, sy = (f.top - v.top - oy) / k, sw = f.width / k, sh = f.height / k;
    var scale = Math.min(2.5, Math.max(1, 1200 / sw));
    canvas.width = Math.round(sw * scale); canvas.height = Math.round(sh * scale);
    var c = canvas.getContext('2d', { willReadFrequently: true });
    c.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    var img = c.getImageData(0, 0, canvas.width, canvas.height), d = img.data, i, g, sum = 0;
    for (i = 0; i < d.length; i += 4) { g = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; d[i] = g; sum += g; }
    var mean = sum / (d.length / 4), dark = mean < 100; // jasne litery na ciemnym opakowaniu odwracamy
    for (i = 0; i < d.length; i += 4) { g = (d[i] - mean) * 1.4 + (dark ? 255 - mean : mean); if (dark) g = 255 - ((d[i] - mean) * 1.4 + mean); g = g < 0 ? 0 : g > 255 ? 255 : g; d[i] = d[i + 1] = d[i + 2] = g; }
    c.putImageData(img, 0, 0);
  }

  WIW.clean = function (text) { return text.replace(/-\s*\n\s*/g, '').replace(/\s*\n\s*/g, ' ').trim(); };

  /* analyze(text) -> {bad:[{item,why}], maybe:[...]}; done(tekst) po zamknięciu przyciskiem „Pokaż wynik” */
  /* przełącznik na dole skanera; other() otwiera drugi tryb */
  WIW.scanSwitch = function (mode, stop, other) {
    var sw = el('div', 'scan-switch');
    [['code', '▥ Kod kreskowy'], ['text', '📷 Czytaj skład']].forEach(function (m) {
      var b = el('button', m[0] === mode ? 'on' : '', m[1]);
      b.onclick = function () { if (m[0] !== mode) { stop(); other(); } };
      sw.appendChild(b);
    });
    return sw;
  };

  WIW.scan = function (analyze, done, swap) {
    if (close) return;
    var box = el('div', 'scan'), video = el('video'), shade = el('div', 'scan-frame'), canvas = document.createElement('canvas');
    var top = el('div', 'scan-top', 'Skieruj ramkę na skład produktu'), panel = el('div', 'scan-panel');
    var verdict = el('div', 'scan-verdict wait', 'Włączam aparat…'), found = el('div', 'scan-found');
    var again = el('button', 'btn ghost', '↺ Następny produkt'), show = el('button', 'btn', 'Pokaż odczytany tekst'), x = el('button', 'btn ghost', '✕ Zamknij');
    var row = el('div', 'row'); row.append(again, show, x);
    video.muted = true; video.autoplay = true; video.setAttribute('playsinline', '');
    panel.append(verdict, found, row); box.append(video, shade, top, panel); document.body.appendChild(box);

    var stream = null, alive = true, bad = {}, maybe = {}, best = { text: '', score: 0 }, reads = 0, gen = 0;
    function reset() { bad = {}; maybe = {}; best = { text: '', score: 0 }; reads = 0; gen++; paint('wait', 'Czytam…'); }
    function paint(kind, msg) {
      verdict.className = 'scan-verdict ' + kind; verdict.textContent = msg; found.textContent = '';
      var b = Object.keys(bad), m = Object.keys(maybe);
      b.slice(0, 5).forEach(function (k) { found.appendChild(el('p', 'f-bad', '⛔ ' + bad[k] + ': „' + k + '”')); });
      if (!b.length) m.slice(0, 4).forEach(function (k) { found.appendChild(el('p', '', '⚠️ „' + k + '” – ' + maybe[k])); });
    }
    function short(s) { return s.length > 45 ? s.slice(0, 45) + '…' : s; }
    function stop() {
      alive = false; close = null;
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      box.remove(); window.removeEventListener('hashchange', stop);
    }
    close = stop;
    if (swap) panel.prepend(WIW.scanSwitch('text', stop, swap));
    x.onclick = stop; again.onclick = reset;
    show.onclick = function () { var t = best.text; stop(); done(t); };
    window.addEventListener('hashchange', stop);

    function read(worker) {
      if (!alive) return;
      if (video.readyState < 2 || !video.videoWidth) return setTimeout(function () { read(worker); }, 200);
      var mine = gen;
      grab(video, shade, canvas);
      worker.recognize(canvas).then(function (r) {
        if (!alive) return;
        if (mine === gen) {
          var text = WIW.clean(r.data.text || ''), conf = r.data.confidence || 0, words = (text.match(/[a-ząćęłńóśźż]{3,}/gi) || []).length;
          if (words >= 2 && conf >= 40) {
            reads++;
            var res = analyze(text);
            res.bad.forEach(function (i) { bad[short(i.item)] = i.why; });
            res.maybe.forEach(function (i) { maybe[short(i.item)] = i.why; });
            if (conf * words > best.score) best = { text: text, score: conf * words };
          }
          if (Object.keys(bad).length) { paint('no', '⛔ NIE DLA TWOJEJ DIETY'); if (navigator.vibrate && !box.dataset.buzz) { navigator.vibrate(200); box.dataset.buzz = '1'; } }
          else if (conf < 55 || words < 3) paint('wait', reads ? 'Trzymaj prosto i nieruchomo…' : 'Nie mogę odczytać. Bliżej, więcej światła.');
          else if (Object.keys(maybe).length) paint('warn', '⚠️ Sprawdź dokładnie');
          else if (reads >= 2) paint('ok', 'W tym fragmencie nie widzę nic zakazanego');
          else paint('wait', 'Czytam…');
          if (!Object.keys(bad).length) delete box.dataset.buzz;
        }
        setTimeout(function () { read(worker); }, 150);
      }).catch(function () { if (alive) setTimeout(function () { read(worker); }, 800); });
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { paint('warn', 'Ta przeglądarka nie pozwala użyć aparatu.'); return; }
    navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) {
      if (!alive) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      stream = s; video.srcObject = s; video.play().catch(function () {});
      paint('wait', 'Przygotowuję czytnik (pierwszy raz trwa chwilę)…');
      getWorker().then(function (w) { if (alive) { paint('wait', 'Czytam…'); read(w); } })
        .catch(function () { if (alive) paint('warn', 'Nie udało się pobrać czytnika. Sprawdź internet i spróbuj ponownie.'); });
    }).catch(function () { paint('warn', 'Brak dostępu do aparatu. Zezwól na aparat w ustawieniach przeglądarki.'); });
  };
})();
