/* Moje sprawdzone produkty: zapisane tylko w tym telefonie (localStorage). */
window.WIW = window.WIW || {};
(function () {
  var KEY = 'wiw-prod';
  function all() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function today() { return new Date().toLocaleDateString('pl-PL'); }
  /* data ma postać 16.12.2026; po pół roku warto sprawdzić skład ponownie */
  function old(d) { var p = String(d).split('.'); return p.length === 3 && Date.now() - new Date(+p[2], p[1] - 1, +p[0]) > 182 * 864e5; }
  WIW.products = {
    get: function (code) { return all()[code] || null; },
    /* zapis z oceny: świeża data, notatka i sklep zostają */
    save: function (code, name, ok) { var o = all(), x = o[code] || {}; x.name = name || x.name || 'Produkt ' + code; x.ok = !!ok; x.d = today(); o[code] = x; return write(o); },
    /* drobne zmiany (notatka, sklep, ocena) bez zmiany daty sprawdzenia */
    update: function (code, f) { var o = all(); if (!o[code]) return false; for (var k in f) o[code][k] = f[k]; return write(o); },
    checked: function (code) { return this.update(code, { d: today() }); },
    add: function (name, ok, shop, note) { var o = all(); o['m' + Date.now()] = { name: name, ok: !!ok, d: today(), shop: shop, note: note }; return write(o); },
    del: function (code) { var o = all(); delete o[code]; write(o); },
    count: function () { return Object.keys(all()).length; },
    list: function () {
      var o = all();
      return Object.keys(o).map(function (c) { var x = o[c]; return { code: c, manual: c.charAt(0) === 'm', name: x.name, ok: x.ok, d: x.d, shop: x.shop || '', note: x.note || '', old: old(x.d) }; })
        .sort(function (a, b) { return a.name.localeCompare(b.name, 'pl'); });
    }
  };
})();
