/* Wiedza oparta na źródłach + orientacyjne źródła witamin i minerałów w przepisach */
WIW.sources = [
  ['Rozporządzenie UE 1169/2011: dzienne wartości referencyjne', 'https://eur-lex.europa.eu/eli/reg/2011/1169/oj/pol'],
  ['Academy of Nutrition and Dietetics (2025): diety wegetariańskie i wegańskie dla dorosłych', 'https://pubmed.ncbi.nlm.nih.gov/39923894/'],
  ['Przegląd: składniki odżywcze w dietach wegetariańskich (B12, D, omega-3, wapń, żelazo, cynk)', 'https://pubmed.ncbi.nlm.nih.gov/21139125/'],
  ['Health Canada: uwagi do diet wegetariańskich', 'https://www.canada.ca/en/health-canada/services/food-guide/explore/dietary-guidelines/applying/considerations-vegetarian-diets.html'],
  ['Niska masa kostna przy długiej diecie surowej (badanie, 2005)', 'https://pubmed.ncbi.nlm.nih.gov/15795346/'],
  ['Witamina B12 u osób na diecie surowej (badanie, 2022)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9105765'],
  ['Veganhealth.org: dieta surowa, zalecenia oparte na dowodach', 'https://veganhealth.org/raw-food-vegan-diets/'],
  ['Cleveland Clinic: dieta frutariańska – czy jest bezpieczna?', 'https://health.clevelandclinic.org/fruitarian-diet-is-it-safe-or-really-healthy-for-you']
];
WIW.knowledge.vegan = [
  { t: 'Czego unikać', ico: '🚫', items: ['mięso, drób, ryby, owoce morza', 'mleko, ser, jogurt, masło, śmietana', 'jajka (także w makaronach, ciastach, majonezie)', 'miód, pyłek pszczeli, propolis', 'żelatyna, kolagen, smalec, łój', 'barwnik E120 (koszenila), szelak E904'] },
  { t: 'Zamienniki', ico: '🔁', items: ['mleko → mleko owsiane, sojowe, migdałowe, kokosowe', 'jajko w ciastach → rozgnieciony banan, siemię lniane z wodą, aquafaba', 'ser → ser z nerkowców, wędzone tofu, drożdże nieaktywne', 'miód → syrop klonowy, z agawy, daktylowy', 'żelatyna → agar-agar'] },
  { t: 'Co mówią badania', ico: '🔬', items: ['według stanowiska Academy of Nutrition and Dietetics (2025) odpowiednio zaplanowana dieta wegańska może być pełnowartościowa u dorosłych', 'kluczowe jest „odpowiednie zaplanowanie”: urozmaicenie i dbanie o poniższe składniki'] },
  { t: 'Na co zwrócić uwagę', ico: '🧐', items: ['witamina B12: nie ma jej w pożywieniu roślinnym. Potrzebna suplementacja lub produkty wzbogacane', 'witamina D: w sezonie jesienno-zimowym zwykle potrzebny suplement', 'jod: sól jodowana lub suplement; algi mogą zawierać zbyt dużo', 'omega-3 (DHA/EPA): siemię lniane i orzechy włoskie dają formę ALA; DHA/EPA są w suplementach z alg', 'wapń: napoje roślinne wzbogacane, tahini, brokuł, jarmuż, tofu', 'żelazo: soczewica, ciecierzyca, szpinak. Łącz z witaminą C (np. cytryną). Potrzeby są wyższe niż u mięsożerców', 'cynk: pestki dyni, strączki, kasze. Fityniany ograniczają wchłanianie, pomaga moczenie i kiełkowanie'] },
  { t: 'Dobre źródła białka', ico: '💪', items: ['tofu, tempeh, seitan', 'soczewica, ciecierzyca, fasola', 'płatki owsiane, komosa ryżowa', 'orzechy, pestki, masła orzechowe'] }
];
WIW.knowledge.raw = [
  { t: 'Zasady witarianizmu', ico: '📜', items: ['jemy surowe, roślinne produkty: owoce, warzywa, orzechy, nasiona, kiełki', 'zasada „nie podgrzewamy powyżej ok. 42 °C” to umowa przyjęta w tej diecie, nie naukowa granica', 'dozwolone: suszenie w niskiej temperaturze, blendowanie, fermentowanie'] },
  { t: 'Czego unikać', ico: '🚫', items: ['wszystko gotowane, smażone i pieczone', 'mięso, ryby, nabiał, jajka', 'rafinowany cukier, biała mąka, konserwanty'] },
  { t: 'Co mówią badania', ico: '🔬', items: ['badań nad dietą surową jest mało i są małe, więc wnioski są ostrożne', 'badanie z 2005 r.: osoby na długiej diecie surowej miały niższą masę kostną w kręgosłupie i biodrze', 'badanie z 2022 r.: B12 było dużo wyższe u osób, które ją suplementowały; u połowy badanych podwyższona homocysteina', 'starsze badanie: u ok. 30% kobiet na diecie surowej występowały zaburzenia lub brak miesiączki', 'możliwa erozja szkliwa od dużej ilości kwaśnych owoców i soków'] },
  { t: 'Na co uważać', ico: '⚠️', items: ['witamina B12: z surowych roślin praktycznie nie da się jej uzupełnić. Suplementuj', 'witamina D, selen, cynk, żelazo, omega-3: częste niedobory. Warto badać krew', 'kalorie: dodawaj orzechy, awokado i suszone owoce, żeby nie tracić wagi', 'surowe strączki są toksyczne. Jedz tylko kiełki lub właściwie przygotowane', 'przy ciąży, karmieniu, dzieciach i chorobach: skonsultuj z lekarzem lub dietetykiem', 'po kwaśnych owocach płucz usta wodą'] },
  { t: 'Przydatny sprzęt', ico: '🛠', items: ['mocny blender', 'dehydrator (suszarka do żywności)', 'sokowirówka lub wyciskarka', 'spiralizer do „makaronu” z warzyw', 'słoiki do kiełkowania'] }
];
WIW.knowledge.veg = [
  { t: 'Zasady', ico: '📜', items: ['bez mięsa, drobiu, ryb i owoców morza', 'nabiał, jajka i miód są dozwolone', 'uważaj na ukrytą żelatynę (galaretki, żelki, niektóre jogurty) i smalec', 'część serów jest robiona z podpuszczką zwierzęcą. Szukaj „ser wegetariański”'] },
  { t: 'Co mówią badania', ico: '🔬', items: ['Academy of Nutrition and Dietetics (2025): odpowiednio zaplanowana dieta wegetariańska może być pełnowartościowa i korzystna dla zdrowia', 'przeglądy wskazują składniki wymagające uwagi: B12, D, omega-3, wapń, żelazo, cynk'] },
  { t: 'Na co uważać', ico: '🧐', items: ['żelazo: z roślin wchłania się słabiej; zalecane spożycie dla wegetarian jest wyższe. Łącz z witaminą C. Kobiety miesiączkujące mają największe potrzeby', 'cynk: fityniany z pełnych ziaren ograniczają wchłanianie; źródła: strączki, kasze, nasiona, sery', 'B12: jajka i nabiał pomagają, ale warto badać poziom', 'omega-3: siemię lniane, orzechy włoskie, chia; DHA/EPA z alg w ciąży i dla dzieci', 'jod: sól jodowana, nabiał, jajka'] },
  { t: 'Dobre źródła białka', ico: '💪', items: ['jajka, twaróg, jogurt grecki, sery', 'strączki: soczewica, ciecierzyca, fasola', 'tofu, tempeh', 'orzechy i nasiona'] }
];
WIW.knowledge.fruit = [
  { t: 'Zasady frutarianizmu', ico: '📜', items: ['jemy głównie owoce, także botaniczne: pomidor, ogórek, papryka, cukinia, awokado, dynia, oliwki', 'orzechy i nasiona', 'najlepiej na surowo; nie zrywamy całych roślin (korzeni, liści)', 'bez zbóż, strączków, nabiału, mięsa i jajek'] },
  { t: 'Co mówią dietetycy', ico: '🔬', items: ['Cleveland Clinic i inni dietetycy opisują tę dietę jako bardzo wymagającą i zalecają ostrożność', 'częste niedobory: B12, wapń, witamina D, jod, omega-3 i białko', 'duża ilość cukru z owoców jest niebezpieczna przy cukrzycy i stanie przedcukrzycowym', 'możliwa utrata masy mięśniowej, a nie tylko tłuszczu', 'restrykcyjność może sprzyjać zaburzeniom odżywiania', 'dla dzieci dietetycy jej nie zalecają'] },
  { t: 'Czego unikać', ico: '🚫', items: ['produkty odzwierzęce', 'zboża, pieczywo, makarony', 'strączki (fasola, soczewica)', 'warzywa korzeniowe i liściaste (marchew, ziemniak, sałata)', 'smażone, pieczone i mocno przetworzone potrawy'] },
  { t: 'Na co uważać', ico: '⚠️', items: ['to bardzo wymagająca dieta, więc dobrze ją planować. B12 trzeba suplementować', 'dodawaj dużo orzechów, nasion i awokado dla białka i tłuszczów', 'kwaśne owoce szkodzą szkliwu: płucz usta wodą po jedzeniu', 'przy ciąży, dzieciach, cukrzycy i chorobach przewlekłych dieta wymaga rozmowy z lekarzem lub dietetykiem'] }
];

