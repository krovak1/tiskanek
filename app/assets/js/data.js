// Obsah aplikace. Slova: slabiky oddělené "-", za ":" název obrázku. Ve větách {obrázek|slovo}.
const LEKCE = [
 {p:['M','A','Á'], o:['máma:woman','auto:automobile',''], slab:'ma má am ám', slova:'má-ma:woman', vety:['Má máma.','Máma má {red-apple|jablko}.']},
 {p:['E','É'], o:['Ema:girl',''], slab:'me mé em ma má', slova:'E-ma:girl', vety:['Ema má {cat|kočku}.','Máma a Ema.']},
 {p:['L'], o:['lev:lion'], slab:'la lá le lé al el', slova:'E-ma:girl la-ma:llama ma-lá:baby', vety:['Malá Ema má {balloon|balonek}.','Máma mele.']},
 {p:['I','Í'], o:['indián',''], slab:'mi mí li lí im il', slova:'Mí-la:boy la-ma:llama', vety:['Míla má {dog|psa}.','Ema a Míla.']},
 {p:['O','Ó'], o:['oko:eye',''], slab:'mo mó lo ló om ol', slova:'la-ma:llama E-ma:girl', vety:['Míla má málo {candy|bonbonů}.','Ola má {soccer-ball|míč}.']},
 {p:['U','Ú','Ů'], o:['ucho:ear','',''], slab:'mu mů lu lů um úl', slova:'Mí-la:boy la-ma:llama', vety:['Míla má mámu.','Ema má lamu.']},
 {p:['S'], o:['slon:elephant'], slova:'o-sel:donkey mí-sa:bowl-with-spoon sůl:salt les:evergreen-tree los:moose', vety:['Míla má mísu.','Máma má sůl.','Osel a los.']},
 {p:['P'], o:['pes:dog'], slova:'pes:dog pi-la:carpentry-saw lu-pa:magnifying-glass-tilted-left ma-pa:world-map', vety:['Pes má mísu.','Míla má pilu.','Ema má mapu.']},
 {p:['T'], o:['táta:man'], slova:'tá-ta:man au-to:automobile po-stel:bed most:bridge-at-night', vety:['Táta má auto.','Máma stele postel.','Auto a most.']},
 {p:['J'], o:['jablko:red-apple'], slova:'jo-jo:yo-yo', vety:['To je pes.','Já jsem Ema.','Táta jí {pizza|pizzu}.']},
 {p:['Y','Ý'], o:['',''], slova:'mo-týl:butterfly', vety:['Máma myje mísy.','Motýl je malý.','My jsme Ema a Míla.']},
 {p:['N'], o:['nos:nose'], slova:'slon:elephant nos:nose me-loun:watermelon a-na-nas:pineapple je-len:deer stan:tent no-ty:musical-notes tu-li-pán:tulip', vety:['Slon jí meloun.','Ema má tulipán.','Táta jí ananas.']},
 {p:['V'], o:['voda:droplet'], slova:'lev:lion so-va:owl vl-na:water-wave ví-la:fairy o-li-va:olive', vety:['Lev spí.','Sova a lev.','Míla má nový stan.']},
 {p:['Z'], o:['zebra:zebra'], slova:'zvon:bell ze-lí:leafy-green zi-ma:snowflake', vety:['Zvon zvoní.','Osel jí zelí.','Je zima a Ema je v {house|domě}.']},
 {p:['K'], o:['kolo:bicycle'], slova:'ko-lo:bicycle ko-za:goat vlak:locomotive ok-no:window o-ko:eye mlé-ko:glass-of-milk klo-kan:kangaroo pa-vouk:spider', vety:['Koza jí zelí.','Ema pije mléko.','Míla má nové kolo.','Pavouk leze na okno.']},
 {p:['D'], o:['dům:house'], slova:'dům:house vo-da:droplet led:ice med:honey-pot mý-dlo:soap', vety:['Táta jede domů.','Ema si myje nos mýdlem.','Je led studený?']},
 {p:['R'], o:['raketa:rocket'], slova:'ra-ke-ta:rocket krá-va:cow sýr:cheese-wedge strom:deciduous-tree trak-tor:tractor krá-lík:rabbit mrak:cloud mr-kev:carrot kro-ko-dýl:crocodile', vety:['Kráva dává mléko.','Králík jí mrkev.','Traktor jede na pole.','Raketa letí do mraků.']},
 {p:['H'], o:['had:snake'], slova:'had:snake hrad:castle ho-ra:mountain no-ha:leg ho-di-ny:alarm-clock hro-zny:grapes hr-nek:hot-beverage', vety:['Král má hrad.','Had nemá nohy.','Honza má hlad.','Hodiny jdou.']},
 {p:['B'], o:['balon:balloon'], slova:'ry-ba:fish bo-ta:running-shoe bu-ben:drum ba-nán:banana zub:tooth be-ran:ram ro-bot:robot hou-ba:mushroom ze-bra:zebra bram-bo-ra:potato bo-br:beaver', vety:['Ryba plave.','Robot hraje na buben.','Barbora jí banán.','Houba roste v lese.']},
 {p:['C'], o:['cibule:onion'], slova:'ov-ce:ewe ci-bu-le:onion cit-ron:lemon slun-ce:sun srd-ce:red-heart', vety:['Slunce svítí.','Ovce je na louce.','Citron je kyselý.']},
 {p:['Č'], o:['čepice:billed-cap'], slova:'koč-ka:cat míč:soccer-ball klíč:key vče-la:honeybee če-pi-ce:billed-cap o-či:eyes čo-ko-lá-da:chocolate-bar', vety:['Kočka honí míč.','Včela letí do úlu.','Kde je klíč?']},
 {p:['Š'], o:['šnek:snail'], slova:'myš:mouse šnek:snail liš-ka:fox hruš-ka:pear šá-la:scarf pa-pou-šek:parrot ko-šík:basket', vety:['Myš jí sýr.','Liška spí v lese.','Papoušek umí mluvit.','Šnek leze pomalu.']},
 {p:['Ž'], o:['žába:frog'], slova:'žá-ba:frog je-žek:hedgehog nůž:kitchen-knife nůž-ky:scissors rů-že:rose žel-va:turtle žra-lok:shark ly-že:skis žid-le:chair tuž-ka:pencil', vety:['Žába skáče do vody.','Ježek má bodliny.','Želva leze pomalu.','Máma dostala růži.']},
 {p:['Ř'], o:['řeka'], slova:'že-břík:ladder ku-ře:baby-chick dře-vo:wood', vety:['Kuře je na dvoře.','Táta nese žebřík.','Tři myši našly sýr.']},
 {p:['Ch'], o:['chléb:bread'], slova:'chléb:bread mou-cha:fly duch:ghost ku-chař:man-cook cho-bot-ni-ce:octopus', vety:['Kuchař peče chléb.','Moucha sedí na nose.','Chobotnice žije v moři.']},
 {p:['F'], o:['fotbal:soccer-ball'], slova:'ži-ra-fa:giraffe del-fín:dolphin te-le-fon:telephone flét-na:flute', vety:['Žirafa má dlouhý krk.','Filip hraje na flétnu.','Delfín skáče z vody.']},
 {p:['G'], o:['gorila:gorilla'], slova:'ty-gr:tiger go-ri-la:gorilla mag-net:magnet', vety:['Tygr loví v noci.','Gorila jí banán.','Magnet drží na lednici.']},
 {p:['Ď','Ť','Ň'], o:['','',''], slab:'ďa ťa ňa ďo ťo ňo ďu ťu ňu', slova:'loď:sailboat kůň:horse la-buť:swan o-heň:fire zeď:brick', vety:['Loď pluje po moři.','Kůň žere trávu.','Labuť plave na řece.']},
 {p:['Ě'], o:[''], slab:'dě tě ně bě pě vě mě', slova:'mě-síc:crescent-moon dě-da:old-man med-věd:bear hvěz-da:star kvě-ti-na:hibiscus sně-hu-lák:snowman', vety:['Medvěd má rád med.','Na nebi svítí hvězda.','Děda staví sněhuláka.']},
 {p:['X','Q','W'], o:['xylofon','','wafle:waffle'], slab:'xa xe xi xo wa we wi', slova:'ta-xi:taxi sa-xo-fon:saxophone wa-fle:waffle box:boxing-glove', vety:['Taxi jede do města.','Max hraje na saxofon.','Ema jí wafli.']},
];
// další věty pro „První věty“: řádek = lekce, jen z písmen probraných do té lekce (hlídá nastroje/kontrola.js)
const VETY_NAVIC=[
 ["Mám {cat|kočku}.", "Mám {balloon|balonek}.", "Máma má {key|klíč}.", "Má máma má {automobile|auto}.", "Mám {red-apple|jablko} a {banana|banán}.", "Má {cat|kočka} má {fish|rybu}.", "Má máma a {dog|pes}.", "Mám {house|dům} a {tent|stan}."],
 ["Máme {dog|psa}.", "Ema má {rose|růži}.", "Máme {house|dům} a {automobile|auto}.", "Má Ema {candy|bonbon}?", "Mé {cat|kotě} má {soccer-ball|míč}.", "Mám {books|knihy} a Ema má {pencil|tužku}.", "Ema, máme {pizza|pizzu}!", "Ema má mé {candy|bonbony}."],
 ["Malá Ema má malé {cat|kotě}.", "Máma lámala {bread|chléb}.", "Máme malé {dog|štěně}.", "Má Ela {umbrella|deštník}?", "Ela má {doughnut|koblihu}.", "Ema lámala {chocolate-bar|čokoládu}.", "Ema mele a mele.", "Ela a malá Ema."],
 ["Míla má milé {cat|kotě}.", "Míla má i {fish|rybu}.", "Emil má {violin|housle}.", "Ema má i {kite|draka}.", "Míla lámal {cookie|sušenku}.", "Má milá máma!", "Míla, máme {birthday-cake|dort}!", "Emil a Míla."],
 ["Ola má malé {cat|kotě}.", "Ó, mámo, {spider|pavouk}!", "Máma má málo {salt|soli}.", "Ola a Emil lámali {bread|chléb}.", "Milá Olo, mám {wrapped-gift|dárek}.", "Lola má {ice-cream|zmrzlinu}.", "Emil mele málo."],
 ["Míla má milou mámu.", "Máma má malou {cat|kočku}.", "Emil má malou lamu.", "Lamu má Ema a {dog|psa} má Míla.", "Máme úl a {honeybee|včelu}.", "Mám malou Emu.", "Ola má malou {spoon|lžíci}."],
 ["Osel má salám.", "Máma má maso.", "Míla se usmál.", "Ema solí salám.", "Los má les a osel má mísu.", "Sami solíme maso.", "Máma se usmála.", "U lesa má Ola osla."],
 ["Pes má salám.", "Míla spí a pes spí.", "Pes lapá maso.", "Míla slepil mapu.", "Ema papá maso.", "Pepa má lupu.", "Pepa a pes spí u lesa.", "Osel spí sám."],
 ["Táta má pumpu.", "Auto stálo u mostu.", "Teta má pometlo.", "Tetu má i Emil.", "Teta pustila psa.", "Ota pomotal {yarn|klubíčko}.", "Teta i Ota umí salto.", "To auto má málo místa.", "Tam stál osel."],
 ["Jsem malá Ema.", "Jím salát a maso.", "Jé, to je Pepa!", "Můj táta má jojo.", "Jojo je moje.", "To je moje máma.", "Pes je tu a já jím.", "Ema pije {glass-of-milk|mléko}.", "Je tu i Ota."],
 ["Ty jsi Ema a já jsem Míla.", "Táta myje auto.", "Míla se mýlí.", "Ema se myje.", "U lípy stojí auto.", "Je tam pytel soli.", "My tu máme osly.", "Malý osel jí salát.", "Pes je sytý."],
 ["Ananas jí malá Nela.", "Nela nemá mapu.", "Anna maluje slona.", "Jelen má plno síly.", "Ten stan je můj.", "Noty jsou na pianu.", "Máma nese ananas.", "Slon nemá malý nos.", "Jana má na nose motýla."],
 ["Pavel a Eva staví stan.", "Lev není tulipán.", "Vítá nás teta Iva.", "Vlny jsou velmi malé.", "Ivan má volno.", "Sova letí na lípu.", "Eva myje slona.", "Víla má nové noty.", "V lese vyje lev."],
 ["Zita zalévá tulipány.", "Máma veze zelí autem.", "Zina zpívá a já maluji.", "Mám zlaté vlasy.", "Pes zívá a usíná.", "Ze stanu leze osel.", "V zimní vsi zvoní zvon.", "Zuzana má novou vázu."],
 ["Koza stojí na kole.", "Kos zpívá u okna.", "Klokan má kapsu.", "Maminka nakupuje mléko.", "Pavouk utíká po zemi.", "Kamil kleká a tleská.", "Vlak stojí u lesa.", "Káva je na stole.", "Okolo lesa utíká vlk.", "Nela kouká na klokana."],
 ["Dana jde do lesa.", "Dům má veliká okna.", "Medvídek jí med.", "David skládá velikou skládanku.", "Led je studený a voda teplá.", "Vlak jede do tunelu.", "Kam jde ta koza?", "Domino padá ze stolu.", "Sedím u okna a maluji."],
 ["Karel má rád raky.", "Rak leze pozpátku.", "Krokodýl má velikou tlamu.", "Petr a Karel staví raketu.", "Strom roste u vody.", "Sestra krájí mrkev.", "Mrak letí nad lesem.", "Ráno si dám sýr.", "Králík utíká do nory.", "Markéta kreslí strom."],
 ["Had leze do díry.", "Hana má hlad.", "Hodiny tikají na zdi.", "Hory jsou vysoké.", "Honza hledá hrad.", "Král sedí na trůnu.", "Hromada sena voní.", "Hrnek je plný vody.", "Had nemá ruku ani nohu.", "Hrozny jsou modré."],
 ["Barbora má novou botu.", "Bum, bum, hraje buben.", "Bobr staví hráz.", "Brambory jsou ve sklepu.", "Ryby plavou blízko lodi.", "Balon letí do oblak.", "Beran má dva rohy.", "Zebra má bílé nohy.", "Kubu bolí zub.", "Boty jsou mokré od bláta."],
 ["Cibule nevoní, ale je zdravá.", "Ovce má bílou vlnu.", "V noci svítí lampa.", "Slunce ráno vstává.", "Kluci kopou do balonu.", "Cukr je sladký.", "Cyril jede na kopec.", "Holubice sedí na lavici.", "Cink, cink, zvoní zvonek.", "Medvídek má velké srdce."],
 ["Kočka čeká na mléko.", "Čáp má dlouhé nohy.", "Včela bzučí nad kytkou.", "Čokoláda je moc dobrá.", "Tatínek čte noviny.", "Klíč je pod čepicí.", "Babička plete čepici.", "Čaj je horký, počkej!", "Kluk kreslí čáru.", "Černá kočka sedí na lavičce."],
 ["Šnek nosí domeček.", "Šála je dlouhá a pruhovaná.", "Myška našla kousek sýra.", "Liška má rezavý ocas.", "Hrušky jsou sladké.", "Náš papoušek umí pískat.", "Šimon píše úkol.", "Naše babička šije sukni.", "Švestky padají do koše.", "Košík je plný hrušek."],
 ["Želva je pomalá, ale moudrá.", "Ježek hledá jablko.", "Židle stojí u stolu.", "Růže má trny.", "Žralok má ostré zuby.", "Nůžky leží na stole.", "Tužka píše modrou barvou.", "Lyže vezmeme na hory.", "Žába kvákala celou noc.", "Můžeš mi podat tužku?"],
 ["Řeka teče pod mostem.", "Kuře zobe zrní.", "Tři kuřata hledají mámu.", "Bratr leze po žebříku.", "Dřevo hoří a praská.", "Dobrý den, pane řidiči!", "Petra vaří bramborovou polévku.", "Na dvoře kvoká slepice.", "Řekni mi pohádku.", "Kořen drží strom v zemi."],
 ["Chléb voní po celé kuchyni.", "Duch straší na hradu.", "Hroch se koupe v řece.", "Chlapec chytá míč.", "Moucha lítá kolem lampy.", "Chytrá liška našla ořech.", "Kuchař míchá polévku.", "Chobotnice má osm chapadel.", "Maminka má ráda ticho.", "Chceš kousek koláče?"],
 ["Žirafa okusuje listí ze stromu.", "Delfín je chytrý a rychlý.", "Filip fouká do bublin.", "Fotbal hrají kluci i holky.", "Telefon zvoní, haló!", "Flétna hraje tiše.", "Fanda má žlutou bundu.", "František fotí žirafu.", "Fuj, to je špinavá louže!", "Na fotce je celá rodina."],
 ["Tygr má pruhy.", "Gorila sedí pod stromem.", "Olga hraje na kytaru.", "Magnet přitahuje hřebík.", "Guma smaže chybu.", "Glóbus je kulatý jako míč.", "Gabriela peče koláč.", "Tygr a gorila jsou kamarádi.", "Olga má gumové boty.", "Gepard je velmi rychlý."],
 ["Loď veze uhlí přes moře.", "Kůň cválá po louce.", "Labuť má dlouhý krk.", "Oheň hřeje a svítí.", "Buď tiše, miminko spí.", "Pojď si hrát!", "Laň se pase na pasece.", "Zeď je vysoká a rovná.", "Chyť ten míč!", "Teď už musíme jít domů.", "Síť je plná ryb."],
 ["Děda vypráví pohádku.", "Děti běží na hřiště.", "Měsíc svítí na město.", "Medvěd spí celou zimu.", "Květina kvete na okně.", "Pěna ve vaně šimrá.", "Věra našla čtyřlístek.", "Hvězdy svítí nad lesem.", "Sněhulák se na slunci rozpustil.", "Dědeček a babička jdou na výlet.", "Těším se na léto."],
 ["Taxi zastavilo před domem.", "Saxofon hraje smutnou písničku.", "Max čte dlouhý text.", "Wafle jsou teplé a křupavé.", "William bydlí v Anglii.", "Alex hraje hokej.", "Xenie hraje na xylofon.", "Felix je černý kocour.", "Boxer nosí velké rukavice.", "Extra velká pizza je pro všechny."]
];
LEKCE.forEach((l,i)=>{l.vety=[...new Set(l.vety.concat(VETY_NAVIC[i]))];});
const PRIBEHY = [
 {n:'Kočka Micka',i:'cat',v:['Micka je malá kočka.','Ráno pije mléko.','Potom honí klubíčko po celém domě.','Večer je unavená.','Micka spí v košíku.'],q:'Kde spí Micka?',a:['basket','deciduous-tree','automobile']},
 {n:'Ztracený míč',i:'soccer-ball',v:['Míla hledá svůj míč.','Není pod postelí.','Není ani na zahradě.','Pes Rek vrtí ocasem.','Míč má v boudě!'],q:'Kdo měl míč?',a:['dog','cat','horse']},
 {n:'Zima',i:'snowflake',v:['V noci napadl sníh.','Děti si vzaly čepice a šály.','Na zahradě staví sněhuláka.','Místo nosu má mrkev.','Pak jdou domů na teplý čaj.'],q:'Co má sněhulák místo nosu?',a:['carrot','banana','pencil']},
 {n:'Dárek pro mámu',i:'wrapped-gift',v:['Máma má dnes svátek.','Ema jí natrhala květiny.','Táta upekl dort.','Dort je trochu křivý.','Máma se směje a všem dá pusu.'],q:'Co upekl táta?',a:['birthday-cake','bread','pizza']},
 {n:'Výlet na hrad',i:'castle',v:['V sobotu jedeme na výlet.','Vlak jede rychle.','Na kopci stojí starý hrad.','Z věže je vidět řeka i les.','Honza říká, že tam straší.'],q:'Čím jedeme na výlet?',a:['locomotive','rocket','bicycle']},
 {n:'U babičky',i:'old-woman',v:['Babička má dvůr plný zvířat.','Slepice hledají zrní.','Koza chce sežrat babičce šátek.','Babička ji honí kolem studny.','Nakonec dostane koza mrkev.'],q:'Kdo chce sežrat šátek?',a:['goat','rooster','duck']},
 {n:'Noc v lese',i:'owl',v:['Slunce zapadlo a les ztichl.','Sova otevřela velké oči.','Ježek šustí v listí.','Na nebi svítí měsíc.','Dobrou noc, lese!'],q:'Kdo šustí v listí?',a:['hedgehog','elephant','fish']},
 {n:'Robot Bzum',i:'robot',v:['Robot Bzum umí uklízet.','Hračky dává do krabice.','Ponožky ale dává do lednice.','Táta marně hledá ponožky.','Bzum se musí ještě učit.'],q:'Co dává robot do lednice?',a:['socks','books','carrot']},
];
PRIBEHY.push(
 {n:'Drak Fíla',i:'dragon-face',v:['Na kopci bydlel malý drak Fíla.','Všichni draci uměli chrlit oheň.','Fíla uměl jen dělat bubliny.','Draci se mu kvůli tomu smáli.','Jednou začala hořet stodola.','Fíla foukl a bubliny oheň uhasily.','Od té doby se mu nikdo nesmál.'],q:'Co uměl Fíla dělat?',a:['bubbles','fire','snowflake']},
 {n:'Vlk a ovečka',i:'wolf',v:['Vlk potkal v lese ovečku.','Chtěl ji sníst, ale kulhal.','V tlapce měl velký trn.','Ovečka mu trn opatrně vytáhla.','Vlk se styděl a poděkoval.','Od té doby hlídá celé stádo.'],q:'Koho potkal vlk?',a:['ewe','cow','rabbit']},
 {n:'Hvězda v rybníce',i:'star',v:['Žabka uviděla v rybníce hvězdu.','Chtěla ji vylovit a skočila.','Voda se zavlnila a hvězda zmizela.','Žabka smutně vylezla na břeh.','Podívej se nahoru, řekla stará ryba.','Hvězda celou dobu svítila na nebi.'],q:'Kdo žabce poradil?',a:['fish','duck','snail']},
 {n:'Ponožka na cestách',i:'socks',v:['Jedna ponožka nechtěla být v šuplíku.','Vyskočila z okna a šla do světa.','Potkala psa a ten ji chtěl žvýkat.','Potkala ptáka a ten z ní chtěl hnízdo.','Bylo jí smutno po druhé ponožce.','Vrátila se domů a lehla si k ní.','V páru je přece líp.'],q:'Kdo chtěl ponožku žvýkat?',a:['dog','cow','fish']},
);
// krátké příběhy: nabídnou se, jakmile jsou probraná všechna jejich písmena (hlídá odKdy)
const KRATKE=[
 {n:'Pes',i:'dog',v:['Ema má psa.','Pes má maso.','Ema má salát.'],q:'Co má pes?',a:['meat-on-bone','leafy-green','red-apple']},
 {n:'Auto',i:'automobile',v:['Táta má auto.','Auto stálo u lesa.','Pes spal u auta.'],q:'Kde stálo auto?',a:['evergreen-tree','house','castle']},
 {n:'Postel',i:'bed',v:['Míla má postel.','Pes spí u postele.','Míla málo spal.'],q:'Kdo spí u postele?',a:['dog','cat','llama']},
 {n:'Lama',i:'llama',v:['Ema má lamu.','Lama má salát.','Osel to spapal.'],q:'Kdo salát spapal?',a:['donkey','llama','dog']},
 {n:'Malý slon',i:'elephant',v:['Slon je malý.','Jí meloun a ananas.','Máma mu myje nos.'],q:'Co jí malý slon?',a:['watermelon','bread','fish']},
 {n:'Koza a sova',i:'goat',v:['Malá koza leze na skálu.','Na skále spí sova.','Sova volá: tak ne!'],q:'Kam leze malá koza?',a:['mountain','house','bed']},
 {n:'Traktor',i:'tractor',v:['Strejda má nový traktor.','Traktor jede na pole.','Na poli stojí kráva.'],q:'Kdo stojí na poli?',a:['cow','goat','elephant']},
 {n:'Velká ryba',i:'fish',v:['Honza je u vody.','Vidí velkou rybu.','Ryba mu ale uplavala.'],q:'Koho vidí Honza?',a:['fish','frog','duck']},
 {n:'Myš a sýr',i:'mouse',v:['Myš ucítila sýr.','Kočka čeká u díry.','Myš počká a kočka usne.'],q:'Co ucítila myš?',a:['cheese-wedge','bread','carrot']},
 {n:'Žába a louže',i:'frog',v:['Žába skočila do louže.','Louže byla malá.','Žába má mokrý jen nos.'],q:'Kam skočila žába?',a:['droplet','house','bed']},
 {n:'Kuchař',i:'man-cook',v:['Kuchař vařil polévku.','Dal do ní moc soli.','Polévku pak nikdo nejedl.'],q:'Čeho bylo v polévce moc?',a:['salt','carrot','honey-pot']},
 {n:'Papírový drak',i:'kite',v:['Táta vyrobil draka.','Drak letěl vysoko nad strom.','Pak se zamotal do větví.'],q:'Kde drak skončil?',a:['deciduous-tree','bed','automobile']},
];
// věta | správný obrázek | dva jiné
const VETY=['Táta má auto.|automobile|dog|bed','Osel má mísu.|donkey|cat|dog','Máma solí.|salt|automobile|key','Míla má pilu.|carpentry-saw|scissors|key','Ema má lamu.|llama|dog|donkey','Táta stele postel.|bed|house|automobile','Ema má mapu.|world-map|books|bed','Ema má psa.|dog|cat|llama','Míla má lupu.|magnifying-glass-tilted-left|key|carpentry-saw',
 'Na stole je meloun.|watermelon|banana|bread','Motýl sedí na kytce.|butterfly|snail|mouse','Sova v noci nespí.|owl|rabbit|duck','Koza má rohy a vousy.|goat|horse|dog','Raketa letí do mraků.|rocket|locomotive|tractor','Vlak jede po kolejích.|locomotive|automobile|rocket','Včela sbírá pyl.|honeybee|spider|snail','Klíčem odemknu dveře.|key|scissors|pencil','Nůžkami stříhám papír.|scissors|key|carpentry-saw','Šnek nosí domeček na zádech.|snail|frog|mouse','Žába skáče do rybníka.|frog|hedgehog|cat','Pavouk plete síť.|spider|butterfly|frog','Ježek se stočil do klubíčka.|hedgehog|rabbit|fox','Ryba žije ve vodě.|fish|lion|goat','Sněhulák má místo nosu mrkev.|snowman|robot|teddy-bear','Tučňák neumí létat.|penguin|butterfly|owl','V zimě nosím na krku šálu.|scarf|billed-cap|running-shoe','Velbloud žije v poušti.|camel|fish|penguin','Slepice snesla vejce.|chicken|cow|cat','Zuby si čistím kartáčkem.|toothbrush|soap|scissors','Deštník mě chrání před deštěm.|umbrella|billed-cap|ladder'].map(x=>{const[t,...o]=x.split('|');return{t,o};});
