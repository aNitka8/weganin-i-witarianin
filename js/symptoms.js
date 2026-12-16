/* Niedobory witamin i minerałów: [nazwa, objawy, źródła roślinne, na co uważać] */
window.WIW = window.WIW || {};
WIW.symptoms = [
  ['Żelazo', 'zmęczenie, bladość, zadyszka, zawroty i ból głowy, zimne dłonie i stopy, wypadanie włosów, łamliwe paznokcie', 'soczewica, fasola, ciecierzyca, pestki dyni, kasza gryczana, natka; łącz z witaminą C', 'Przed suplementem zrób badanie (morfologia, ferrytyna). Nadmiar żelaza szkodzi.'],
  ['Witamina B12', 'zmęczenie, osłabienie, mrowienie i drętwienie rąk i stóp, kłopoty z pamięcią i równowagą, obniżony nastrój, pieczenie języka', 'tylko produkty wzbogacane i suplement', 'Na diecie wegańskiej suplement jest konieczny. Niedobór może trwale uszkodzić nerwy.'],
  ['Witamina D', 'bóle kości i mięśni, osłabienie mięśni, częstsze zmęczenie; często brak wyraźnych objawów', 'słońce, produkty wzbogacane, grzyby naświetlane UV', 'Jesienią i zimą zwykle potrzebny suplement. Nie przesadzaj z dawką.'],
  ['Wapń', 'długo brak objawów, potem słabsze kości i łatwiejsze złamania; przy dużym braku skurcze i mrowienie', 'tofu z wapniem, wzbogacane napoje roślinne, mak, sezam, tahini, jarmuż', 'O stanie kości mówi lekarz i badanie gęstości kości, sam poziom we krwi nie wystarcza.'],
  ['Magnez', 'brak apetytu, nudności, zmęczenie, osłabienie; przy większym braku skurcze, drętwienie, mrowienie, kołatanie serca', 'pestki dyni, migdały, kakao, kasza gryczana, strączki, zielone liście', 'Skurcze mają też inne przyczyny. Przy chorych nerkach suplement tylko z lekarzem.'],
  ['Potas', 'osłabienie mięśni, skurcze, zmęczenie, zaparcia, kołatanie serca', 'banany, ziemniaki, pomidory, suszone morele, fasola, awokado', 'Nie bierz tabletek z potasem na własną rękę, zwłaszcza przy chorych nerkach i lekach na serce.'],
  ['Cynk', 'częste infekcje, wolne gojenie ran, gorszy smak i węch, wypadanie włosów, zmiany skórne', 'pestki dyni, strączki, kasze, orzechy nerkowca; moczenie i kiełkowanie pomaga', 'Długie branie dużych dawek zaburza gospodarkę miedzią.'],
  ['Jod', 'powiększona tarczyca (wole), zmęczenie, uczucie zimna, przybieranie na wadze, ospałość', 'sól jodowana, suplement; algi bardzo ostrożnie', 'Przy chorobach tarczycy suplement tylko po rozmowie z lekarzem.'],
  ['Selen', 'osłabienie mięśni, zmęczenie, słabsza odporność; niedobór jest rzadki', 'orzechy brazylijskie (1–2 sztuki wystarczą), kasze, strączki', 'Łatwo przesadzić: nadmiar psuje włosy i paznokcie.'],
  ['Omega-3', 'sucha skóra; objawy są niejasne i trudno po nich rozpoznać niedobór', 'siemię lniane, chia, orzechy włoskie, olej rzepakowy; DHA i EPA z alg', 'Przy lekach rozrzedzających krew zapytaj lekarza o suplement.'],
  ['Kwas foliowy (B9)', 'zmęczenie, osłabienie, bladość, nadżerki w ustach, rozdrażnienie', 'zielone liście, strączki, brokuły, buraki', 'Ważny przed ciążą i w ciąży. Duże dawki mogą ukryć brak B12.'],
  ['Witamina A', 'gorsze widzenie o zmroku, suche oczy, sucha skóra, częstsze infekcje', 'marchew, dynia, bataty, jarmuż (beta-karoten) z odrobiną tłuszczu', 'Nadmiar witaminy A z suplementów jest groźny, szczególnie w ciąży.'],
  ['Witamina C', 'krwawiące dziąsła, łatwe siniaki, wolne gojenie, zmęczenie, bóle stawów', 'papryka, czarna porzeczka, natka, kiwi, truskawki, kiszona kapusta', 'Duże dawki mogą dawać biegunkę i sprzyjać kamieniom nerkowym.'],
  ['Witamina E', 'rzadki niedobór: osłabienie mięśni, drętwienie, kłopoty ze wzrokiem', 'migdały, pestki słonecznika, oleje roślinne', 'Duże dawki zwiększają ryzyko krwawień.'],
  ['Witamina K', 'łatwe siniaki, krwawienia z nosa i dziąseł', 'jarmuż, szpinak, sałata, brokuły', 'Przy lekach rozrzedzających krew (np. warfaryna) nie zmieniaj jej ilości bez lekarza.'],
  ['Witamina B1', 'zmęczenie, brak apetytu, drażliwość, mrowienie, osłabienie mięśni', 'pełne ziarna, strączki, pestki słonecznika', 'Większe ryzyko przy częstym piciu alkoholu.'],
  ['Witamina B2', 'pękające kąciki ust, zaczerwieniony język, ból gardła, podrażnione oczy', 'płatki drożdżowe, migdały, grzyby, zielone liście', 'Takie same objawy daje czasem brak żelaza lub innych witamin B.'],
  ['Witamina B3', 'zmiany skórne po słońcu, biegunka, zmęczenie, kłopoty z pamięcią; rzadkie', 'orzeszki ziemne, grzyby, strączki, pełne ziarna', 'Duże dawki mogą szkodzić wątrobie.'],
  ['Witamina B6', 'pękające usta, stany zapalne skóry, obniżony nastrój, słabsza odporność', 'banany, ziemniaki, ciecierzyca, pistacje', 'Za duże dawki uszkadzają nerwy (mrowienie, drętwienie).'],
  ['Biotyna (B7)', 'przerzedzone włosy, wysypka, łamliwe paznokcie; niedobór jest rzadki', 'orzechy, nasiona, bataty, grzyby', 'Suplement potrafi zafałszować wyniki badań krwi. Powiedz o nim w laboratorium.'],
  ['Białko', 'słabsze mięśnie, częstsze infekcje, obrzęki, wolne gojenie, wypadanie włosów', 'tofu, tempeh, strączki, orzechy, pestki, komosa ryżowa', 'Na diecie surowej i owocowej łatwo jeść go za mało.']
];
WIW.symptomLinks = [
  ['NIH: karty witamin i minerałów (po angielsku)', 'https://ods.od.nih.gov/factsheets/list-all/'],
  ['Narodowe Centrum Edukacji Żywieniowej', 'https://ncez.pzh.gov.pl/']
];