/* Orientacyjne źródła składników: [etykieta, [słowa w składnikach]] */
WIW.nutrientTags = [
  ['wit. C', ['pomarańcz', 'cytryn', 'limonk', 'papryk', 'kiwi', 'truskawk', 'malin', 'pomidor', 'brokuł', 'mango', 'ananas', 'jarmuż', 'borówk']],
  ['wit. A', ['marchew', 'marchewk', 'dyni', 'mango', 'szpinak', 'papryk', 'pomidor', 'morel', 'brzoskwin', 'melon']],
  ['żelazo', ['soczewic', 'ciecierzyc', 'fasol', 'szpinak', 'tofu', 'kasz', 'pestki dyni', 'pestek dyni', 'kakao', 'tahini', 'sezam', 'jarmuż', 'natk']],
  ['wapń', ['tahini', 'sezam', 'brokuł', 'jarmuż', 'tofu', 'migdał', 'figi', 'ser', 'jogurt', 'twaróg', 'twarogu', 'feta', 'fety', 'mleko', 'śmietan', 'mozzarell', 'parmezan']],
  ['magnez', ['migdał', 'nerkowc', 'kakao', 'banan', 'daktyl', 'pestki dyni', 'pestek dyni', 'szpinak', 'płatki owsian', 'kasz', 'orzech']],
  ['potas', ['banan', 'awokado', 'daktyl', 'pomidor', 'ziemniak', 'melon', 'arbuz', 'pomarańcz', 'szpinak']],
  ['błonnik', ['płatki owsian', 'soczewic', 'ciecierzyc', 'fasol', 'jabłk', 'gruszk', 'daktyl', 'chia', 'siemi', 'malin', 'figi', 'kasz', 'awokado', 'śliw']],
  ['folian', ['szpinak', 'soczewic', 'ciecierzyc', 'fasol', 'burak', 'buraki', 'buraków', 'brokuł', 'awokado', 'pomarańcz', 'rukol', 'sałat']],
  ['cynk', ['pestki dyni', 'pestek dyni', 'soczewic', 'ciecierzyc', 'kasz', 'nerkowc', 'sezam', 'tahini', 'ser ', 'jajk']],
  ['omega-3 (ALA)', ['siemi', 'orzechów włoskich', 'orzechy włoskie', 'chia', 'olej lniany', 'oleju lnianego']],
  ['wit. E', ['migdał', 'orzech', 'słonecznik', 'awokado', 'oliw']],
  ['wit. K', ['szpinak', 'brokuł', 'jarmuż', 'natk', 'sałat', 'rukol', 'bazyli', 'kapust']],
  ['B12', ['jajk', 'mleko', 'ser ', 'sera', 'jogurt', 'twaróg', 'twarogu', 'feta', 'fety', 'mozzarell', 'parmezan', 'śmietan', 'mascarpone']],
  ['jod', ['jajk', 'mleko', 'jogurt', 'nori', 'twaróg']]
];