// jména hlásek pro namluvení; a/é/ý apod. čte hlas sám jako „dlouhé á“
const JMENA={'A':'a','B':'bé','C':'cé','Č':'čé','D':'dé','Ď':'ďé','E':'e','F':'ef','G':'gé','H':'há','Ch':'chá','J':'jé','K':'ká','L':'el','M':'em','N':'en','Ň':'eň','O':'ó','P':'pé','Q':'kvé','R':'er','Ř':'eř','S':'es','Š':'eš','T':'té','Ť':'ťé','V':'vé','W':'dvojité vé','X':'iks','Y':'ypsilon','Z':'zet','Ž':'žet'};
const FRAZE=['Výborně!','Paráda!','Skvěle!','To se ti povedlo!','Zkus to ještě jednou.','Obtáhni písmeno prstem.','Teď to zkus bez šipek.','A teď úplně sám, jen na linky.','Najdi:','Přečti slovo a vyber obrázek.','Slož slovo ze slabik.','Poslouchej a vyber.','Ahoj! Co dnes budeme dělat?','Hraji si','Slova','Obtáhni celé slovo.','Slabikář','Písmena','Pohádky','Hotovo! Získáváš hvězdu.','Obtáhni čáru.','Počítám','Kolik jich je?','Najdi číslo:','Kde je jich víc?','Které číslo chybí?','Kolik je to dohromady?','Kolik jich zbylo?','Najdi tvar:','Klepej a počítej.','plus','mínus','je to','Číslice','Čtu si','Nejdřív si to přečti, potom si to poslechni.','Přečti slovo a odkryj obrázek.','Přečti větu a vyber obrázek.','Najdi písmeno a obrázek, který na něj začíná.','Co začíná na písmeno:'];
const CISLA=['nula','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset'];
const TVARY=[['kruh','<circle cx="50" cy="50" r="42"/>'],['čtverec','<rect x="10" y="10" width="80" height="80"/>'],['trojúhelník','<path d="M50 8L94 88H6z"/>'],['obdélník','<rect x="2" y="24" width="96" height="52"/>']];
const VECI=['red-apple','balloon','butterfly','fish','star','cherries','soccer-ball','duck','strawberry','automobile'];
const VEL=p=>p==='Ch'?'Ch':p.toUpperCase(), MAL=p=>p.toLowerCase();
const SAMO='AÁEÉĚIÍOÓUÚŮYÝ';

