/* Wiadomości o wycofanych produktach: gis.json odświeża GitHub Actions (tools/gis.mjs). */
window.WIW = window.WIW || {};
(function () {
  var KEY = 'wiw-gis-seen', DAY = 864e5;
  var A = WIW.alerts = { items: [], checked: '' };
  function seen() { try { var s = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(s) ? s : []; } catch (e) { return []; } }
  function age(d) { return (Date.now() - Date.parse(d)) / DAY; }
  A.date = function (d) { return d.split('-').reverse().join('.'); };
  A.short = function (t) { var s = t.replace(/^ostrzeżenie publiczne[^:]*:\s*/i, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
  /* nieprzeczytane z ostatnich 30 dni */
  A.fresh = function () { var s = seen(); return A.items.filter(function (x) { return s.indexOf(x.url) < 0 && age(x.date) <= 30; }); };
  A.read = function () { try { localStorage.setItem(KEY, JSON.stringify(A.items.map(function (x) { return x.url; }))); } catch (e) {} };
  A.stale = function () { return !!A.checked && age(A.checked) > 4; };
  A.load = function (done) {
    fetch('gis.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      var items = (d.items || []).filter(function (x) { return x && typeof x.title === 'string' && /^\d{4}-\d\d-\d\d$/.test(x.date) && String(x.url).indexOf('https://www.gov.pl/') === 0; });
      var changed = d.checked !== A.checked || JSON.stringify(items) !== JSON.stringify(A.items);
      A.items = items; A.checked = d.checked || '';
      if (changed) done();
    }).catch(function () {});
  };
})();
