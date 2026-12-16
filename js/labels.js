/* Czytam etykiety (znaczki i daty), sezon w Polsce i ciekawostka dnia. */
window.WIW = window.WIW || {};
(function () {
  WIW.signs = [
    ['📅 Daty', [
      ['⏰', '„Należy spożyć do…”', 'Termin bezpieczeństwa (mięso, ryby, świeży nabiał). Po tej dacie nie jedz, nawet jeśli pachnie dobrze.'],
      ['🗓️', '„Najlepiej spożyć przed…”', 'Termin jakości (kasze, makarony, puszki). Po dacie zwykle można jeść, jeśli opakowanie było całe i przechowywane jak trzeba, a produkt wygląda i pachnie normalnie.'],
      ['🥫', 'Otwarty słoiczek z napisem „12M”', 'Na kosmetykach: tyle miesięcy po otwarciu. Na jedzeniu szukaj napisu „po otwarciu spożyć w ciągu…”.']]],
    ['🌱 Roślinne i alergeny', [
      ['🌻', 'Znak V-Label „vegan”', 'Produkt bez składników odzwierzęcych, sprawdzony przez organizację.'],
      ['🥚', 'Znak V-Label „vegetarian”', 'Bez mięsa i ryb, ale może mieć mleko, jajka lub miód.'],
      ['🔠', 'Pogrubione słowa w składzie', 'Tak wyróżnia się alergeny, np. mleko, jajka, ryby, soja, orzechy.'],
      ['⚠️', '„Może zawierać mleko / jajka”', 'Możliwe śladowe ilości z tej samej linii produkcyjnej. To nie jest składnik przepisu.'],
      ['🐞', 'Ukryte składniki zwierzęce', 'E120 (koszenila, z owadów), E904 (szelak), żelatyna, E901 (wosk pszczeli), serwatka, kazeina.']]],
    ['🌿 Jakość i pochodzenie', [
      ['🍃', 'Zielony listek z gwiazdek', 'Unijny znak żywności ekologicznej (bio): co najmniej 95% składników z upraw ekologicznych.'],
      ['🌾', 'Przekreślony kłos', 'Znak produktu bez glutenu. Nie mówi, czy produkt jest roślinny.'],
      ['🅰️', 'Nutri-Score A–E', 'Ogólna ocena wartości odżywczej. A to najlepiej, E najgorzej.'],
      ['🐟', 'Niebieski znak MSC', 'Ryba z kontrolowanych, zrównoważonych połowów.'],
      ['🤝', 'Fairtrade', 'Sprawiedliwsze warunki dla rolników, np. przy kawie i kakao.'],
      ['℮', 'Litera „e” przy wadze', 'Waga lub objętość mieści się w unijnych dopuszczalnych odchyłkach.']]],
    ['♻️ Opakowanie', [
      ['🍷🍴', 'Kieliszek i widelec', 'Materiał może mieć kontakt z żywnością.'],
      ['💰', 'Znak kaucji', 'Oddaj w punkcie zwrotu: plastik do 3 l i puszki do 1 l po 50 gr, butelki szklane wielorazowe do 1,5 l po 1 zł. Nie zgniataj i nie zrywaj etykiety.'],
      ['🟢', 'Zielony Punkt (dwie strzałki w kółku)', 'Producent wnosi opłatę na recykling. Nie znaczy, że to opakowanie da się przetworzyć.'],
      ['1️⃣', 'Trójkąt 1 (PET)', 'Butelki po napojach. Najlepiej do jednego użycia.'],
      ['2️⃣', 'Trójkąt 2 lub 4 (PE)', 'Butelki po mleku, folie, woreczki. Dobrze się przetwarza.'],
      ['3️⃣', 'Trójkąt 3 (PVC)', 'Unikaj kontaktu z gorącym i tłustym jedzeniem.'],
      ['5️⃣', 'Trójkąt 5 (PP)', 'Pojemniki i kubki. Dość odporny na ciepło.'],
      ['6️⃣', 'Trójkąt 6 (PS, styropian)', 'Nie podgrzewaj w nim jedzenia.'],
      ['7️⃣', 'Trójkąt 7 (inne)', 'Różne tworzywa. Podgrzewaj tylko, gdy producent to dopuszcza.']]]
  ];
  /* sezon w Polsce: [świeże z pola i sadu, z przechowalni] dla miesięcy 1–12 */
  var STORE = 'jabłka, marchew, ziemniaki, buraki, cebula, kapusta, seler, pietruszka';
  WIW.season = [
    ['jarmuż, brukselka, por', STORE + ', gruszki'], ['jarmuż, por, kiełki', STORE], ['kiełki, szczypiorek', STORE],
    ['rabarbar, szczypiorek, rzodkiewka, sałata, pokrzywa', 'jabłka, marchew, ziemniaki, buraki, cebula'],
    ['szparagi, rabarbar, rzodkiewka, sałata, szpinak, botwinka', ''],
    ['truskawki, czereśnie, szparagi, groszek, bób, młode ziemniaki, kalarepa', ''],
    ['maliny, borówki, porzeczki, wiśnie, agrest, ogórki, cukinia, fasolka, bób', ''],
    ['pomidory, papryka, śliwki, borówki, jabłka, gruszki, kukurydza, cukinia', ''],
    ['śliwki, jabłka, gruszki, winogrona, dynia, papryka, pomidory, grzyby', ''],
    ['dynia, jabłka, gruszki, kapusta, buraki, por, brukselka, orzechy włoskie', ''],
    ['jarmuż, brukselka, por, dynia', STORE + ', gruszki'], ['jarmuż, brukselka, por', STORE + ', gruszki, dynia']
  ];
  WIW.keep = [
    ['🍅 Pomidory', 'Trzymaj poza lodówką, wtedy mają więcej smaku.'],
    ['🥔 Ziemniaki', 'Ciemne i chłodne miejsce, nie lodówka. Zielone części i kiełki wytnij, mocno zzieleniałe wyrzuć.'],
    ['🍎 Jabłka', 'Przyspieszają dojrzewanie innych owoców. Trzymaj osobno.'],
    ['🌿 Zioła i sałata', 'Umyte i osuszone, w pudełku z ręcznikiem papierowym w lodówce.'],
    ['🍓 Owoce jagodowe', 'Myj tuż przed jedzeniem, inaczej szybko pleśnieją.'],
    ['🥕 Marchew i buraki', 'Obetnij natkę, dłużej zostaną jędrne.']
  ];
  WIW.trivia = [
    'Botanicznie banan to jagoda, a truskawka nie.',
    'Orzeszek ziemny to roślina strączkowa, jak fasola.',
    'Czerwona papryka ma więcej witaminy C niż cytryna.',
    'Kiwi ma więcej witaminy C niż pomarańcza.',
    'Witamina C pomaga wchłaniać żelazo z roślin.',
    'Witaminy A, D, E i K lepiej się wchłaniają z odrobiną tłuszczu.',
    'Witaminy B12 na diecie wegańskiej trzeba dostarczać z suplementu lub żywności wzbogacanej.',
    'Soja ma wszystkie niezbędne aminokwasy.',
    'Strączki razem ze zbożami dobrze się uzupełniają w białko.',
    'Siemię lniane trzeba zmielić, inaczej w dużej części przechodzi w całości.',
    'Orzechy włoskie to dobre źródło roślinnych kwasów omega-3 (ALA).',
    'Orzechy brazylijskie mają bardzo dużo selenu. Wystarczą 1–2 dziennie.',
    'Pestki dyni to dobre źródło magnezu i cynku.',
    'Płyn z puszki ciecierzycy (aquafaba) można ubić jak białka.',
    'Drożdże nieaktywne dają serowy smak.',
    'Czarna sól kala namak pachnie jak jajko.',
    'Figi bywają zapylane przez małe osy, dlatego niektórzy weganie o tym dyskutują.',
    'Koszenila (E120) to czerwony barwnik z owadów.',
    'Żelatyna pochodzi od zwierząt. Roślinnie zastąpisz ją agarem.',
    'Surowa lub niedogotowana fasola szkodzi. Namocz ją i porządnie ugotuj.',
    'Kiełkowanie nasion zmienia ich smak i zwiększa ilość niektórych witamin.',
    'Surowe kiełki łatwo się psują. Płucz je i jedz świeże.',
    'Mrożone warzywa bywają równie wartościowe jak świeże.',
    'Liście rabarbaru są trujące. Jemy tylko łodygi.',
    'Awokado szybciej dojrzeje w papierowej torbie z bananem.',
    'Kaszę jaglaną przepłucz gorącą wodą, będzie mniej gorzka.',
    'Gryka to nie zboże. Jest krewną rabarbaru i szczawiu.',
    'WHO zaleca mniej niż 5 g soli dziennie, to około płaska łyżeczka.',
    'Komosa ryżowa jest spokrewniona ze szpinakiem i burakiem.',
    'Ciemna czekolada nie zawsze jest wegańska. Sprawdź, czy nie ma mleka w proszku.'
  ];

})();

