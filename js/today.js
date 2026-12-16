/* „Dzisiaj”: święta (także nietypowe), przysłowie i porada dnia. */
window.WIW = window.WIW || {};
(function () {
  var FIXED = {
    '01-01': 'Nowy Rok', '01-06': 'Trzech Króli', '01-21': 'Dzień Babci', '01-22': 'Dzień Dziadka', '02-09': 'Dzień Pizzy', '02-14': 'Walentynki', '02-17': 'Dzień Kota',
    '03-08': 'Dzień Kobiet', '03-10': 'Dzień Mężczyzn', '03-14': 'Dzień Liczby Pi', '03-20': 'Dzień Szczęścia', '03-21': 'Pierwszy dzień wiosny', '03-22': 'Dzień Wody',
    '04-01': 'Prima Aprilis', '04-07': 'Światowy Dzień Zdrowia', '04-22': 'Dzień Ziemi',
    '05-01': 'Święto Pracy', '05-03': 'Święto Konstytucji 3 Maja', '05-20': 'Dzień Pszczół', '05-26': 'Dzień Matki',
    '06-01': 'Dzień Dziecka', '06-05': 'Dzień Środowiska', '06-21': 'Pierwszy dzień lata', '06-23': 'Dzień Ojca',
    '07-01': 'Dzień Psa', '07-07': 'Dzień Czekolady', '08-15': 'Wniebowzięcie i Święto Wojska Polskiego',
    '09-23': 'Pierwszy dzień jesieni', '09-30': 'Dzień Chłopaka',
    '10-01': 'Dzień Wegetarianizmu', '10-04': 'Dzień Zwierząt', '10-14': 'Dzień Nauczyciela', '10-16': 'Światowy Dzień Żywności', '10-25': 'Dzień Makaronu',
    '11-01': 'Wszystkich Świętych i Dzień Wegan', '11-11': 'Święto Niepodległości', '11-19': 'Międzynarodowy Dzień Mężczyzn', '11-21': 'Dzień Życzliwości', '11-25': 'Dzień Pluszowego Misia', '11-30': 'Andrzejki',
    '12-04': 'Barbórka', '12-06': 'Mikołajki', '12-15': 'Dzień Herbaty', '12-21': 'Pierwszy dzień zimy', '12-24': 'Wigilia', '12-25': 'Boże Narodzenie', '12-26': 'Drugi dzień świąt', '12-31': 'Sylwester'
  };
  var PROVERBS = [
    'Kto rano wstaje, temu Pan Bóg daje.', 'Bez pracy nie ma kołaczy.', 'Gdzie kucharek sześć, tam nie ma co jeść.', 'Apetyt rośnie w miarę jedzenia.', 'Co nagle, to po diable.',
    'Lepszy wróbel w garści niż gołąb na dachu.', 'Kropla drąży skałę.', 'Nie chwal dnia przed zachodem słońca.', 'Gość w dom, Bóg w dom.', 'Zdrowie najważniejsze, reszta się ułoży.',
    'Śmiech to zdrowie.', 'Ruch to zdrowie.', 'Przez żołądek do serca.', 'Jak sobie pościelesz, tak się wyśpisz.', 'Cicha woda brzegi rwie.',
    'Prawdziwych przyjaciół poznaje się w biedzie.', 'Nie ma tego złego, co by na dobre nie wyszło.', 'Ziarnko do ziarnka, a zbierze się miarka.', 'Czym chata bogata, tym rada.', 'Lepiej późno niż wcale.',
    'Trening czyni mistrza.', 'Kto pyta, nie błądzi.', 'Co kraj, to obyczaj.', 'Dla chcącego nic trudnego.', 'Nie od razu Kraków zbudowano.',
    'Darowanemu koniowi w zęby się nie zagląda.', 'Gdzie dwóch się bije, tam trzeci korzysta.', 'Jaka praca, taka płaca.', 'Zgoda buduje, niezgoda rujnuje.', 'Kto nie ryzykuje, nie pije szampana.',
    'Jedno jabłko dziennie trzyma lekarza z daleka.', 'Uśmiech nic nie kosztuje, a wiele daje.'
  ];
  var TIPS = [
    'Zacznij dzień od szklanki wody.', 'Przed zakupami zrób listę. Kupisz mniej przypadkowych rzeczy.', 'Czytaj skład także produktów, które znasz. Bywa, że się zmienia.',
    'Dołóż dziś jedno warzywo do obiadu.', 'Ugotuj więcej kaszy i schowaj na jutro do lodówki.', 'Namocz strączki wieczorem, jutro ugotują się szybciej.',
    'Po pracy zrób 10 minut spaceru.', 'Pokrój owoce i postaw na wierzchu. Łatwiej po nie sięgnąć.', 'W restauracji pokaż kartę dla kelnera.',
    'Mąki i kasze przesyp do opisanych słoików.', 'Zrób przegląd lodówki i zużyj najpierw to, co ma krótką datę.', 'Jedz spokojnie, bez telefonu przy talerzu.',
    'Sól zamień czasem na zioła.', 'Zabierz z domu małą przekąskę, gdy wychodzisz na dłużej.', 'Przewietrz kuchnię i weź trzy spokojne oddechy.',
    'Zapisz produkt, który Ci smakował, w „Moich produktach”.', 'Do warzyw strączkowych dodaj coś z witaminą C, lepiej wchłoniesz żelazo.', 'Spróbuj dziś przepisu, którego jeszcze nie było na stole.'
  ];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  WIW.dayKey = function (d) { return pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    var l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  /* święta w danym dniu; own = własne wpisy { 'MM-DD': nazwa } */
  WIW.holidays = function (d, own) {
    var key = WIW.dayKey(d), out = [], e = easter(d.getFullYear());
    if (own && own[key]) out.push(own[key]);
    [[-52, 'Tłusty Czwartek'], [-46, 'Środa Popielcowa'], [0, 'Wielkanoc'], [1, 'Poniedziałek Wielkanocny'], [60, 'Boże Ciało']].forEach(function (x) {
      var m = new Date(e.getFullYear(), e.getMonth(), e.getDate() + x[0]);
      if (WIW.dayKey(m) === key) out.push(x[1]);
    });
    if (FIXED[key]) out.push(FIXED[key]);
    var day = (WIW.daysData || {})[key];
    var stem = function (n) { return n.toLowerCase().replace(/międzynarodowy|światowy|ogólnopolski|narodowy|dzień|święto/g, '').replace(/\s+/g, ' ').trim().slice(0, 9); };
    (day ? day[0] : []).forEach(function (n) { if (!out.some(function (o) { return stem(o) === stem(n); })) out.push(n + (day[1] ? ' (święto od apki)' : '')); });
    return out;
  };
  WIW.today = function (now, own) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate()), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    return { date: d, names: WIW.holidays(d, own), saints: (WIW.names || {})[WIW.dayKey(d)] || '', proverb: PROVERBS[n % PROVERBS.length], tip: TIPS[n % TIPS.length] };
  };
})();
