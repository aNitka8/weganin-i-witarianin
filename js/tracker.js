/* Licznik: wartości z bazy po kodzie kreskowym i wyliczanie celów. */
window.WIW = window.WIW || {};
(function () {
  /* klucze Open Food Facts w kolejności WIW.nutrients; wartości *_100g są tam w gramach (poza kcal) */
  var OFF = ['energy-kcal', 'proteins', 'carbohydrates', 'fat', 'sugars', 'fiber', 'vitamin-c', 'vitamin-d', 'vitamin-b12', 'vitamin-b9', 'iron', 'calcium', 'magnesium',
    'vitamin-a', 'vitamin-e', 'vitamin-k', 'vitamin-b1', 'vitamin-b2', 'vitamin-pp', 'pantothenic-acid', 'vitamin-b6', 'biotin', 'sodium', 'potassium', 'silica', 'omega-3-fat', 'omega-6-fat'];
  var FACTOR = { 'g': 1, 'mg': 1000, 'µg': 1000000 };
  /* zwraca wartości na 100 g albo null, gdy baza nie zna kalorii */
  WIW.fromOFF = function (n) {
    function get(k) { var v = parseFloat(n && n[k + '_100g']); return v >= 0 ? v : 0; }
    var kcal = get('energy-kcal') || get('energy') / 4.184;
    if (!kcal) return null;
    return WIW.nutrients.map(function (x, i) { return i === 0 ? kcal : get(OFF[i]) * (FACTOR[x[1]] || 1); });
  };
  /* wzór Mifflina–St Jeora dla dorosłych; null, gdy dane poza zakresem */
  WIW.needs = function (p) {
    var w = +p.weight, h = +p.height, a = +p.age, act = +p.activity;
    if (!(a >= 18 && a <= 100 && w >= 35 && w <= 250 && h >= 130 && h <= 220 && act >= 1.2 && act <= 1.9) || (p.sex !== 'k' && p.sex !== 'm')) return null;
    var kcal = Math.round((10 * w + 6.25 * h - 5 * a + (p.sex === 'm' ? 5 : -161)) * act / 50) * 50;
    return { kcal: kcal, protein: Math.round(w * 0.9), fat: Math.round(kcal * 0.3 / 9), carbs: Math.round(kcal * 0.5 / 4), water: Math.min(12, Math.max(6, Math.round(w * 30 / 250))) };
  };
})();
