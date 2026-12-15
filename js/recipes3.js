/* Wegetarianin (nabiał i jajka dozwolone) i frutarianin (owoce, orzechy, nasiona) */
WIW.diets.veg = { name: 'Wegetarianin', ico: '🧀', hue: 215, lead: 'Bez mięsa i ryb. Nabiał, jajka i miód są dozwolone.' };
WIW.diets.fruit = { name: 'Frutarianin', ico: '🍎', hue: 345, lead: 'Owoce (także botaniczne, jak pomidor, ogórek, awokado), orzechy i nasiona. Najlepiej surowe.' };
WIW.recipes.push(
  { id: 'g1', diet: 'veg', cat: 'Śniadanie', ico: '🍳', title: 'Jajecznica ze szczypiorkiem', time: 10, serv: 2,
    ing: ['4 jajka', '1 łyżka masła', '3 łyżki szczypiorku', 'sól, pieprz', 'pieczywo do podania'],
    steps: ['Rozpuść masło na patelni.', 'Wbij jajka, dopraw i smaż na małym ogniu, mieszając, aż się zetną.', 'Posyp szczypiorkiem, podaj z pieczywem.'] },
  { id: 'g2', diet: 'veg', cat: 'Śniadanie', ico: '🥚', title: 'Omlet z warzywami i serem', time: 15, serv: 2,
    ing: ['4 jajka', '1 papryka', '1 pomidor', '50 g sera żółtego', '1 łyżka oleju', 'sól, pieprz, zioła'],
    steps: ['Warzywa pokrój w kostkę, krótko podsmaż.', 'Jajka roztrzep z solą i pieprzem, wlej na patelnię.', 'Gdy omlet się zetnie, posyp serem i zioła, złóż na pół.'] },
  { id: 'g3', diet: 'veg', cat: 'Obiad', ico: '🍝', title: 'Zapiekanka makaronowa ze szpinakiem i serem', time: 40, serv: 4,
    ing: ['300 g makaronu', '300 g szpinaku (może mrożony)', '200 g sera feta lub mozzarelli', '200 ml śmietanki', '2 ząbki czosnku', 'sól, pieprz, gałka muszkatołowa'],
    steps: ['Makaron ugotuj al dente.', 'Szpinak podsmaż z czosnkiem, dodaj śmietankę i przyprawy.', 'Wymieszaj z makaronem, przełóż do naczynia, posyp serem.', 'Zapiekaj 20 minut w 190 °C.'] },
  { id: 'g4', diet: 'veg', cat: 'Śniadanie', ico: '🥞', title: 'Naleśniki z twarogiem i owocami', time: 30, serv: 3,
    ing: ['1 szklanka mąki', '1 szklanka mleka', '2 jajka', 'szczypta soli', '250 g twarogu', '2 łyżki miodu lub cukru', 'truskawki lub borówki'],
    steps: ['Z mąki, mleka, jajek i soli zrób ciasto, usmaż cienkie naleśniki.', 'Twaróg rozgnieć z miodem.', 'Nadziewaj naleśniki, podaj z owocami.'] },
  { id: 'g5', diet: 'veg', cat: 'Obiad', ico: '🥔', title: 'Kopytka ze śmietaną i szczypiorkiem', time: 45, serv: 4,
    ing: ['1 kg ziemniaków', '1 jajko', '1 szklanka mąki', 'sól', 'śmietana, szczypiorek, masło do podania'],
    steps: ['Ugotuj i przeciśnij ziemniaki, ostudź.', 'Dodaj jajko, mąkę i sól, zagnieć ciasto.', 'Formuj wałki, pokrój ukośnie.', 'Gotuj 2–3 minuty od wypłynięcia, polej masłem, podaj ze śmietaną.'] },
  { id: 'g6', diet: 'veg', cat: 'Zupa', ico: '🥒', title: 'Zupa ogórkowa', time: 40, serv: 4,
    ing: ['4 ogórki kiszone', '3 ziemniaki', '1 marchewka', '1 pietruszka', '1 l bulionu warzywnego', '3 łyżki śmietany', 'koperek, sól, pieprz'],
    steps: ['Warzywa pokrój, ugotuj w bulionie 15 minut.', 'Ogórki zetrzyj na tarce, dodaj do zupy z odrobiną zalewy.', 'Gotuj 10 minut, zabiel śmietaną, posyp koperkiem.'] },
  { id: 'g7', diet: 'veg', cat: 'Przekąska', ico: '🥗', title: 'Sałatka grecka', time: 10, serv: 2,
    ing: ['2 pomidory', '1 ogórek', '1 papryka', '½ czerwonej cebuli', '150 g sera feta', 'oliwki', '3 łyżki oliwy', 'oregano, sól'],
    steps: ['Warzywa pokrój w grube kawałki.', 'Dodaj oliwki i pokruszoną fetę.', 'Skrop oliwą, posyp oregano.'] },
  { id: 'g8', diet: 'veg', cat: 'Śniadanie', ico: '🍳', title: 'Szakszuka z jajkami', time: 25, serv: 2,
    ing: ['1 puszka pomidorów', '1 papryka', '1 cebula', '2 ząbki czosnku', '4 jajka', '1 łyżeczka kuminu', 'oliwa, sól, pieprz, natka pietruszki'],
    steps: ['Cebulę, czosnek i paprykę podsmaż, dodaj kumin i pomidory.', 'Gotuj 10 minut, zrób 4 wgłębienia.', 'Wbij jajka, przykryj i duś 5–7 minut do ścięcia białka.', 'Posyp natką, jedz z pieczywem.'] },
  { id: 'g9', diet: 'veg', cat: 'Obiad', ico: '🥬', title: 'Placki z cukinii z jogurtem', time: 25, serv: 3,
    ing: ['2 cukinie', '2 jajka', '4 łyżki mąki', '50 g sera', 'sól, pieprz', 'olej do smażenia', 'jogurt naturalny z czosnkiem'],
    steps: ['Cukinię zetrzyj, odciśnij sok.', 'Wymieszaj z jajkami, mąką, serem i przyprawami.', 'Smaż małe placki po 3 minuty z każdej strony.', 'Podaj z sosem jogurtowym.'] },
  { id: 'g10', diet: 'veg', cat: 'Deser', ico: '🍰', title: 'Sernik klasyczny', time: 90, serv: 10,
    ing: ['1 kg twarogu sernikowego', '5 jajek', '¾ szklanki cukru', '1 budyń waniliowy', '100 g masła', '200 g herbatników'],
    steps: ['Herbatniki pokrusz, wymieszaj z roztopionym masłem, wyłóż spód formy.', 'Twaróg utrzyj z cukrem, jajkami i budyniem.', 'Wylej na spód, piecz ok. 60 minut w 170 °C.', 'Zostaw w wyłączonym piekarniku do ostygnięcia.'] },

  { id: 'f1', diet: 'fruit', cat: 'Śniadanie', ico: '🍓', title: 'Sałatka owocowa z miętą', time: 10, serv: 2,
    ing: ['2 jabłka', '1 pomarańcza', '1 kiwi', 'garść winogron', 'garść borówek', 'sok z ½ limonki', 'świeża mięta'],
    steps: ['Owoce pokrój w kostkę.', 'Wymieszaj z sokiem z limonki i posiekaną miętą.', 'Jedz od razu.'] },
  { id: 'f2', diet: 'fruit', cat: 'Śniadanie', ico: '🥭', title: 'Smoothie mango-banan', time: 5, serv: 1,
    ing: ['1 mango', '1 banan', '½ szklanki wody kokosowej lub soku pomarańczowego', 'garść mrożonych malin'],
    steps: ['Wszystko zblenduj na gładko.', 'Pij od razu.'] },
  { id: 'f3', diet: 'fruit', cat: 'Obiad', ico: '🥑', title: 'Awokado z pomidorami i oliwą', time: 10, serv: 2,
    ing: ['2 awokado', '3 pomidory', 'sok z ½ cytryny', '2 łyżki oliwy', 'sól, bazylia'],
    steps: ['Awokado i pomidory pokrój w plastry.', 'Ułóż naprzemiennie, skrop cytryną i oliwą, posól.', 'Udekoruj bazylią.'] },
  { id: 'f4', diet: 'fruit', cat: 'Przekąska', ico: '🥑', title: 'Guacamole z papryką', time: 10, serv: 2,
    ing: ['2 awokado', '1 pomidor', '½ czerwonej papryki', 'sok z 1 limonki', 'kolendra, sól', 'papryka i ogórek w słupkach do maczania'],
    steps: ['Awokado rozgnieć widelcem.', 'Dodaj posiekany pomidor, paprykę, limonkę i kolendrę.', 'Podaj ze słupkami warzyw.'] },
  { id: 'f5', diet: 'fruit', cat: 'Zupa', ico: '🍅', title: 'Gazpacho', time: 10, serv: 3,
    ing: ['6 dojrzałych pomidorów', '1 ogórek', '1 czerwona papryka', '2 łyżki oliwy', 'sok z ½ cytryny', 'sól, bazylia'],
    steps: ['Wszystkie składniki zblenduj.', 'Dopraw, schłodź w lodówce.', 'Podaj z bazylią.'] },
  { id: 'f6', diet: 'fruit', cat: 'Obiad', ico: '🥒', title: 'Sałatka z ogórka, pomidora i oliwek', time: 10, serv: 2,
    ing: ['2 ogórki', '3 pomidory', '10 oliwek', '2 łyżki oliwy', 'sok z cytryny', 'sól, zioła'],
    steps: ['Ogórki i pomidory pokrój, dodaj oliwki.', 'Zalej oliwą z cytryną, posól, posyp ziołami.'] },
  { id: 'f7', diet: 'fruit', cat: 'Przekąska', ico: '🍉', title: 'Arbuz z miętą i limonką', time: 5, serv: 3,
    ing: ['½ małego arbuza', 'sok z 1 limonki', 'garść mięty'],
    steps: ['Arbuza pokrój w kostkę.', 'Skrop limonką i posyp posiekaną miętą.', 'Schłodź przed podaniem.'] },
  { id: 'f8', diet: 'fruit', cat: 'Deser', ico: '🍨', title: 'Lody z mrożonych owoców', time: 5, serv: 2,
    ing: ['3 zamrożone banany', '1 szklanka mrożonych truskawek lub mango', '2–3 łyżki wody kokosowej'],
    steps: ['Zblenduj zamrożone owoce na gładki krem, dolewając odrobinę wody kokosowej.', 'Jedz od razu lub zamroź na 30 minut.'] },
  { id: 'f9', diet: 'fruit', cat: 'Deser', ico: '🍫', title: 'Krem z awokado, banana i daktyli', time: 10, serv: 2,
    ing: ['2 awokado', '1 banan', '4 daktyle', 'sok z ½ pomarańczy', 'wiórki kokosowe do posypania'],
    steps: ['Wszystko zblenduj na gładko.', 'Schłodź 30 minut, posyp wiórkami.'] },
  { id: 'f10', diet: 'fruit', cat: 'Przekąska', ico: '🌰', title: 'Kulki z daktyli, orzechów i moreli', time: 15, serv: 12,
    ing: ['1 szklanka daktyli', '½ szklanki migdałów', '½ szklanki suszonych moreli (bez siarki)', 'wiórki kokosowe do obtoczenia'],
    steps: ['Wszystko zmiel w malakserze na lepką masę.', 'Formuj kulki, obtocz w wiórkach.', 'Trzymaj w lodówce.'] }
);
WIW.knowledge.veg = [
  { t: 'Zasady', ico: '📜', items: ['bez mięsa, drobiu, ryb i owoców morza', 'nabiał, jajka i miód są dozwolone', 'uważaj na ukrytą żelatynę (galaretki, żelki, niektóre jogurty) i smalec', 'część serów jest robiona z podpuszczką zwierzęcą – szukaj „ser wegetariański”'] },
  { t: 'Dobre źródła białka', ico: '💪', items: ['jajka, twaróg, jogurt grecki, sery', 'strączki: soczewica, ciecierzyca, fasola', 'tofu, tempeh', 'orzechy i nasiona'] },
  { t: 'Na co uważać', ico: '🧐', items: ['żelazo: soczewica, szpinak, jajka (z witaminą C)', 'witamina B12: jajka i nabiał pomagają, ale warto zbadać poziom', 'cynk i jod: orzechy, pestki dyni, jajka, sól jodowana', 'omega-3: siemię lniane, orzechy włoskie, olej rzepakowy'] }
];
WIW.knowledge.fruit = [
  { t: 'Zasady frutarianizmu', ico: '📜', items: ['jemy głównie owoce – także botaniczne: pomidor, ogórek, papryka, cukinia, awokado, dynia, oliwki', 'orzechy i nasiona', 'najlepiej na surowo; nie zrywamy całych roślin (korzeni, liści)', 'bez zbóż, strączków, nabiału, mięsa, jajek'] },
  { t: 'Czego unikać', ico: '🚫', items: ['produkty odzwierzęce', 'zboża, pieczywo, makarony', 'strączki (fasola, soczewica)', 'warzywa korzeniowe i liściaste (marchew, ziemniak, sałata)', 'smażone, pieczone i mocno przetworzone potrawy'] },
  { t: 'Na co uważać', ico: '⚠️', items: ['to dieta bardzo restrykcyjna – łatwo o niedobory białka, B12, wapnia, żelaza, cynku i omega-3', 'witaminę B12 trzeba suplementować', 'dodawaj dużo orzechów, nasion i awokado, żeby mieć białko i tłuszcze', 'przy ciąży, dzieciach i chorobach przewlekłych skonsultuj się z lekarzem lub dietetykiem', 'kwaśne owoce mogą szkodzić szkliwu – płucz usta wodą po jedzeniu'] }
];
/* Sprawdzanie składników dla frutarianina: warzywa liściaste/korzeniowe, zboża, strączki */
WIW.notfruit = [
  ['ziemniak', 'bulwa'], ['marchew', 'warzywo korzeniowe'], ['cebul', 'warzywo'], ['czosnek', 'warzywo'], ['kapust', 'warzywo'], ['burak', 'warzywo korzeniowe'], ['szpinak', 'warzywo liściaste'], ['sałat', 'warzywo liściaste'], ['rukol', 'warzywo liściaste'], ['brokuł', 'warzywo'], ['kalafior', 'warzywo'], ['seler', 'warzywo'], ['pietruszk', 'warzywo'], ['por ', 'warzywo'], ['rzodkiew', 'warzywo'], ['jarmuż', 'warzywo liściaste'],
  ['mąk', 'zboże'], ['ryż', 'zboże'], ['płatki', 'zboże'], ['kasz', 'zboże'], ['makaron', 'zboże'], ['chleb', 'zboże'], ['pieczyw', 'zboże'], ['owsian', 'zboże'], ['pszenn', 'zboże'], ['kukurydz', 'zboże'],
  ['fasol', 'strączek'], ['soczewic', 'strączek'], ['ciecierzyc', 'strączek'], ['groch', 'strączek'], ['soj', 'strączek'], ['tofu', 'strączek'], ['hummus', 'strączek'],
  ['grzyb', 'grzyb'], ['pieczark', 'grzyb'], ['cukier', 'rafinowany cukier'], ['syrop', 'przetworzone']
];
