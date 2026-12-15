/* Dane: przepisy, wiedza, słowniki do sprawdzania składników */
window.WIW = window.WIW || {};
WIW.diets = {
  vegan: { name: 'Weganin', ico: '🌱', hue: 140, lead: 'Bez mięsa, ryb, nabiału, jajek i miodu. Gotowanie, pieczenie, smażenie – wszystko wolno.' },
  raw:   { name: 'Witarianin', ico: '🥕', hue: 28, lead: 'Tylko surowe, roślinne jedzenie. Nie podgrzewamy powyżej ok. 42 °C, żeby zachować witaminy i enzymy.' }
};

/* time: minuty, cat: kategoria */
WIW.recipes = [
  /* ===== WEGAŃSKIE ===== */
  { id: 'v1', diet: 'vegan', cat: 'Obiad', ico: '🍛', title: 'Curry z ciecierzycy i szpinaku', time: 30, serv: 3,
    ing: ['1 puszka ciecierzycy (400 g)', '2 garście świeżego szpinaku', '1 cebula', '2 ząbki czosnku', '1 puszka mleczka kokosowego', '1 łyżka curry', '1 łyżeczka kurkumy', '1 łyżka oleju', 'sól, pieprz', 'ryż do podania'],
    steps: ['Cebulę i czosnek posiekaj i zeszklij na oleju.', 'Dodaj curry i kurkumę, smaż minutę.', 'Wlej mleczko kokosowe, dodaj odsączoną ciecierzycę, gotuj 10 minut.', 'Wrzuć szpinak, mieszaj aż zwiędnie. Dopraw solą i pieprzem.', 'Podaj z ugotowanym ryżem.'] },
  { id: 'v2', diet: 'vegan', cat: 'Obiad', ico: '🍝', title: 'Spaghetti z sosem z soczewicy', time: 35, serv: 3,
    ing: ['250 g makaronu', '1 szklanka czerwonej soczewicy', '1 puszka pomidorów', '1 marchewka', '1 cebula', '2 ząbki czosnku', '1 łyżeczka oregano', 'oliwa, sól, pieprz'],
    steps: ['Cebulę, czosnek i marchewkę podsmaż na oliwie.', 'Dodaj soczewicę, pomidory, oregano i pół szklanki wody.', 'Gotuj 20 minut, aż soczewica zmięknie. Dopraw.', 'Ugotuj makaron, polej sosem.'] },
  { id: 'v3', diet: 'vegan', cat: 'Śniadanie', ico: '🍳', title: 'Tofucznica z kurkumą', time: 15, serv: 2,
    ing: ['200 g tofu naturalnego', '½ łyżeczki kurkumy', '1 łyżka oleju', '2 łyżki drożdży nieaktywnych (opcjonalnie)', 'szczypiorek', 'sól, czarna sól kala namak (opcjonalnie)', 'pieprz'],
    steps: ['Tofu rozgnieć widelcem na grudki.', 'Podsmaż na oleju 3–4 minuty z kurkumą.', 'Dopraw solą (kala namak daje smak „jajka”), pieprzem, posyp szczypiorkiem.'] },
  { id: 'v4', diet: 'vegan', cat: 'Śniadanie', ico: '🥣', title: 'Owsianka z bananem i masłem orzechowym', time: 10, serv: 1,
    ing: ['½ szklanki płatków owsianych', '1 szklanka mleka roślinnego', '1 banan', '1 łyżka masła orzechowego', 'cynamon'],
    steps: ['Płatki ugotuj w mleku roślinnym 5 minut.', 'Dodaj pokrojonego banana i masło orzechowe.', 'Posyp cynamonem.'] },
  { id: 'v5', diet: 'vegan', cat: 'Zupa', ico: '🍲', title: 'Krem z pieczonej dyni', time: 45, serv: 4,
    ing: ['1 mała dynia (ok. 800 g)', '1 cebula', '2 ząbki czosnku', '500 ml bulionu warzywnego', '100 ml mleczka kokosowego', 'oliwa, sól, pieprz, odrobina chili'],
    steps: ['Dynię pokrój, skrop oliwą i piecz 30 minut w 200 °C.', 'Cebulę z czosnkiem zeszklij, dodaj dynię i bulion, gotuj 10 minut.', 'Zblenduj na gładko, dodaj mleczko kokosowe i dopraw.'] },
  { id: 'v6', diet: 'vegan', cat: 'Obiad', ico: '🥙', title: 'Falafel z hummusem', time: 40, serv: 3,
    ing: ['1 puszka ciecierzycy', '1 cebula', '2 ząbki czosnku', 'pęczek natki pietruszki', '2 łyżki mąki', '1 łyżeczka kminu rzymskiego', 'sól', 'hummus i warzywa do podania'],
    steps: ['Wszystkie składniki zblenduj na grubszą masę.', 'Formuj kulki, ułóż na blasze.', 'Piecz 25 minut w 190 °C, w połowie obróć.', 'Podaj z hummusem i surówką.'] },
  { id: 'v7', diet: 'vegan', cat: 'Deser', ico: '🍫', title: 'Mus czekoladowy z awokado', time: 10, serv: 2,
    ing: ['2 dojrzałe awokado', '3 łyżki kakao', '3 łyżki syropu klonowego', '3 łyżki mleka roślinnego', 'szczypta soli'],
    steps: ['Wszystko zblenduj na gładki krem.', 'Schłodź przynajmniej 30 minut.'] },
  { id: 'v8', diet: 'vegan', cat: 'Przekąska', ico: '🥪', title: 'Kanapki z pastą z białej fasoli', time: 10, serv: 2,
    ing: ['1 puszka białej fasoli', '2 łyżki oliwy', '1 ząbek czosnku', 'sok z ½ cytryny', 'sól, pieprz', 'pieczywo, ogórek, rzodkiewka'],
    steps: ['Fasolę z oliwą, czosnkiem i cytryną zblenduj.', 'Dopraw. Smaruj na pieczywie i dodaj warzywa.'] },
  /* ===== WITARIAŃSKIE (surowe) ===== */
  { id: 'r1', diet: 'raw', cat: 'Śniadanie', ico: '🥤', title: 'Zielony koktajl ze szpinakiem', time: 5, serv: 1,
    ing: ['2 garście szpinaku', '1 banan', '1 jabłko', '1 szklanka wody lub mleka migdałowego', 'sok z ½ cytryny'],
    steps: ['Wszystko zblenduj na gładko.', 'Pij od razu, najlepiej świeże.'] },
  { id: 'r2', diet: 'raw', cat: 'Obiad', ico: '🍝', title: 'Makaron z cukinii z sosem pomidorowym', time: 15, serv: 2,
    ing: ['2 cukinie', '4 dojrzałe pomidory', '6 suszonych pomidorów (bez dodatków)', '1 ząbek czosnku', 'garść bazylii', '2 łyżki oliwy tłoczonej na zimno', 'sól'],
    steps: ['Cukinie zetrzyj na „spaghetti” spiralizerem lub obieraczką.', 'Pomidory, suszone pomidory, czosnek, bazylię i oliwę zblenduj na sos.', 'Polej makaron, wymieszaj, podaj od razu.'] },
  { id: 'r3', diet: 'raw', cat: 'Deser', ico: '🍰', title: 'Surowy sernik z nerkowców', time: 30, serv: 6,
    ing: ['Spód: 1 szklanka daktyli, 1 szklanka migdałów', 'Krem: 2 szklanki nerkowców (moczone 4 godz.)', '½ szklanki soku z cytryny', '½ szklanki miodu palmowego lub daktyli', '½ szklanki oleju kokosowego (roztopionego w cieple dłoni)', 'owoce do dekoracji'],
    steps: ['Spód: daktyle i migdały zmiel w malakserze, wciśnij w formę.', 'Krem: nerkowce odsącz, zblenduj z resztą składników na gładko.', 'Wylej na spód, wstaw do lodówki na 4–6 godzin (lub zamrażarki na 2).', 'Udekoruj owocami.'] },
  { id: 'r4', diet: 'raw', cat: 'Śniadanie', ico: '🥣', title: 'Pudding chia z malinami', time: 10, serv: 1,
    ing: ['3 łyżki nasion chia', '¾ szklanki mleka migdałowego', '1 łyżeczka syropu z daktyli', 'garść malin'],
    steps: ['Chia wymieszaj z mlekiem i syropem.', 'Odstaw na 2 godziny (lub na noc) w lodówce.', 'Dodaj maliny.'] },
  { id: 'r5', diet: 'raw', cat: 'Obiad', ico: '🥗', title: 'Sałatka z awokado, rukolą i pomidorkami', time: 10, serv: 2,
    ing: ['1 awokado', '2 garście rukoli', '10 pomidorków koktajlowych', '2 łyżki pestek słonecznika', 'sok z ½ cytryny', '2 łyżki oliwy', 'sól'],
    steps: ['Wszystko pokrój i wymieszaj.', 'Skrop cytryną i oliwą, posól.'] },
  { id: 'r6', diet: 'raw', cat: 'Przekąska', ico: '🍬', title: 'Kulki mocy z daktyli i kakao', time: 15, serv: 12,
    ing: ['1 szklanka daktyli', '½ szklanki orzechów włoskich', '2 łyżki kakao surowego', 'wiórki kokosowe do obtoczenia'],
    steps: ['Daktyle, orzechy i kakao zmiel w malakserze na lepką masę.', 'Formuj kulki, obtocz w wiórkach.', 'Trzymaj w lodówce.'] },
  { id: 'r7', diet: 'raw', cat: 'Zupa', ico: '🥒', title: 'Chłodnik z ogórka i awokado', time: 10, serv: 2,
    ing: ['2 ogórki', '1 awokado', 'pęczek kopru', '1 ząbek czosnku', 'sok z ½ cytryny', '½ szklanki wody', 'sól'],
    steps: ['Zblenduj wszystko na gładką zupę.', 'Schłodź i podawaj z koperkiem.'] },
  { id: 'r8', diet: 'raw', cat: 'Przekąska', ico: '🥕', title: 'Surówka z marchewki, jabłka i orzechów', time: 10, serv: 2,
    ing: ['3 marchewki', '1 jabłko', '1 garść orzechów włoskich', 'sok z ½ cytryny', '1 łyżka oleju lnianego'],
    steps: ['Marchewkę i jabłko zetrzyj na tarce.', 'Dodaj posiekane orzechy, cytrynę i olej, wymieszaj.'] }
];

