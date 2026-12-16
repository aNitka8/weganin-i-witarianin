/* Dyktowanie listy zakupów. Mowę rozpoznaje przeglądarka (w Chrome nagranie idzie do usługi Google). */
window.WIW = window.WIW || {};
(function () {
  /* słowa, od których zaczyna się nowy produkt, gdy ktoś mówi bez przerw: „mleko jajka masło” */
  var HEADS = {};
  ('mleko mleka jajka jajko jajek maslo masla chleb chleba bulki bulka bulek makaron makaronu ryz ryzu maka maki kasza kaszy platki platkow ser sera twarog twarogu jogurt jogurtu jogurty ' +
   'smietana smietany smietanka kefir kefiru szynka szynki kielbasa kielbasy parowki kurczak kurczaka piers mieso miesa schab schabu losos lososia dorsz dorsza tunczyk tunczyka sledz ' +
   'ziemniaki ziemniakow marchew marchewka marchewki cebula cebuli czosnek czosnku pomidory pomidorow pomidor ogorki ogorkow ogorek papryka papryki brokul brokuly salata salaty pieczarki pieczarek ' +
   'jablka jablek banany bananow cytryny cytryna pomarancze truskawki maliny borowki gruszki winogrona awokado kapusta kapusty kalafior cukinia buraki szpinak dynia pietruszka koperek seler por ' +
   'cukier cukru sol soli pieprz pieprzu olej oleju oliwa oliwy miod miodu dzem kawa kawy herbata herbaty woda wody sok soku soki passata koncentrat skrobia skrobi proszek soda drozdze drozdzy ' +
   'czekolada czekolady orzechy orzechow migdaly rodzynki sos sosu ocet octu keczup ketchup musztarda majonez majonezu mozzarella feta hummus tofu babka kakao piwo wino ' +
   'papier reczniki mydlo plyn proszek szampon pasta worki folia serwetki').split(' ').forEach(function (w) { HEADS[w] = 1; });
  var LINK = /^(z|ze|do|w|we|na|bez|dla|od|po|o)$/;
  var UNIT = /^(\d+([.,]\d+)?|jeden|jedna|jedno|dwa|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|pol|kilka|paczka|paczke|paczki|litr|litra|litry|kilo|kilogram|kilograma|kilogramy|butelka|butelke|butelki|puszka|puszke|puszki|sloik|sloiki|kostka|kostke|kostki|opakowanie|opakowania|sztuka|sztuki|sztuk|peczek|karton|kartony|g|kg|ml|l|deko|dekagramow|gramow)$/;

  WIW.splitSpoken = function (text) {
    var out = [];
    String(text).toLowerCase().replace(/[.!?]+(\s|$)/g, ', ').split(/\s*(?:,|;|\bprzecinek\b|\boraz\b|\bpotem\b|\bjeszcze\b|\bnastępnie\b|(?:^|\s)i(?=\s)|(?:^|\s)plus(?=\s))\s*/).forEach(function (part) {
      var cur = [], hasHead = false;
      function flush() { if (cur.length) out.push(cur.join(' ')); cur = []; hasHead = false; }
      part.split(/\s+/).filter(Boolean).forEach(function (word) {
        var p = WIW.plain(word), linked = cur.length && LINK.test(WIW.plain(cur[cur.length - 1]));
        if (!linked && hasHead && (HEADS[p] || UNIT.test(p) || /^\d+([.,]\d+)?$/.test(word))) flush();
        cur.push(word);
        if (HEADS[p]) hasHead = true;
      });
      flush();
    });
    return out;
  };

  var active = null;
  /* on: {state(czySłucha), live(tekst), items(lista), error(komunikat)} */
  WIW.dictate = function (on) {
    if (active) { active.stop(); return; }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { on.error('Ta przeglądarka nie obsługuje mikrofonu. Dotknij pola i użyj mikrofonu na klawiaturze.'); return; }
    var r = new R(); r.lang = 'pl-PL'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = function (e) {
      var done = '', live = '';
      for (var i = 0; i < e.results.length; i++) { var t = e.results[i][0].transcript; if (e.results[i].isFinal) done += t + ', '; else live += t; }
      if (live) on.live(live);
      if (done && on.text) { on.text(done.replace(/, $/, '')); return; }
      if (done) { var items = WIW.splitSpoken(done); if (items.length) on.items(items); }
    };
    r.onerror = function (e) {
      if (e.error === 'aborted') return;
      on.error(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Brak zgody na mikrofon. Zezwól w ustawieniach strony.' :
        e.error === 'no-speech' ? 'Nic nie usłyszałam. Dotknij mikrofonu jeszcze raz.' : e.error === 'network' ? 'Do dyktowania potrzebny jest internet.' : 'Mikrofon nie zadziałał. Spróbuj jeszcze raz.');
    };
    r.onend = function () { active = null; on.state(false); };
    window.addEventListener('hashchange', function () { if (active === r) r.abort(); }, { once: true });
    try { r.start(); active = r; on.state(true); } catch (e) { on.error('Mikrofon nie zadziałał. Spróbuj jeszcze raz.'); }
  };
})();

