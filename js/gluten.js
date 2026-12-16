/* Bez glutenu: słowniki (z Bezglutenowej Aldony), zamienniki do przepisów, wiedza */
(function () {
  'use strict';
  var BAD = [
    [['pszen', 'pszeń'], 'pszenica'], [['żyt', 'żytn'], 'żyto'], [['jęczm', 'pęczak', 'perłow'], 'jęczmień'], [['orkisz'], 'orkisz to pszenica'],
    [['płaskur', 'samopsz', 'kamut', 'durum', 'semolin'], 'odmiana pszenicy'], [['manna', 'manny'], 'z pszenicy'], [['kuskus', 'bulgur'], 'z pszenicy'],
    [['słód', 'słodow', 'słodu'], 'słód, zwykle jęczmienny'], [['seitan', 'gluten'], 'to gluten'], [['bułka tarta', 'bułki tartej', 'panierk'], 'zwykle z pszenicy'],
    [['piwo', 'piwa'], 'zwykłe piwo ma gluten']
  ];
  var MAYBE = [
    [['owies', 'owsian', 'owsa'], 'owies musi być oznaczony jako bezglutenowy'], [['mąka', 'mąki', 'mączk'], 'sprawdź, z czego i czy oznaczona'], [['makaron'], 'zwykły makaron ma gluten'],
    [['chleb', 'bułk', 'pieczyw', 'tortill', 'ciast', 'herbatnik', 'wafl'], 'zwykle z mąki pszennej'], [['kasz', 'płatki', 'otręb'], 'sprawdź rodzaj i znak'], [['sos'], 'sosy często zagęszcza się mąką'],
    [['bulion', 'kostk', 'przypraw', 'curry'], 'mieszanki mogą mieć dodatki'], [['parówk', 'wędlin', 'kiełbas', 'pasztet', 'szynk', 'surimi'], 'wędliny mogą mieć zagęstniki'],
    [['skrobia'], 'sprawdź, z jakiej rośliny'], [['proszek do pieczenia', 'drożdż'], 'sprawdź znak na opakowaniu'], [['czekolad', 'lody', 'cukierk', 'baton'], 'możliwe dodatki lub ślady'],
    [['majonez', 'ketchup', 'musztard', 'aromat'], 'sprawdź skład']
  ];
  var GOOD = ['ryż', 'kukurydz', 'gryk', 'grycz', 'jaglan', 'proso', 'quinoa', 'komos', 'amarant', 'ziemniacz', 'ziemniak', 'tapiok', 'migdał', 'kokos', 'ciecierzyc', 'sorgo', 'teff'];
  function hit(list, t) { for (var i = 0; i < list.length; i++) if (list[i][0].some(function (w) { return w === 'sos' ? /(^|[^a-ząćęłńóśźż])sos/.test(t) : t.indexOf(w) >= 0; })) return list[i][1]; return null; }
  function analyze(text) {
    var bad = [], maybe = [];
    String(text).toLowerCase().split(/[,;\n().:]+/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (it) {
      var trace = /może zawierać|śladow|ślady/.test(it);
      if (/bezglutenow|bez (dodatku )?glutenu/.test(it) && !trace && it.length < 60) return;
      var b = hit(BAD, it);
      if (b) { (trace ? maybe : bad).push({ item: it, why: trace ? 'możliwe ślady: ' + b : b, kind: 'gluten' }); return; }
      var m = hit(MAYBE, it);
      var safe = GOOD.some(function (g) { return it.indexOf(g) >= 0; });
      if (safe && /mąk|kasz|płatk|makaron|skrobi/.test(it)) m = 'naturalnie bez glutenu, ale szukaj znaku';
      else if (safe && !/sos|przypraw|wafl|czekolad/.test(it)) m = null;
      if (m) maybe.push({ item: it, why: m, kind: 'gluten' });
    });
    return { bad: bad, maybe: maybe };
  }

  /* [wzór na składnik, czy to na pewno trzeba zamienić, co zrobić, wyjątek] */
  var SAFE_FLOUR = /ryżow|gryczan|kukurydzian|ziemniaczan|kokosow|migdałow|ciecierzyc|jaglan|tapiok/;
  var SWAPS = [
    [/seitan/, true, 'Seitan to czysty gluten. Zamiast niego weź tofu, tempeh bezglutenowy albo ciecierzycę.'],
    [/makaron(?! ryżow| kukurydzian| gryczan| z cukini)/, true, 'Makaron: ryżowy, kukurydziany albo gryczany ze znakiem przekreślonego kłosa.'],
    [/mąk|mąka/, true, 'Mąka: gotowa mieszanka bezglutenowa. Do ciasta dodaj łyżkę babki płesznik, żeby się nie łamało.', SAFE_FLOUR],
    [/chleb|bułk|bułe|grzank|tost|pieczyw|bagiet/, true, 'Pieczywo: bezglutenowe. Krój na osobnej desce.'],
    [/tortill|(^|\s)pit[aęy](\s|$|,)|lawasz/, true, 'Tortilla lub pita: kukurydziana bezglutenowa albo liść sałaty.'],
    [/kuskus|bulgur|pęczak|jęczmienn|manna|manny/, true, 'Kasza: jaglana, gryczana niepalona albo komosa ryżowa.'],
    [/sos(u|em|ie)? sojow|sosem sojowym/, true, 'Sos sojowy: tamari bezglutenowe (zwykły sos sojowy ma pszenicę).'],
    [/płatk\S* (owsian|jęczm|żytn|pszen)|owsian(e|ych|ymi)? płatk|owies/, true, 'Płatki owsiane: tylko z przekreślonym kłosem. Przy części osób z celiakią owies też szkodzi.'],
    [/(^|\s)kasz(a|y|ą|ę)(?! gryczan| jaglan| jęczmienn| kukurydzian)/, false, 'Kasza: wybierz gryczaną, jaglaną lub ryż.'],
    [/bulion|kostk/, false, 'Bulion: z warzyw albo kostka ze znakiem przekreślonego kłosa.'],
    [/curry|przypraw/, false, 'Przyprawy: mieszanki sprawdź, bywają z mąką pszenną.'],
    [/proszek do pieczenia|proszku do pieczenia|drożdż/, false, 'Proszek do pieczenia i drożdże: szukaj znaku (płatki drożdżowe bywają z jęczmienia).'],
    [/ciastk|herbatnik|biszkopt|granol|musli/, true, 'Ciastka i musli: bezglutenowe.'],
    [/czekolad|wafl/, false, 'Czekolada i wafle: sprawdź, czy nie ma śladów glutenu.'],
    [/musztard|ketchup|majonez/, false, 'Musztarda, ketchup, majonez: przeczytaj skład.'],
    [/pszen|żytn|orkisz|słód/, true, 'Produkty z pszenicy, żyta, jęczmienia i orkiszu pomiń albo zamień na bezglutenowe.']
  ];
  function recipe(r) {
    var tips = [], sure = false;
    r.ing.forEach(function (ing) {
      String(ing).toLowerCase().split(/[,;]|\s\+\s/).forEach(function (t) {
        if (/bezglutenow|bez glutenu/.test(t)) return;
        SWAPS.forEach(function (s) {
          if (!s[0].test(t) || (s[3] && s[3].test(t))) return;
          if (tips.indexOf(s[2]) < 0) tips.push(s[2]);
          if (s[1]) sure = true;
        });
      });
    });
    return { kind: sure ? 'swap' : tips.length ? 'check' : 'ok', tips: tips };
  }

  WIW.gluten = {
    analyze: analyze, recipe: recipe,
    badge: { ok: '✅ bez glutenu', check: '🔎 sprawdź etykiety', swap: '🌾 wymaga zamiany' },
    info: [
      ['✅ Naturalnie bez glutenu', ['Ryż, kukurydza, gryka, proso (kasza jaglana), komosa ryżowa, amarantus, sorgo, teff', 'Ziemniaki, bataty, tapioka', 'Warzywa, owoce, strączki, orzechy i pestki (nieprzetworzone)', 'Czyste tofu i oleje', 'Kasze i mąki kupuj ze znakiem, bo bywają zanieczyszczone pszenicą']],
      ['⛔ Zawiera gluten', ['Pszenica (także orkisz, durum, kamut, płaskurka), żyto, jęczmień, pszenżyto', 'Kasza manna, kuskus, bulgur, pęczak, kasza jęczmienna', 'Słód i zwykłe piwo', 'Seitan']],
      ['🕵️ Pułapki w kuchni roślinnej', ['Seitan i część „mięsa” roślinnego', 'Gotowe kotlety, parówki i wędliny roślinne', 'Sos sojowy i marynaty', 'Zupy i sosy w proszku, kostki bulionowe', 'Napoje owsiane bez znaku', 'Płatki drożdżowe, mieszanki przypraw']],
      ['🔎 Jak czytać etykiety', ['Przekreślony kłos lub napis „bezglutenowy”: najpewniejsze', 'Zboża z glutenem są w składzie wyróżnione, np. pogrubione', '„Może zawierać gluten”: przy celiakii nie jedz']],
      ['🍴 W domu', ['Osobna deska, toster i sitko', 'Czyste patelnie i woda do makaronu', 'Masło roślinne i dżem w osobnych słoikach']],
      ['❗ Ważne', ['Zanim odstawisz gluten z powodu dolegliwości, zrób badania u lekarza. Po odstawieniu mogą wyjść fałszywie dobrze.', 'Dieta roślinna i bezglutenowa razem są mocno ograniczające. Warto porozmawiać z dietetykiem (żelazo, wapń, B12, białko).']]
    ],
    card: {
      pl: 'Nie mogę też jeść glutenu (pszenicy, żyta, jęczmienia). Proszę uważać na mąkę, sos sojowy i wspólne naczynia.',
      en: 'I also cannot eat gluten (wheat, rye, barley). Please watch out for flour, soy sauce and shared cooking utensils.',
      de: 'Außerdem darf ich kein Gluten essen (Weizen, Roggen, Gerste). Bitte achten Sie auf Mehl, Sojasoße und gemeinsam benutztes Kochgeschirr.',
      fr: 'Je ne peux pas non plus manger de gluten (blé, seigle, orge). Attention à la farine, à la sauce soja et aux ustensiles partagés.',
      es: 'Tampoco puedo comer gluten (trigo, centeno, cebada). Cuidado con la harina, la salsa de soja y los utensilios compartidos.',
      it: 'Inoltre non posso mangiare glutine (grano, segale, orzo). Attenzione a farina, salsa di soia e utensili in comune.',
      pt: 'Também não posso comer glúten (trigo, centeio, cevada). Atenção à farinha, ao molho de soja e aos utensílios partilhados.',
      nl: 'Ik mag ook geen gluten eten (tarwe, rogge, gerst). Let op met bloem, sojasaus en gedeeld keukengerei.',
      cs: 'Také nesmím jíst lepek (pšenici, žito, ječmen). Pozor prosím na mouku, sójovou omáčku a společné nádobí.',
      hr: 'Također ne smijem jesti gluten (pšenicu, raž, ječam). Molim pazite na brašno, umak od soje i zajednički pribor.',
      el: 'Επίσης δεν μπορώ να φάω γλουτένη (σιτάρι, σίκαλη, κριθάρι). Προσοχή στο αλεύρι, στη σάλτσα σόγιας και στα κοινά σκεύη.',
      uk: 'Також мені не можна глютен (пшеницю, жито, ячмінь). Будь ласка, зверніть увагу на борошно, соєвий соус і спільний посуд.'
    }
  };
})();