(function(){ // doplnění slabik podle pravidel češtiny
 const bylo=[];
 LEKCE.forEach((l,i)=>{
  l.i=i; l.p.forEach(x=>bylo.push(x)); l.znam=bylo.slice();
  if(!l.slab){
   const sam=[['a','A'],['á','Á'],['e','E'],['é','É'],['i','I'],['í','Í'],['o','O'],['u','U'],['ů','Ů'],['y','Y'],['ý','Ý']].filter(x=>bylo.includes(x[1])).map(x=>x[0]);
   const out=[];
   l.p.forEach(P=>{const c=MAL(P);
    if(P==='Y'){['my','ly','sy','py','ty'].forEach(s=>out.push(s));return;}
    if(P==='Ý'){['mý','lý','sý','pý','tý'].forEach(s=>out.push(s));return;}
    sam.forEach(v=>{
     if('yý'.includes(v)&&'cčjřšž'.includes(c))return;
     if('iíů'.includes(v)&&'hkrgf'.includes(c)&&v!=='ů'||(c==='ch'&&'iíů'.includes(v)))return;
     if('éůýyí'.includes(v)&&'gf'.includes(c))return;
     if(c==='j'&&v==='é')return;
     out.push(c+v);});});
   l.slab=out.join(' ');
  }
  l.slab=l.slab.split(' ');
  l.slova=l.slova.split(' ').map(s=>{const[a,b]=s.split(':');return{s:a.split('-'),t:a.replace(/-/g,''),i:b};});
  l.o=l.o.map(s=>{const[a,b]=s.split(':');return a?{t:a,i:b}:null;});
 });
})();
// věta -> části: {t:slovo} nebo {t,i:obrázek}, z=interpunkce
function casti(v){return (v.match(/\{[^}]+\}[.,!?]*|\S+/g)||[]).map(x=>{let m=x.match(/^\{([^|]+)\|([^}]+)\}(.*)$/);if(m)return{i:m[1],t:m[2],z:m[3]};m=x.match(/^(.*?)([.,!?:]*)$/);return{t:m[1],z:m[2]};}).reduce((o,c)=>{const p=o[o.length-1]; // předložka bez samohlásky se čte dohromady se slovem
 if(p&&!c.i&&!p.i&&/^[kvzs]$/i.test(p.t)){p.t+=' '+c.t;p.z=c.z;}else o.push(c);return o;},[]);}