/* Mikrofon przy polach „Mojego przepisu” */
(function () {
  var NUM = { jeden: 1, jedna: 1, jedno: 1, dwa: 2, dwie: 2, trzy: 3, cztery: 4, piec: 5, szesc: 6, siedem: 7, osiem: 8, dziewiec: 9, dziesiec: 10, dwanascie: 12, pietnascie: 15, dwadziescia: 20, trzydziesci: 30, czterdziesci: 40, piecdziesiat: 50, szescdziesiat: 60, dziewiecdziesiat: 90 };
  WIW.spokenNumber = function (text, minutes) {
    var t = WIW.plain(text).replace(/[.!?]+$/, '');
    if (minutes) {
      if (/poltorej godziny/.test(t)) return 90;
      if (/pol godziny/.test(t)) return 30;
      if (/kwadrans/.test(t)) return 15;
    }
    var m = t.match(/\d+/), n = m ? +m[0] : 0;
    if (!m) t.split(/\s+/).forEach(function (w) { if (NUM[w]) n += NUM[w]; });
    if (minutes && /godzin/.test(t)) n = (n || 1) * 60;
    return n || null;
  };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* kind: 'name' | 'minutes' | 'number' | 'ing' | 'steps' */
  WIW.spokenInto = function (old, text, kind) {
    text = String(text).trim();
    if (kind === 'minutes' || kind === 'number') { var n = WIW.spokenNumber(text, kind === 'minutes'); return n === null ? old : String(n); }
    if (kind === 'name') return cap(text.replace(/[.!?]+$/, ''));
    var lines = kind === 'ing'
      ? WIW.splitSpoken(text.replace(/(\d),(\d)/g, '$1.$2')).map(function (x) { return x.replace(/(\d)\.(\d)/g, '$1,$2'); })
      : text.split(/[.!?]+(?:\s+|$)|\s*(?:nowa linia|nowy krok|następny krok)\s*/i).map(function (x) { return cap(x.trim()); }).filter(Boolean);
    return (old.trim() ? old.replace(/\s+$/, '') + '\n' : '') + lines.join('\n');
  };
  WIW.micField = function (field, kind, say) {
    var row = document.createElement('div'), b = document.createElement('button'), live = document.createElement('small'), box = document.createElement('div');
    row.className = 'vrow'; live.className = 'muted vlive';
    b.type = 'button'; b.className = 'btn mic small'; b.textContent = '🎤'; b.setAttribute('aria-label', 'Powiedz: ' + (field.placeholder || '').split('\n')[0]);
    b.onclick = function () {
      WIW.dictate({
        state: function (on) { b.classList.toggle('on', on); if (!on) live.textContent = ''; },
        live: function (t) { live.textContent = t + '…'; },
        text: function (t) {
          var v = WIW.spokenInto(field.value, t, kind);
          if (v === field.value && (kind === 'minutes' || kind === 'number')) say('Powiedz samą liczbę'); else field.value = v;
          live.textContent = '';
        },
        error: say
      });
    };
    row.appendChild(field); row.appendChild(b); box.appendChild(row); box.appendChild(live);
    return box;
  };
})();
