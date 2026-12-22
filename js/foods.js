/* Tabela produktów (na 100 g, wartości typowe, zaokrąglone) i gramatura składników przepisów.
   Kolumny: nazwa | kcal | białko | węglowodany | tłuszcz | cukry | błonnik | wit.C mg | wit.D µg | B12 µg | foliany µg | żelazo mg | wapń mg | magnez mg | typowa porcja g */
window.WIW = window.WIW || {};
WIW.nutrients = [ // nazwa, jednostka, dzienna wartość referencyjna dla dorosłego (UE 1169/2011; błonnik 25 g)
  ['Kalorie', 'kcal', 2000], ['Białko', 'g', 50], ['Węglowodany', 'g', 260], ['Tłuszcz', 'g', 70], ['w tym cukry', 'g', 90],
  ['Błonnik', 'g', 25], ['Witamina C', 'mg', 80], ['Witamina D', 'µg', 5], ['Witamina B12', 'µg', 2.5], ['Kwas foliowy', 'µg', 200],
  ['Żelazo', 'mg', 14], ['Wapń', 'mg', 800], ['Magnez', 'mg', 375]
];
WIW.foods = {};
`egg|Jajko|143|12.6|0.7|9.5|0.4|0|0|2|0.9|47|1.8|56|12|55
butter|Masło|717|0.9|0.1|81|0.1|0|0|1.5|0.17|3|0|24|2|10
milk|Mleko 2%|50|3.4|4.8|2|4.8|0|1|0|0.45|5|0|120|11|250
yogurt|Jogurt naturalny|61|3.5|4.7|3.3|4.7|0|0.5|0.1|0.4|7|0.1|121|12|150
greek|Jogurt grecki|97|9|4|5|4|0|0|0|0.75|5|0|100|11|150
quark|Twaróg|120|17|3.5|4|3.5|0|0|0.1|0.9|20|0.2|90|10|100
cream|Śmietanka 18%|195|2.7|3.6|19|3.6|0|0|0.3|0.3|4|0|100|10|30
cheese|Ser żółty|356|25|1.3|28|0.5|0|0|0.6|1.5|18|0.2|720|28|30
feta|Ser feta|264|14|4|21|4|0|0|0.4|1.7|32|0.7|490|19|50
mozza|Mozzarella|280|22|2.2|20|1|0|0|0.4|2.3|7|0.4|505|20|60
parm|Parmezan|392|36|3.2|26|0.8|0|0|0.5|1.2|7|0.8|1180|44|15
rice|Ryż suchy|360|7|79|0.7|0.1|1.3|0|0|0|8|0.8|10|25|60
ricecake|Wafle ryżowe|387|8|82|2.8|0.9|4|0|0|0|21|1.5|11|130|10
ricenoodle|Makaron ryżowy|360|6|80|0.6|0|1.6|0|0|0|3|0.7|18|12|60
gfpasta|Makaron bezglutenowy|357|7|79|1.5|0.5|2|0|0|0|10|1|10|30|80
riceflour|Mąka ryżowa|366|6|80|1.4|0.1|2.4|0|0|0|4|0.4|10|35|30
riceflakes|Płatki ryżowe|360|7|79|0.8|0.1|1.3|0|0|0|8|0.8|10|25|30
buckflour|Mąka gryczana|335|12.6|71|3.1|2.6|10|0|0|0|54|4|41|251|30
buckwheat|Kasza gryczana sucha|343|13|72|3.4|0|10|0|0|0|30|2.2|18|231|60
millet|Kasza jaglana sucha|378|11|73|4.2|1.7|8.5|0|0|0|85|3|8|114|60
oats|Płatki owsiane|379|13|67|6.5|1|10|0|0|0|32|4.3|52|138|40
potstarch|Mąka ziemniaczana|357|0.3|86|0.1|0|0|0|0|0|0|0.5|20|3|20
tapioca|Mąka z tapioki|358|0.2|89|0|3|0.9|0|0|0|4|1.6|20|1|20
potato|Ziemniaki|77|2|17|0.1|0.8|2.2|20|0|0|15|0.8|12|23|150
bread|Chleb bezglutenowy|250|4|47|5|4|5|0|0|0|20|1|40|25|40
popcorn|Kukurydza na popcorn (ziarno)|387|13|78|4.5|0.9|15|0|0|0|31|3.2|7|144|30
tortilla|Tortilla kukurydziana|218|5.7|45|2.9|0.9|6|0|0|0|5|1.2|81|72|30
carrot|Marchew|41|0.9|10|0.2|4.7|2.8|6|0|0|19|0.3|33|12|80
parsley|Pietruszka (korzeń)|55|2|12|0.6|3|4|17|0|0|67|0.8|50|27|60
celery|Seler|42|1.5|9|0.3|1.6|1.8|8|0|0|8|0.7|43|20|60
onion|Cebula|40|1.1|9|0.1|4.2|1.7|7|0|0|19|0.2|23|10|80
garlic|Czosnek|149|6.4|33|0.5|1|2.1|31|0|0|3|1.7|181|25|5
tomato|Pomidor|18|0.9|3.9|0.2|2.6|1.2|14|0|0|15|0.3|10|11|120
canned|Pomidory z puszki|24|1.2|4|0.3|3|1.4|10|0|0|10|0.6|30|11|200
cucumber|Ogórek|15|0.7|3.6|0.1|1.7|0.5|3|0|0|7|0.3|16|13|150
pickle|Ogórek kiszony|12|0.6|2|0.1|1|1|2|0|0|8|0.4|33|9|60
pepper|Papryka|31|1|6|0.3|4.2|2.1|128|0|0|46|0.4|7|12|150
zucchini|Cukinia|17|1.2|3.1|0.3|2.5|1|18|0|0|24|0.4|16|18|200
broccoli|Brokuł|34|2.8|7|0.4|1.7|2.6|89|0|0|63|0.7|47|21|150
spinach|Szpinak|23|2.9|3.6|0.4|0.4|2.2|28|0|0|194|2.7|99|79|50
cabbage|Kapusta|25|1.3|6|0.1|3.2|2.5|36|0|0|43|0.5|40|12|100
lettuce|Sałata|15|1.4|2.9|0.2|0.8|1.3|9|0|0|38|0.9|36|13|50
radish|Rzodkiewka|16|0.7|3.4|0.1|1.9|1.6|15|0|0|25|0.3|25|10|20
chives|Zielenina (szczypiorek, natka)|35|3|5|0.6|1.5|3|60|0|0|110|2|100|40|10
mushroom|Pieczarki|22|3.1|3.3|0.3|2|1|2|0.2|0.04|17|0.5|3|9|100
pumpkin|Dynia|26|1|6.5|0.1|2.8|0.5|9|0|0|16|0.8|21|12|200
olives|Oliwki|145|1|4|15|0|3.3|1|0|0|0|3.3|88|4|20
chickpea|Ciecierzyca (z puszki)|130|7|20|2.4|3|6|1|0|0|60|1.8|45|35|120
beans|Fasola (z puszki)|110|7|20|0.5|1|7|1|0|0|80|2|35|40|120
tahini|Tahini|595|17|21|54|0.5|9|0|0|0|98|9|426|95|15
oil|Olej / oliwa|884|0|0|100|0|0|0|0|0|0|0.1|0|0|10
coconutmilk|Mleczko kokosowe|197|2|3|21|2|0|1|0|0|14|3.3|18|46|100
coconutoil|Olej kokosowy|892|0|0|99|0|0|0|0|0|0|0|0|0|10
broth|Bulion|8|0.6|0.8|0.3|0.4|0|0|0|0|2|0.1|8|3|250
apple|Jabłko|52|0.3|14|0.2|10|2.4|5|0|0|3|0.1|6|5|180
banana|Banan|89|1.1|23|0.3|12|2.6|9|0|0|20|0.3|5|27|120
strawberry|Truskawki|32|0.7|7.7|0.3|4.9|2|59|0|0|24|0.4|16|13|150
raspberry|Maliny|52|1.2|12|0.7|4.4|6.5|26|0|0|21|0.7|25|22|100
blueberry|Borówki / jagody|57|0.7|14|0.3|10|2.4|10|0|0|6|0.3|6|6|100
orange|Pomarańcza|47|0.9|12|0.1|9|2.4|53|0|0|30|0.1|40|10|180
lemon|Sok z cytryny / limonki|22|0.4|7|0.2|2.5|0.3|39|0|0|20|0.1|6|6|20
avocado|Awokado|160|2|9|15|0.7|6.7|10|0|0|81|0.6|12|29|100
walnut|Orzechy włoskie|654|15|14|65|2.6|6.7|1|0|0|98|2.9|98|158|20
peanutbutter|Masło orzechowe|590|25|20|50|9|6|0|0|0|74|1.9|49|168|20
chia|Nasiona chia|486|17|42|31|0|34|1.6|0|0|49|7.7|631|335|15
flax|Siemię lniane|534|18|29|42|1.6|27|0.6|0|0|87|5.7|255|392|10
psyllium|Babka płesznik|200|2|85|0.5|0|78|0|0|0|0|1|200|30|10
sunflower|Słonecznik (pestki)|584|21|20|51|2.6|8.6|1|0|0|227|5.3|78|325|20
pumpkinseed|Pestki dyni|559|30|11|49|1.4|6|2|0|0|58|8.8|46|592|20
sesame|Sezam|573|18|23|50|0.3|12|0|0|0|97|14.6|975|351|10
cocoa|Kakao|228|20|58|14|1.8|33|0|0|0|32|14|128|499|10
chocolate|Czekolada gorzka|546|7.8|46|31|35|10|0|0|0|12|8|56|146|20
sugar|Cukier|400|0|100|0|100|0|0|0|0|0|0|1|0|5
honey|Miód|304|0.3|82|0|82|0.2|0.5|0|0|2|0.4|6|2|12
maple|Syrop klonowy|260|0|67|0|60|0|0|0|0|0|0.1|102|21|20
juice|Sok owocowy 100%|45|0.4|11|0.1|9|0.2|30|0|0|20|0.2|11|10|250
yeast|Drożdże suche|325|40|41|7.6|0|27|0|0|0|2340|2.2|30|54|7
tofu|Tofu|120|13|2.5|7|0.6|1|0|0|0|25|2.5|200|50|100
lentils|Soczewica czerwona sucha|350|24|60|1.5|2|11|1|0|0|200|7|40|60|50
pasta|Makaron pszenny|355|12|72|1.5|3|3|0|0|0|20|1.3|20|50|80
ramen|Makaron ramen|360|10|72|2|2|3|0|0|0|20|1.5|20|30|75
flour|Mąka pszenna|360|10|74|1.2|0.5|3|0|0|0|26|1.2|17|25|30
wheatbread|Chleb / bułka|260|8.5|50|2.5|4|4|0|0|0|40|2|40|35|40
tortillaw|Tortilla pszenna|310|8|52|8|2|3|0|0|0|30|2|90|20|60
kasha|Kasza jęczmienna|350|10|74|2|0.8|15|0|0|0|23|3|33|130|60
plantmilk|Mleko roślinne|40|1.5|4|1.8|2.5|0.5|0|0|0|10|0.4|20|15|250
peas|Groszek / kiełki|60|5|9|0.5|3|4|12|0|0|60|1.3|30|30|50
corn|Kukurydza z puszki|80|3|16|1.2|4|2.4|4|0|0|40|0.5|3|20|80
soy|Sos sojowy|60|8|6|0|1|1|0|0|0|15|2|20|40|15
miso|Pasta miso|200|12|26|6|6|5|0|0|0|19|2.5|57|48|20
dates|Daktyle suszone|282|2.5|75|0.4|63|8|0.4|0|0|19|1|39|43|20
raisins|Rodzynki|300|3|79|0.5|59|3.7|2|0|0|5|1.9|50|32|20
apricots|Suszone morele|241|3.4|63|0.5|53|7|1|0|0|10|2.7|55|32|20
prunes|Suszone śliwki|240|2.2|64|0.4|38|7|1|0|0|4|0.9|43|41|20
almonds|Migdały|579|21|22|50|4.4|12.5|0|0|0|44|3.7|269|270|20
cashews|Orzechy nerkowca|553|18|30|44|6|3.3|0|0|0|25|6.7|37|292|20
hazelnuts|Orzechy laskowe|628|15|17|61|4.3|9.7|6|0|0|113|4.7|114|163|20
coconut|Wiórki kokosowe|660|7|24|65|7|16|1|0|0|9|3.3|26|90|10
coconutwater|Woda kokosowa|19|0.7|3.7|0.2|2.6|1.1|2|0|0|3|0.3|24|25|250
datesyrup|Syrop daktylowy / miód palmowy|290|1|72|0.3|63|1|0|0|0|5|1|40|40|20
mango|Mango|60|0.8|15|0.4|14|1.6|36|0|0|43|0.2|11|10|200
kiwi|Kiwi|61|1.1|15|0.5|9|3|93|0|0|25|0.3|34|17|75
grapes|Winogrona|69|0.7|18|0.2|15|0.9|3|0|0|2|0.4|10|7|100
pear|Gruszka|57|0.4|15|0.1|10|3.1|4|0|0|7|0.2|9|7|170
peach|Brzoskwinia|39|0.9|10|0.3|8|1.5|7|0|0|4|0.3|6|9|150
melon|Melon|34|0.8|8|0.2|8|0.9|37|0|0|21|0.2|9|12|200
watermelon|Arbuz|30|0.6|8|0.2|6|0.4|8|0|0|3|0.2|7|10|300
pineapple|Ananas|50|0.5|13|0.1|10|1.4|48|0|0|18|0.3|13|12|150
figs|Figi świeże|74|0.8|19|0.3|16|2.9|2|0|0|6|0.4|35|17|50
beet|Burak|43|1.6|10|0.2|7|2.8|5|0|0|109|0.8|16|23|100
cauli|Kalafior|25|1.9|5|0.3|1.9|2|48|0|0|57|0.4|22|15|200
arugula|Rukola|25|2.6|3.7|0.7|2|1.6|15|0|0|97|1.5|160|47|20
sauerkraut|Kapusta kiszona|19|0.9|4.3|0.1|1.8|2.9|15|0|0|24|1.5|30|13|100
nori|Nori (płat)|300|40|40|3|1|30|40|0|0|1000|11|280|300|3
ginger|Imbir|80|1.8|18|0.8|1.7|2|5|0|0|11|0.6|16|43|5
nutyeast|Drożdże nieaktywne|380|50|36|7|0|25|0|0|0|2000|4|30|200|5
margarine|Margaryna roślinna|717|0.2|0.7|81|0|0|0|5|0|0|0|3|2|10
vegancheese|Ser wegański|300|2|20|23|0|2|0|0|0|0|0.2|200|10|30
paste|Koncentrat pomidorowy|82|4.3|19|0.5|12|4|22|0|0|12|3|36|42|20
sundried|Suszone pomidory|258|14|56|3|38|12|39|0|0|68|9|110|194|20
biscuits|Herbatniki / biszkopty|430|8|75|11|25|2|0|0|0|10|2|40|20|30
mascarpone|Mascarpone|429|4|4|44|4|0|0|0.3|0.5|4|0.1|90|10|50
cream30|Śmietanka 30%|292|2|3|30|3|0|0|0.5|0.2|4|0|80|8|30
camembert|Camembert|300|20|0.5|24|0.5|0|0|0.4|1.3|62|0.3|390|20|60
jam|Dżem / żurawina|250|0.4|62|0.1|50|2|5|0|0|3|0.3|10|5|20
pudding|Budyń w proszku|370|0.5|91|0.2|10|0|0|0|0|0|0.5|10|5|40
coffee|Kawa (napar)|2|0.1|0|0|0|0|0|0|0|2|0|2|3|250
capers|Aquafaba|20|1|3|0.2|1|0|0|0|0|10|0.3|10|5|30
cocoamilk|Mleko owsiane sklepowe|45|1|7|1.5|4|0.8|0|0|0|5|0.2|10|10|250`.split('\n').forEach(function (line) {
  var p = line.split('|');
  WIW.foods[p[0]] = { name: p[1], v: p.slice(2, 15).map(Number), portion: Number(p[15]) };
});
/* gramy składników na CAŁY przepis */
WIW.grams = {
v33:'pumpkin 500,apple 300,orange 100,lemon 15,sugar 60',
v1:'chickpea 240,spinach 60,onion 80,garlic 10,coconutmilk 400,oil 10',v2:'pasta 250,lentils 200,canned 400,carrot 80,onion 80,garlic 10,oil 15',v3:'tofu 200,oil 10,nutyeast 10,chives 10',v4:'oats 45,plantmilk 250,banana 120,peanutbutter 16',v5:'pumpkin 800,onion 80,garlic 10,broth 500,coconutmilk 100,oil 15',v6:'chickpea 360,onion 80,garlic 10,chives 30,flour 20,tahini 50,oil 40',v7:'avocado 280,cocoa 21,maple 60,plantmilk 45',v8:'beans 240,oil 20,garlic 5,lemon 20,wheatbread 120,cucumber 100,radish 50',
r1:'spinach 60,banana 120,apple 180,plantmilk 250,lemon 20',r2:'zucchini 400,tomato 480,sundried 30,garlic 5,oil 20',r3:'dates 170,almonds 140,cashews 260,lemon 120,datesyrup 150,coconutoil 100,raspberry 100',r4:'chia 36,plantmilk 190,datesyrup 7,raspberry 60',r5:'avocado 140,arugula 40,tomato 170,sunflower 20,lemon 20,oil 20',r6:'dates 170,walnut 50,cocoa 14,coconut 20',r7:'cucumber 300,avocado 140,chives 30,garlic 5,lemon 20',r8:'carrot 240,apple 180,walnut 30,lemon 20,oil 10',
v9:'flour 300,oil 30,potato 600,tofu 150,onion 120',v10:'broth 1000,canned 400,carrot 160,parsley 60,rice 90,coconutmilk 100',v11:'sauerkraut 500,cabbage 300,tofu 200,mushroom 200,onion 80,paste 30,prunes 40,oil 20',v12:'potato 900,onion 60,flour 30,oil 50',v13:'beans 240,rice 40,oats 45,garlic 5,wheatbread 280,lettuce 40,tomato 100,pickle 60',v14:'beans 240,corn 240,canned 400,pepper 150,onion 80,garlic 10,oil 15',v15:'flour 130,plantmilk 250,oil 10,strawberry 200,maple 40',v16:'canned 400,pepper 150,onion 80,garlic 10,tofu 200,oil 15',v17:'beans 240,cocoa 45,maple 160,coconutoil 50,chocolate 30',v18:'cabbage 900,millet 180,mushroom 200,onion 80,canned 400,oil 20',
r9:'beet 250,apple 180,lemon 15,oil 20,walnut 30',r10:'avocado 280,tomato 120,onion 25,lemon 20,carrot 100,celery 60,cucumber 100',r11:'blueberry 150,banana 120,plantmilk 60,chia 10,coconut 10,walnut 15,strawberry 50',r12:'cauli 400,datesyrup 20,nori 12,avocado 140,cucumber 150,carrot 80,sesame 10',r13:'cauli 400,tomato 240,cucumber 150,chives 60,lemon 40,oil 30',r14:'banana 360,cocoa 14,plantmilk 40',r15:'buckwheat 170,walnut 70,sunflower 35,dates 50,raisins 40',r16:'tomato 720,cucumber 150,pepper 150,garlic 5,oil 20',r17:'zucchini 400,carrot 80,cabbage 150,peanutbutter 50,lemon 20,datesyrup 20,garlic 5,ginger 5,peas 50',r18:'carrot 270,walnut 100,dates 170,raisins 70,cashews 130,lemon 30,datesyrup 60,coconutoil 40',
g1:'egg 220,butter 15,chives 15',g2:'egg 220,pepper 150,tomato 120,cheese 50,oil 10',g3:'pasta 300,spinach 300,feta 200,cream 200,garlic 10',g4:'flour 130,milk 250,egg 110,quark 250,honey 30,strawberry 150',g5:'potato 1000,egg 55,flour 130,cream 60,butter 20',g6:'pickle 240,potato 450,carrot 80,parsley 60,broth 1000,cream 60',g7:'tomato 240,cucumber 150,pepper 150,onion 40,feta 150,olives 40,oil 30',g8:'canned 400,pepper 150,onion 80,garlic 10,egg 220,oil 15',g9:'zucchini 400,egg 110,flour 40,cheese 50,oil 25,yogurt 100',g10:'quark 1000,egg 275,sugar 150,pudding 40,butter 100,biscuits 200',
f1:'apple 360,orange 180,kiwi 75,grapes 80,blueberry 50,lemon 10',f2:'mango 200,banana 120,coconutwater 125,raspberry 50',f3:'avocado 280,tomato 360,lemon 20,oil 20',f4:'avocado 280,tomato 120,pepper 75,lemon 20,cucumber 100',f5:'tomato 720,cucumber 150,pepper 150,oil 20,lemon 20',f6:'cucumber 300,tomato 360,olives 40,oil 20,lemon 15',f7:'watermelon 900,lemon 20,chives 10',f8:'banana 360,strawberry 150,coconutwater 40',f9:'avocado 280,banana 120,dates 40,orange 90,coconut 10',f10:'dates 170,almonds 70,apricots 70,coconut 20',
v19:'broccoli 500,potato 150,onion 80,garlic 5,broth 700,coconutmilk 100',v20:'lentils 200,onion 80,garlic 10,canned 400,oil 15',v21:'wheatbread 160,avocado 140,tomato 100,lemon 10',v22:'flour 300,yeast 7,oil 25,canned 200,pepper 100,mushroom 100,onion 60,olives 30,vegancheese 60',v23:'ramen 150,broth 600,soy 30,miso 20,tofu 150,spinach 100,corn 80,sesame 8',v24:'banana 240,oats 135,peanutbutter 32,raisins 40',v25:'potato 1000,broccoli 400,cocoamilk 200,flour 20,garlic 10',v26:'banana 120,oats 30,plantmilk 250,peanutbutter 6',v27:'chickpea 240,tahini 45,lemon 40,garlic 5,oil 30',v28:'flour 390,margarine 150,sugar 100,apple 1000',
r19:'banana 240,flax 20,strawberry 100,datesyrup 20',r20:'lettuce 160,walnut 100,garlic 5,lemon 20,carrot 80,cucumber 100,pepper 80',r21:'zucchini 400,cashews 130,lemon 20,garlic 5,tomato 300,sundried 30',r22:'walnut 150,dates 170,cocoa 28',r23:'carrot 320,avocado 140,ginger 8,orange 90',r24:'flax 160,sunflower 70,tomato 120,garlic 5',r25:'peas 60,radish 40,avocado 140,carrot 80,cabbage 150,cucumber 100,tahini 30,lemon 20',r26:'strawberry 150,cashews 65,dates 30,lemon 20',r27:'apple 180,hazelnuts 20,raisins 15,chia 10,plantmilk 100',r28:'zucchini 200,beet 100,lemon 10,oil 15',
g11:'flour 300,yeast 5,oil 25,canned 200,mozza 150',g12:'pasta 200,garlic 20,oil 40,chives 15,parm 30',g13:'broth 1000,canned 400,carrot 160,pasta 100,cream 60',g14:'flour 260,egg 55,sauerkraut 300,mushroom 150,onion 80,oil 30',g15:'flour 200,egg 110,milk 250,butter 25,yogurt 150,strawberry 150,honey 30',g16:'potato 1000,cream30 200,cheese 150,garlic 10',g17:'oats 45,milk 250,yogurt 40,honey 20,banana 60,walnut 10',g18:'lentils 80,cheese 100,egg 55,wheatbread 30,onion 80,oil 20',g19:'camembert 120,jam 40,wheatbread 120',g20:'cream30 500,sugar 45,raspberry 150',
f11:'banana 240,almonds 20,raisins 15,coconut 10,orange 90',f12:'zucchini 200,pepper 150,tomato 240,pumpkinseed 25,oil 20,lemon 20',f13:'mango 400,lemon 20,coconut 10',f14:'grapes 150,apple 180,pear 170,figs 100,walnut 20,almonds 20',f15:'orange 720,apple 360',f16:'strawberry 300,melon 160,lemon 15,dates 40',f17:'tomato 600,cashews 65,cucumber 150,lemon 20,oil 10',f18:'peach 450,raspberry 120,dates 20,almonds 10',f19:'dates 170,walnut 50,almonds 50,cashews 40,prunes 70,coconut 15',f20:'pineapple 500,lemon 20',
v29:'plantmilk 500,maple 7,ginger 5',v30:'peanutbutter 48,soy 30,lemon 15,maple 15,garlic 5',v31:'capers 45,oil 140',v32:'oats 90,datesyrup 7',r29:'almonds 40,dates 30',r30:'avocado 140,lemon 40,oil 30,garlic 5,chives 30',r31:'beet 200,walnut 50,lemon 20,garlic 5,oil 20',r32:'cucumber 150,lemon 120,dates 40',
g21:'greek 250,cucumber 150,garlic 10,oil 10',g22:'chives 40,sunflower 30,parm 50,garlic 5,oil 90',g23:'milk 500,cocoa 14,honey 20',g24:'mango 200,yogurt 250,milk 100,honey 10',g25:'flour 200,butter 100,egg 220,spinach 300,feta 150,cream30 150',g26:'cauli 700,potato 150,onion 80,broth 700,cream30 100,wheatbread 160,cheese 100',g27:'quark 250,egg 55,flour 45,sugar 15,oil 20,yogurt 100,strawberry 100',g28:'tortillaw 120,egg 165,pepper 150,tomato 120,spinach 40,cheese 50',g29:'rice 190,mushroom 200,onion 80,broth 750,parm 50,butter 15,oil 10',g30:'mascarpone 250,egg 165,sugar 45,biscuits 200,coffee 250,cocoa 5',
f21:'watermelon 600,lemon 20',f22:'cucumber 150,lemon 80,strawberry 60',f23:'avocado 140,lemon 20,oil 20',f24:'mango 200,tomato 240,pepper 75,lemon 20',f25:'figs 200,pear 170,walnut 30,orange 90',f26:'strawberry 150,banana 120,coconutwater 125',f27:'apple 540,dates 40,lemon 20,raisins 30',f28:'pepper 300,avocado 140,tomato 120,sunflower 20,lemon 10',f29:'melon 500,cucumber 150,lemon 20',f30:'dates 170,hazelnuts 130'
};
/* wartości odżywcze przepisu na porcję: te same dane zasilają przepis i licznik */
WIW.perPortion = function (r) {
  var g = WIW.grams[r.id]; if (!g) return null;
  var sum = WIW.nutrients.map(function () { return 0; });
  g.split(',').forEach(function (x) {
    var p = x.split(' '), f = WIW.foods[p[0]], gr = Number(p[1]);
    f.v.forEach(function (v, i) { sum[i] += v * gr / 100; });
  });
  return sum.map(function (v) { return v / r.serv; });
};