// index lekce, od které dítě zná všechna písmena textu
const odKdy=t=>Math.max(...(cista(t).toLowerCase().match(/ch|\p{L}/gu)||[]).map(x=>LEKCE.findIndex(l=>l.p.some(p=>p.toLowerCase()===x))));
const odPribehu=p=>Math.max(...p.v.map(odKdy));
const cista=v=>v.replace(/\{[^|]+\|([^}]+)\}/g,'$1');
function vsechnyZvuky(){ // klíč -> text k namluvení
 const m={},d=(k,t)=>{m[k]=t||k;};
 LEKCE.forEach(l=>{l.p.forEach((p,j)=>{const o=l.o[j],n=JMENA[p]||p.toLowerCase();d('P:'+p,n+(o?', jako '+o.t:'')+'.');d('N:'+p,n+'.');});
  l.slab.forEach(s=>d('S:'+s,s+'.'));l.slova.forEach(w=>{d(w.t.toLowerCase(),w.t+'.');w.s.forEach(s=>d('S:'+s.toLowerCase(),s+'.'));});
  l.vety.forEach(v=>{d('V:'+v,cista(v));casti(v).forEach(c=>d(c.t.toLowerCase(),c.t+'.'));});});
 VETY.forEach(v=>d('V:'+v.t,v.t));LEKCE.forEach(l=>l.o.forEach(o=>o&&d(o.t.toLowerCase(),o.t+'.')));
 [...PRIBEHY,...KRATKE].forEach(p=>{d('V:'+p.n,p.n+'.');d('V:'+p.q,p.q);casti(p.q).forEach(c=>d(c.t.toLowerCase(),c.t+'.'));p.v.forEach(v=>{d('V:'+v,v);casti(v).forEach(c=>d(c.t.toLowerCase(),c.t+'.'));});});
 FRAZE.forEach(f=>d('F:'+f,f));CISLA.forEach((c,i)=>d('C:'+i,c+'.'));TVARY.forEach(t=>d('T:'+t[0],t[0]+'.'));
 return m;}
function vsechnyObrazky(){const s=new Set(['owl','pencil','books','puzzle-piece','ear','eye','fox','hedgehog','rabbit','tiger','frog','elephant',...VECI]);LEKCE.forEach(l=>{l.o.forEach(o=>o&&o.i&&s.add(o.i));l.slova.forEach(w=>s.add(w.i));l.vety.forEach(v=>casti(v).forEach(c=>c.i&&s.add(c.i)));});VETY.forEach(v=>v.o.forEach(x=>s.add(x)));[...PRIBEHY,...KRATKE].forEach(p=>{s.add(p.i);p.a.forEach(x=>s.add(x));});return[...s];}
if(typeof module!=='undefined')module.exports={LEKCE,PRIBEHY,KRATKE,VETY,odKdy,odPribehu,CISLA,TVARY,vsechnyZvuky,vsechnyObrazky,casti,cista};
