/* „Czy to zdrowe?”: dodatki, sól/cukier/tłuszcz, stopień przetworzenia i możliwe zanieczyszczenia typu produktu.
   To przesiew na podstawie składu, nie badanie laboratoryjne. */
window.WIW = window.WIW || {};
(function () {
  /* [poziom, numery E, nazwa, dlaczego] */
  WIW.additives = [
    ['bad', 'e249 e250 e251 e252', 'Azotyny i azotany (konserwanty wędlin)', 'Mogą tworzyć rakotwórcze nitrozoaminy. Przetworzone mięso IARC zalicza do czynników rakotwórczych (grupa 1). Jedz rzadko.'],
    ['bad', 'e171', 'Dwutlenek tytanu', 'Od 2022 roku zakazany w żywności w UE. Jeśli jest w składzie, nie kupuj i rozważ zgłoszenie do sanepidu.'],
    ['warn', 'e102 e104 e110 e122 e124 e129', 'Barwniki azowe i żółcień chinolinowa', 'UE wymaga ostrzeżenia: mogą źle wpływać na aktywność i skupienie u dzieci.'],
    ['warn', 'e320', 'BHA (przeciwutleniacz)', 'IARC: możliwie rakotwórczy (grupa 2B).'],
    ['warn', 'e321', 'BHT (przeciwutleniacz)', 'Budzi wątpliwości. Lepiej nie jeść często.'],
    ['warn', 'e150c e150d', 'Karmel amoniakalny', 'Może zawierać 4-MEI, który IARC uznaje za możliwie rakotwórczy (grupa 2B).'],
    ['warn', 'e951 e962', 'Aspartam', 'IARC (2023): możliwie rakotwórczy (grupa 2B), w zwykłych ilościach uznawany za dopuszczalny. Nie przy fenyloketonurii.'],
    ['warn', 'e950 e952 e954 e955', 'Inne słodziki', 'WHO nie zaleca słodzików jako sposobu na odchudzanie.'],
    ['warn', 'e210 e211 e212 e213', 'Benzoesany (konserwanty)', 'Z witaminą C mogą tworzyć niewielkie ilości benzenu. Mogą uczulać.'],
    ['warn', 'e220 e221 e222 e223 e224 e226 e227 e228', 'Siarczyny', 'Silny alergen, szczególnie przy astmie.'],
    ['warn', 'e338 e339 e340 e341 e343 e450 e451 e452', 'Fosforany', 'Łatwo przekroczyć bezpieczną ilość. Ważne przy chorych nerkach i kościach.'],
    ['warn', 'e433 e466', 'Niektóre emulgatory', 'Badania sugerują, że mogą szkodzić jelitom. Warto ograniczać.'],
    ['info', 'e621', 'Glutaminian sodu', 'Uznawany za bezpieczny w umiarze. Zwykle towarzyszy dużej ilości soli.']
  ];
  /* zanieczyszczenia zależne od rodzaju produktu: [wzorzec, tytuł, tekst] */
  var KINDS = [
    [/\brice|\bryz|\bryż/i, 'Ryż: arsen', 'Ryż gromadzi arsen. Zmieniaj go z kaszami i ziemniakami. Ryż płucz i gotuj w większej ilości wody. Dzieciom nie dawaj ciągle wafli ryżowych.'],
    [/chocolate|cocoa|czekolad|kakao/i, 'Kakao: kadm i ołów', 'Kakao może zawierać metale ciężkie, ciemna czekolada zwykle więcej. Jedz z umiarem.'],
    [/swordfish|shark|marlin|tunas?\b|tuna|tu[nń]czyk|miecznik|rekin/i, 'Duże ryby drapieżne: rtęć', 'Jedz rzadziej, a w ciąży i u małych dzieci szczególnie ostrożnie.'],
    [/crisps|chips|french-fries|frytki|chipsy|coffee|\bkawa\b|biscuits|herbatnik/i, 'Smażone i prażone: akrylamid', 'Powstaje w wysokiej temperaturze. Unikaj mocno przypieczonych.'],
    [/smoked|wedzon|wędzon/i, 'Wędzone: związki z dymu (WWA)', 'Jedz z umiarem.'],
    [/processed-meat|sausage|\bhams?\b|kielbas|kiełbas|parowk|parówk|szynk|boczek|salami/i, 'Przetworzone mięso', 'IARC zalicza je do czynników rakotwórczych (grupa 1). Lepiej rzadko.']
  ];
  function codes(p, text) {
    var found = {};
    (p.additives_tags || []).forEach(function (t) { var m = /e(\d{3,4}[a-z]?)/i.exec(t); if (m) found['e' + m[1].toLowerCase()] = 1; });
    var re = /(?:^|[^a-z])e[\s-]?(\d{3,4}[a-d]?)(?![\da-z])/gi, m2;
    while ((m2 = re.exec(text))) found['e' + m2[1].toLowerCase()] = 1;
    return found;
  }
  WIW.health = function (p) {
    var text = String(p.ingredients_text_pl || p.ingredients_text || ''), found = codes(p, text), rows = [];
    function add(level, title, why) { rows.push({ level: level, title: title, text: why }); }
    var names = { 'e250': /azotyn sodu/i, 'e251': /azotan sodu/i, 'e621': /glutaminian/i, 'e951': /aspartam/i, 'e211': /benzoesan/i, 'e220': /siarczyn|dwutlenek siarki/i };
    Object.keys(names).forEach(function (k) { if (names[k].test(text)) found[k] = 1; });
    var used = {};
    WIW.additives.forEach(function (a) {
      var hit = a[1].split(' ').filter(function (c) { return Object.keys(found).some(function (f) { return f === c || f.replace(/i+$/, '') === c; }); });
      if (hit.length) { hit.forEach(function (c) { used[c] = 1; }); add(a[0], a[2] + ' (' + hit.join(', ').toUpperCase() + ')', a[3]); }
    });
    if (/utwardzon|uwodornion|hydrogenated|hydrog[ée]n[ée]/i.test(text)) add('bad', 'Tłuszcz utwardzony', 'Może zawierać tłuszcze trans, które szkodzą sercu.');
    if (/syrop glukozowo-fruktozowy|glucose-fructose|high fructose/i.test(text)) add('warn', 'Syrop glukozowo-fruktozowy', 'To dodany cukier. Łatwo zjeść go za dużo.');
    if (/genetycznie (z)?modyfikowan|genetically modified|\bGMO\b/i.test(text.replace(/(bez|nie zawiera|wolne od|non|no)[\s-][^.,;()]{0,40}?(GMO|genetycznie (z)?modyfikowan\S*|genetically modified)/gi, ''))) add('warn', 'W składzie jest mowa o GMO', 'Przeczytaj dokładnie etykietę.');
    var lv = p.nutrient_levels || {}, n = p.nutriments || {};
    [['sugars', 'Dużo cukru'], ['salt', 'Dużo soli'], ['saturated-fat', 'Dużo tłuszczów nasyconych'], ['fat', 'Dużo tłuszczu']].forEach(function (x) {
      if (lv[x[0]] === 'high') add('warn', x[1], n[x[0] + '_100g'] != null ? (Math.round(n[x[0] + '_100g'] * 10) / 10).toString().replace('.', ',') + ' g w 100 g produktu.' : 'Według bazy.');
    });
    if ((p.ingredients_analysis_tags || []).indexOf('en:palm-oil') >= 0) add('info', 'Olej palmowy', 'Dużo tłuszczów nasyconych.');
    if (p.nova_group >= 4) add('warn', 'Żywność wysoko przetworzona (NOVA 4)', 'Częste jedzenie takich produktów wiąże się z gorszym zdrowiem.');
    var about = (p.categories_tags || []).join(' ') + ' ' + (p.product_name_pl || p.product_name || '');
    KINDS.forEach(function (k) { if (k[0].test(about)) add('info', k[1], k[2]); });
    var other = Object.keys(found).filter(function (c) { return !used[c] && !used[c.replace(/i+$/, '')]; });
    var order = { bad: 0, warn: 1, info: 2 }; rows.sort(function (a, b) { return order[a.level] - order[b.level]; });
    var grade = /^[a-e]$/.test(p.nutriscore_grade || '') ? p.nutriscore_grade.toUpperCase() : '';
    var known = !!(text || (p.additives_tags || []).length || Object.keys(lv).length);
    var kind = rows.some(function (r) { return r.level === 'bad'; }) ? 'no' : rows.some(function (r) { return r.level === 'warn'; }) ? 'warn' : known ? 'ok' : 'wait';
    var msg = { no: '🔴 Są poważne zastrzeżenia', warn: '🟡 Warto uważać', ok: '🟢 Nie widzę typowych zastrzeżeń', wait: '❔ Za mało danych, żeby ocenić' }[kind];
    return { kind: kind, msg: msg, rows: rows, grade: grade, other: other.map(function (c) { return c.toUpperCase(); }) };
  };
  /* gotowy blok do skanera i do sprawdzania wpisanego składu */
  WIW.healthBox = function (p, open) {
    var r = WIW.health(p), ICON = { bad: '🔴', warn: '🟡', info: 'ℹ️' };
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    var box = el('details', 'health ' + r.kind); box.open = !!open || r.kind === 'no';
    box.appendChild(el('summary', '', 'Zdrowie: ' + r.msg + (r.rows.length ? ' (' + r.rows.length + ')' : '')));
    if (r.grade) box.appendChild(el('p', '', 'Nutri-Score: ' + r.grade + ' (A to najlepiej, E najgorzej).'));
    r.rows.forEach(function (x) { var d = el('p', ''); d.appendChild(el('b', '', ICON[x.level] + ' ' + x.title + '. ')); d.appendChild(document.createTextNode(x.text)); box.appendChild(d); });
    if (r.other.length) box.appendChild(el('p', 'small', 'Inne dodatki, bez uwag na mojej liście: ' + r.other.join(', ') + '.'));
    var name = [p.product_name_pl || p.product_name, p.brands].filter(Boolean).join(' ');
    var link = el('a', 'btn ghost block lnk', '🚨 Czy był wycofany? Sprawdź');
    link.href = name ? 'https://www.google.com/search?q=' + encodeURIComponent('GIS ostrzeżenie wycofanie ' + name) : 'https://www.gov.pl/web/gis/ostrzezenia';
    link.target = '_blank'; link.rel = 'noopener'; box.appendChild(link);
    box.appendChild(el('p', 'small', 'Ocena ze składu w bazie. Metali ciężkich, pestycydów i bakterii w tej paczce nie da się tak sprawdzić.'));
    return box;
  };
})();