/* Wiedza */
WIW.knowledge = {
  vegan: [
    { t: 'Czego unikać', ico: '🚫', items: ['mięso, drób, ryby, owoce morza', 'mleko, ser, jogurt, masło, śmietana, maślanka', 'jajka (także w makaronach, ciastach, majonezie)', 'miód, pyłek pszczeli, propolis', 'żelatyna, kolagen, smalec, łój', 'barwnik E120 (koszenila), szelak E904'] },
    { t: 'Zamienniki', ico: '🔁', items: ['mleko → mleko owsiane, sojowe, migdałowe, kokosowe', 'jajko w ciastach → rozgnieciony banan, siemię lniane z wodą, aquafaba (woda z ciecierzycy)', 'ser → ser z nerkowców, tofu wędzone, drożdże nieaktywne', 'miód → syrop klonowy, z agawy, daktylowy', 'żelatyna → agar-agar'] },
    { t: 'Na co uważać (składniki, o których łatwo zapomnieć)', ico: '🧐', items: ['witamina B12: trzeba suplementować lub jeść produkty wzbogacane', 'żelazo: soczewica, ciecierzyca, szpinak (z witaminą C, np. cytryną)', 'wapń: napoje roślinne wzbogacane, tahini, brokuł, jarmuż', 'kwasy omega-3: siemię lniane, orzechy włoskie, olej lniany', 'witamina D: suplement w sezonie jesienno-zimowym'] },
    { t: 'Dobre źródła białka', ico: '💪', items: ['tofu, tempeh, seitan', 'soczewica, ciecierzyca, fasola', 'płatki owsiane, komosa ryżowa', 'orzechy, pestki, masła orzechowe'] }
  ],
  raw: [
    { t: 'Zasady witarianizmu', ico: '📜', items: ['jemy surowe, roślinne produkty', 'nie podgrzewamy powyżej ok. 42 °C', 'dużo świeżych owoców, warzyw, orzechów, nasion, kiełków', 'dopuszczalne: suszenie w niskiej temperaturze, blendowanie, fermentowanie'] },
    { t: 'Czego unikać', ico: '🚫', items: ['wszystko gotowane, smażone i pieczone', 'mięso, ryby, nabiał, jajka', 'rafinowany cukier, biała mąka, konserwanty', 'pasteryzowane soki i sklepowe przetwory'] },
    { t: 'Na co uważać', ico: '🧐', items: ['witamina B12: suplementuj, tego nie da się uzupełnić samą dietą surową', 'witamina D: słońce lub suplement', 'żelazo i cynk: pestki dyni, sezam, orzechy, kiełki', 'kalorie: dodawaj orzechy, awokado i suszone owoce, żeby nie tracić wagi', 'strączki jedz w formie kiełków (surowa fasola jest toksyczna!)', 'przy ciąży, dzieciach i chorobach skonsultuj dietę z lekarzem lub dietetykiem'] },
    { t: 'Przydatny sprzęt', ico: '🛠', items: ['mocny blender', 'dehydrator (suszarka do żywności)', 'sokowirówka lub wyciskarka wolnoobrotowa', 'spiralizer do „makaronu” z warzyw', 'słoiki do kiełkowania'] }
  ]
};

