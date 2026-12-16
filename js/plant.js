/* Zamienniki, „Czy to roślinne?” i karta dla kelnera. */
window.WIW = window.WIW || {};
(function () {
  WIW.swaps = [
    ['🥚 Jajka', [['W cieście', '1 jajko = 1 łyżka mielonego siemienia + 3 łyżki wody (odstaw na 5 minut) albo pół rozgniecionego banana.'], ['Piana', '3 łyżki płynu z puszki ciecierzycy (aquafaba) zamiast 1 białka. Ubijaj długo.'], ['„Jajecznica”', 'Tofu rozgniecione z kurkumą i czarną solą kala namak.'], ['Do panierki', 'Mąka wymieszana z wodą na rzadkie ciasto.']]],
    ['🥛 Mleko i śmietana', [['Mleko', 'Napój sojowy, owsiany lub migdałowy. Najlepiej wzbogacany w wapń i B12.'], ['Śmietanka', 'Mleczko kokosowe albo namoczone nerkowce zblendowane z wodą.'], ['Maślanka', '1 szklanka napoju sojowego + 1 łyżka soku z cytryny, odstaw na 5 minut.']]],
    ['🧈 Masło', [['Do pieczenia', 'Margaryna roślinna w tej samej ilości albo olej (około ¾ ilości masła).'], ['Do smarowania', 'Hummus, awokado, pasta z orzechów.']]],
    ['🧀 Ser', [['Serowy smak', 'Drożdże nieaktywne z mielonymi nerkowcami i solą.'], ['Twarożek', 'Tofu rozgniecione z jogurtem sojowym i szczypiorkiem.'], ['Sos serowy', 'Ugotowane ziemniaki i marchew zblendowane z drożdżami nieaktywnymi.']]],
    ['🥩 Mięso', [['Mielone', 'Soczewica, granulat sojowy albo drobno posiekane pieczarki z orzechami.'], ['Kotlet', 'Ciecierzyca lub fasola z kaszą.'], ['Boczek', 'Wędzone tofu w plasterkach, podpieczone z sosem sojowym i wędzoną papryką.']]],
    ['🍯 Miód i żelatyna', [['Miód', 'Syrop klonowy, z agawy albo daktylowy.'], ['Żelatyna', 'Agar: około 1 płaska łyżeczka na 500 ml płynu, trzeba zagotować. Sprawdź opakowanie.']]]
  ];
  /* [nazwa, ocena dla wegan: no / maybe / ok, wyjaśnienie] */
  WIW.hidden = [
    ['Żelatyna', 'no', 'Ze skór i kości zwierząt. Też dla wegetarian odpada.'], ['Podpuszczka zwierzęca (w serach)', 'no', 'Z żołądków cieląt. Wegetarianie szukają podpuszczki mikrobiologicznej.'],
    ['Koszenila, karmin (E120)', 'no', 'Czerwony barwnik z owadów.'], ['Szelak (E904)', 'no', 'Od owadów, nabłyszcza owoce i cukierki.'], ['Wosk pszczeli (E901)', 'no', 'Od pszczół.'],
    ['Serwatka, kazeina, laktoza', 'no', 'Z mleka.'], ['Albumina', 'no', 'Zwykle z jajek.'], ['Lizozym (E1105)', 'no', 'Najczęściej z jajek, bywa w serach.'], ['Smalec', 'no', 'Tłuszcz zwierzęcy.'], ['Karuk (w piwie i winie)', 'no', 'Z pęcherzy ryb, do klarowania.'],
    ['Sos Worcestershire', 'no', 'Zwykle zawiera anchois. Są wersje wegańskie.'], ['Sos rybny i ostrygowy', 'no', 'Z ryb i małży.'], ['Pesto klasyczne', 'no', 'Ma parmezan.'], ['Żelki', 'maybe', 'Często z żelatyną. Szukaj pektyny.'],
    ['Witamina D3', 'maybe', 'Często z lanoliny (z wełny). Bywa z porostów.'], ['Mono- i diglicerydy (E471)', 'maybe', 'Mogą być roślinne lub zwierzęce. Pytaj producenta.'], ['L-cysteina (E920)', 'maybe', 'W pieczywie, może pochodzić z piór.'],
    ['Aromat naturalny', 'maybe', 'Zwykle roślinny, ale nie zawsze.'], ['Wino i piwo', 'maybe', 'Bywają klarowane białkiem, żelatyną lub karukiem.'], ['Cukier', 'maybe', 'Buraczany (typowy w Polsce) jest roślinny. Trzcinowy bywa filtrowany węglem kostnym.'],
    ['Margaryna', 'maybe', 'Może mieć serwatkę lub witaminę D3.'], ['Chleb i bułki', 'maybe', 'Bywa mleko, jajko lub smalec.'], ['Ciemna czekolada', 'maybe', 'Sprawdź mleko w proszku i tłuszcz mleczny.'], ['Chipsy', 'maybe', 'Smakowe często mają serwatkę.'], ['Kostka rosołowa warzywna', 'maybe', 'Czasem z laktozą.'],
    ['Lecytyna (E322)', 'ok', 'Zwykle z soi lub słonecznika, rzadko z jajek (wtedy to napisane).'], ['Kwas mlekowy (E270)', 'ok', 'Mimo nazwy zwykle z fermentacji roślin.'], ['Masło kakaowe', 'ok', 'Tłuszcz z ziaren kakao, to nie masło.'], ['Mleczko kokosowe', 'ok', 'Roślinne.'], ['Agar, pektyna, guma guar', 'ok', 'Roślinne zagęstniki.'], ['Drożdże', 'ok', 'Uznawane za wegańskie.']
  ];
  /* [kod, flaga, nazwa PL, tekst wegański, tekst wegetariański] */
  WIW.cards = [
    ['pl', '🇵🇱', 'polski', 'Jestem na diecie wegańskiej. Nie jem mięsa, ryb, owoców morza, mleka, masła, sera, jajek ani miodu. Czy to danie ma któryś z tych składników?', 'Jestem wegetarianinem. Nie jem mięsa, ryb ani owoców morza, także bulionu z mięsa i żelatyny. Czy to danie ma któryś z tych składników?'],
    ['en', '🇬🇧', 'angielski', 'I am vegan. I do not eat meat, fish, seafood, milk, butter, cheese, eggs or honey. Does this dish contain any of these?', 'I am vegetarian. I do not eat meat, fish or seafood, including meat stock and gelatine. Does this dish contain any of these?'],
    ['de', '🇩🇪', 'niemiecki', 'Ich ernähre mich vegan. Ich esse kein Fleisch, keinen Fisch, keine Meeresfrüchte, keine Milch, keine Butter, keinen Käse, keine Eier und keinen Honig. Ist davon etwas in diesem Gericht?', 'Ich bin Vegetarier. Ich esse kein Fleisch, keinen Fisch und keine Meeresfrüchte, auch keine Fleischbrühe und keine Gelatine. Ist davon etwas in diesem Gericht?'],
    ['fr', '🇫🇷', 'francuski', 'Je suis végane. Je ne mange ni viande, ni poisson, ni fruits de mer, ni lait, ni beurre, ni fromage, ni œufs, ni miel. Ce plat en contient-il ?', 'Je suis végétarien. Je ne mange ni viande, ni poisson, ni fruits de mer, ni bouillon de viande, ni gélatine. Ce plat en contient-il ?'],
    ['es', '🇪🇸', 'hiszpański', 'Soy vegano. No como carne, pescado, marisco, leche, mantequilla, queso, huevos ni miel. ¿Este plato lleva alguno de estos ingredientes?', 'Soy vegetariano. No como carne, pescado ni marisco, tampoco caldo de carne ni gelatina. ¿Este plato lleva alguno de estos ingredientes?'],
    ['it', '🇮🇹', 'włoski', 'Sono vegano. Non mangio carne, pesce, frutti di mare, latte, burro, formaggio, uova né miele. Questo piatto contiene qualcuno di questi ingredienti?', 'Sono vegetariano. Non mangio carne, pesce o frutti di mare, neanche brodo di carne o gelatina. Questo piatto contiene qualcuno di questi ingredienti?'],
    ['pt', '🇵🇹', 'portugalski', 'Sou vegano. Não como carne, peixe, marisco, leite, manteiga, queijo, ovos nem mel. Este prato tem algum destes ingredientes?', 'Sou vegetariano. Não como carne, peixe nem marisco, nem caldo de carne ou gelatina. Este prato tem algum destes ingredientes?'],
    ['nl', '🇳🇱', 'niderlandzki', 'Ik ben veganist. Ik eet geen vlees, vis, zeevruchten, melk, boter, kaas, eieren of honing. Zit een van deze ingrediënten in dit gerecht?', 'Ik ben vegetariër. Ik eet geen vlees, vis of zeevruchten, ook geen vleesbouillon of gelatine. Zit een van deze ingrediënten in dit gerecht?'],
    ['cs', '🇨🇿', 'czeski', 'Jsem vegan. Nejím maso, ryby, mořské plody, mléko, máslo, sýr, vejce ani med. Obsahuje toto jídlo některou z těchto surovin?', 'Jsem vegetarián. Nejím maso, ryby ani mořské plody, ani masový vývar a želatinu. Obsahuje toto jídlo některou z těchto surovin?'],
    ['hr', '🇭🇷', 'chorwacki', 'Ja sam vegan. Ne jedem meso, ribu, plodove mora, mlijeko, maslac, sir, jaja ni med. Sadrži li ovo jelo neki od tih sastojaka?', 'Ja sam vegetarijanac. Ne jedem meso, ribu ni plodove mora, ni mesni temeljac ni želatinu. Sadrži li ovo jelo neki od tih sastojaka?'],
    ['el', '🇬🇷', 'grecki', 'Είμαι vegan. Δεν τρώω κρέας, ψάρι, θαλασσινά, γάλα, βούτυρο, τυρί, αυγά ή μέλι. Περιέχει αυτό το πιάτο κάτι από αυτά;', 'Είμαι χορτοφάγος. Δεν τρώω κρέας, ψάρι ή θαλασσινά, ούτε ζωμό κρέατος ή ζελατίνη. Περιέχει αυτό το πιάτο κάτι από αυτά;'],
    ['uk', '🇺🇦', 'ukraiński', 'Я веган. Я не їм м’яса, риби, морепродуктів, молока, вершкового масла, сиру, яєць і меду. Чи є щось із цього в цій страві?', 'Я вегетаріанець. Я не їм м’яса, риби та морепродуктів, а також м’ясного бульйону й желатину. Чи є щось із цього в цій страві?']
  ];
  /* kopia danych */
  var KEYS = ['wiw-v1', 'wiw-prod'], LISTS = ['shop', 'fav', 'mine'], MAPS = ['plan', 'log', 'goals', 'water', 'profile', 'days'];
  function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  WIW.backup = {
    make: function () {
      var data = {};
      KEYS.forEach(function (k) { var v = localStorage.getItem(k); if (v) data[k] = JSON.parse(v); });
      return JSON.stringify({ app: 'kuchnia-home-projekt', date: new Date().toISOString().slice(0, 10), data: data }, null, 1);
    },
    read: function (text) {
      var f; try { f = JSON.parse(text); } catch (e) { return null; }
      if (!obj(f) || f.app !== 'kuchnia-home-projekt' || !obj(f.data)) return null;
      var v = f.data['wiw-v1'], p = f.data['wiw-prod'];
      if (v !== undefined && (!obj(v) || LISTS.some(function (k) { return v[k] !== undefined && !Array.isArray(v[k]); }) || MAPS.some(function (k) { return v[k] !== undefined && !obj(v[k]); }))) return null;
      if (p !== undefined && (!obj(p) || Object.keys(p).some(function (c) { return !obj(p[c]) || typeof p[c].name !== 'string'; }))) return null;
      return v || p ? f : null;
    },
    restore: function (f) { KEYS.forEach(function (k) { if (f.data[k]) localStorage.setItem(k, JSON.stringify(f.data[k])); else localStorage.removeItem(k); }); }
  };
})();
