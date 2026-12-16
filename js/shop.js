/* Zakupy: działy sklepu i produkty do szybkiego dodania. */
window.WIW = window.WIW || {};
(function () {
  /* początki słów bez polskich znaków; kolejność = pierwszeństwo */
  var RULES = [
    ['🧂 Przyprawy, sosy, tłuszcze', 'sos|sosu|przypraw|sol |soli |pieprz|bulion|kostk|ocet|octu|olej|oliw|musztard|keczup|majonez|koncentrat|passat|cynamon|oregano|kurkum|curry|majeran|lisc laur|ziele'],
    ['🌾 Suche: mąki, kasze, pieczywo, bakalie', 'mak[aiu] |maki |maka |skrobi|kasz|ryz|platk|makaron|chleb|bulk|tortill|drozdz|proszek|proszku|soda|sody|cukier|cukru|miod|kakao|czekolad|orzech|migdal|siemi|siemien|pestk|sezam|slonecznik|rodzyn|daktyl|ciecierzyc|soczewic|fasol|groch|komos|babk|ksantan|wafl|zelatyn|kokosow|wiork'],
    ['🥛 Nabiał, jajka i zamienniki', 'jaj|mlek|mlecz|masl|smietan|jogurt|kefir|twar|ser |sera |sery |serek|serka|mozzarell|feta|fety |parmezan|maslank|mascarpone|ricott'],
    ['🫘 Białko roślinne', 'tofu|tempeh|seitan|hummus|strak|edamame|granulat|roslinn[ea] kotlet'],
    ['🥕 Warzywa i owoce', 'ziemniak|batat|marchew|marchw|cebul|czosn|pomidor|ogor|papryk|kapust|brokul|kalafior|cukini|dyni|burak|szpinak|salat|pieczark|grzyb|pietruszk|seler|por |pora |pory |jabl|banan|truskaw|malin|borow|owoc|cytryn|awokado|kukurydz|koper|kopru|szczypior|natk|bazyli|imbir|grusz|rzodkiew|warzyw|wisni|sliw|pomaran']
  ];
  var OTHER = '🛍️ Pozostałe';
  WIW.shopCats = [RULES[4][0], RULES[2][0], RULES[3][0], RULES[1][0], RULES[0][0], OTHER];
  function has(text, stems) { return new RegExp(' (' + stems + ')').test(' ' + WIW.plain(text) + ' '); }
  WIW.shopCat = function (t) { for (var i = 0; i < RULES.length; i++) if (has(t, RULES[i][1])) return RULES[i][0]; return OTHER; };
  WIW.shopQuick = [
    ['🥕 Warzywa i owoce', ['ziemniaki', 'marchew', 'cebula', 'czosnek', 'pomidory', 'ogórki', 'papryka', 'brokuł', 'szpinak', 'sałata', 'pieczarki', 'jabłka', 'banany', 'cytryny', 'awokado']],
    ['🫘 Białko roślinne', ['tofu naturalne', 'tofu wędzone', 'tempeh', 'ciecierzyca', 'soczewica', 'fasola', 'hummus']],
    ['🥛 Zamienniki nabiału', ['mleko owsiane', 'mleko sojowe', 'jogurt sojowy', 'mleczko kokosowe', 'drożdże nieaktywne']],
    ['🌾 Suche i pieczywo', ['chleb', 'makaron', 'ryż', 'kasza gryczana', 'kasza jaglana', 'płatki owsiane', 'orzechy włoskie', 'migdały', 'siemię lniane', 'pestki dyni', 'daktyle']],
    ['🧂 Przyprawy i inne', ['olej', 'oliwa', 'sól', 'pieprz', 'sos sojowy', 'tahini', 'passata pomidorowa', 'syrop klonowy', 'kawa', 'herbata']]
  ];

})();