/* Słowniki do „Czy to mogę?” – małe litery, fragmenty słów */
WIW.animal = [
  ['mięs', 'mięso'], ['wieprz', 'wieprzowina'], ['wołow', 'wołowina'], ['kurczak', 'kurczak'], ['drób', 'drób'], ['indyk', 'indyk'], ['szynk', 'szynka'], ['boczek', 'boczek'], ['kiełbas', 'kiełbasa'], ['parówk', 'parówki'], ['salami', 'salami'], ['ryb', 'ryba'], ['łosoś', 'ryba'], ['tuńczyk', 'ryba'], ['dorsz', 'ryba'], ['śledź', 'ryba'], ['krewetk', 'owoce morza'], ['owoce morza', 'owoce morza'],
  ['mleko', 'nabiał'], ['mleczn', 'nabiał'], ['ser ', 'nabiał'], ['ser,', 'nabiał'], ['ser', 'nabiał (ser)'], ['twaróg', 'nabiał'], ['jogurt', 'nabiał'], ['masło', 'nabiał (masło)'], ['śmietan', 'nabiał'], ['maślank', 'nabiał'], ['kefir', 'nabiał'], ['serwatk', 'nabiał'], ['kazein', 'nabiał'], ['laktoz', 'nabiał'], ['mozzarell', 'nabiał'], ['parmezan', 'nabiał'],
  ['jajk', 'jajka'], ['jaj ', 'jajka'], ['jajeczn', 'jajka'], ['żółtko', 'jajka'], ['białko jaj', 'jajka'], ['majonez', 'zwykle zawiera jajka'], ['albumin', 'jajka'], ['lizozym', 'jajka'],
  ['miód', 'miód'], ['miod', 'miód'], ['propolis', 'produkt pszczeli'], ['pyłek', 'produkt pszczeli'], ['mleczko pszczel', 'produkt pszczeli'],
  ['żelatyn', 'żelatyna'], ['kolagen', 'kolagen'], ['smalec', 'tłuszcz zwierzęcy'], ['łój', 'tłuszcz zwierzęcy'], ['e120', 'koszenila (owady)'], ['koszenil', 'koszenila (owady)'], ['karmin', 'koszenila (owady)'], ['e904', 'szelak (owady)'], ['szelak', 'szelak (owady)'], ['e441', 'żelatyna'], ['e542', 'kości zwierząt'], ['e631', 'może być zwierzęcy'], ['e901', 'wosk pszczeli'], ['wosk pszczel', 'wosk pszczeli']
];
/* Tylko dla witarianina: rzeczy obrobione cieplnie lub przetworzone */
WIW.cooked = [
  ['gotowan', 'gotowane'], ['ugotowan', 'gotowane'], ['smażon', 'smażone'], ['pieczon', 'pieczone'], ['upieczon', 'pieczone'], ['prażon', 'prażone'], ['grillowan', 'grillowane'], ['pasteryz', 'pasteryzowane'], ['makaron', 'zwykle gotowany'], ['ryż', 'zwykle gotowany'], ['chleb', 'pieczone'], ['bułk', 'pieczone'], ['pieczyw', 'pieczone'], ['ciasto', 'pieczone'], ['ciastk', 'pieczone'], ['frytk', 'smażone'], ['chips', 'smażone'], ['konserw', 'przetworzone'], ['puszk', 'zwykle gotowane'], ['cukier', 'rafinowany cukier'], ['mąka', 'mąka (gotuje się ją)'], ['mąki', 'mąka (gotuje się ją)'], ['sól jodow', 'przetworzone'], ['ocet spirytus', 'przetworzone'], ['sos sojowy', 'przetworzone (fermentowane i podgrzewane)'], ['tofu', 'przetworzone (gotowane)'], ['seitan', 'przetworzone'], ['kawa', 'palona'], ['herbata czarn', 'przetworzona'], ['czekolad', 'zwykle prażona i przetworzona']
];