/* kody na jajkach, np. 1-PL-30091304 */
(function () {
  var HOW = [
    ['ok', '0: ekologiczne', 'Kury z chowu ekologicznego: wybieg i ekologiczna pasza.'],
    ['ok', '1: z wolnego wybiegu', 'Kury mogą w ciągu dnia wychodzić na zewnątrz.'],
    ['info', '2: ściółkowe', 'Kury żyją w kurniku, bez klatek i bez wyjścia na dwór.'],
    ['warn', '3: klatkowe', 'Kury żyją w klatkach.']
  ];
  var LANDS = { PL: 'Polska', DE: 'Niemcy', CZ: 'Czechy', SK: 'Słowacja', LT: 'Litwa', NL: 'Holandia', BE: 'Belgia', DK: 'Dania', FR: 'Francja', IT: 'Włochy', ES: 'Hiszpania', HU: 'Węgry', AT: 'Austria', UA: 'Ukraina', LV: 'Łotwa', EE: 'Estonia', RO: 'Rumunia', BG: 'Bułgaria' };
  var REGIONS = { '02': 'dolnośląskie', '04': 'kujawsko-pomorskie', '06': 'lubelskie', '08': 'lubuskie', '10': 'łódzkie', '12': 'małopolskie', '14': 'mazowieckie', '16': 'opolskie', '18': 'podkarpackie', '20': 'podlaskie', '22': 'pomorskie', '24': 'śląskie', '26': 'świętokrzyskie', '28': 'warmińsko-mazurskie', '30': 'wielkopolskie', '32': 'zachodniopomorskie' };
  WIW.eggHow = HOW;
  /* zwraca { kind, title, lines } albo null, gdy nic nie wpisano */
  WIW.egg = function (text) {
    var m = /^([0-9])([A-Z]{2})?(\d*)$/.exec(String(text).toUpperCase().replace(/[^0-9A-Z]/g, ''));
    if (!String(text).trim()) return null;
    if (!m || !HOW[+m[1]]) return { kind: 'wait', title: 'Nie rozpoznaję tego kodu', lines: ['Kod zaczyna się od cyfry 0, 1, 2 lub 3, np. 1-PL-30091304.'] };
    var h = HOW[+m[1]], lines = [h[2]];
    if (m[2]) lines.push('Kraj: ' + (LANDS[m[2]] || m[2]) + '.');
    if (m[2] === 'PL' && m[3].length >= 2 && REGIONS[m[3].slice(0, 2)]) lines.push('Ferma z województwa: ' + REGIONS[m[3].slice(0, 2)] + '.');
    return { kind: h[0], title: h[1], lines: lines };
  };
})();
