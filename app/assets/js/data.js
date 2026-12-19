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
// jména hlásek pro namluvení; a/é/ý apod. čte hlas sám jako „dlouhé á“
const JMENA={'A':'a','B':'bé','C':'cé','Č':'čé','D':'dé','Ď':'ďé','E':'e','F':'ef','G':'gé','H':'há','Ch':'chá','J':'jé','K':'ká','L':'el','M':'em','N':'en','Ň':'eň','O':'ó','P':'pé','Q':'kvé','R':'er','Ř':'eř','S':'es','Š':'eš','T':'té','Ť':'ťé','V':'vé','W':'dvojité vé','X':'iks','Y':'ypsilon','Z':'zet','Ž':'žet'};
const FRAZE=['Výborně!','Paráda!','Skvěle!','To se ti povedlo!','Zkus to ještě jednou.','Obtáhni písmeno prstem.','Teď to zkus bez šipek.','A teď úplně sám, jen na linky.','Najdi:','Přečti slovo a vyber obrázek.','Slož slovo ze slabik.','Poslouchej a vyber.','Napiš slovo:','Ahoj! Co dnes budeme dělat?','Píšu','Čtu','Hraju si','Slabikář','Písmena','Pohádky','Hotovo! Získáváš hvězdu.','Obtáhni čáru.','Počítám','Kolik jich je?','Najdi číslo:','Kde je jich víc?','Které číslo chybí?','Kolik je to dohromady?','Kolik jich zbylo?','Najdi tvar:','Klepej a počítej.','plus','mínus','je to','Číslice'];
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
function casti(v){return (v.match(/\{[^}]+\}[.,!?]*|\S+/g)||[]).map(x=>{let m=x.match(/^\{([^|]+)\|([^}]+)\}(.*)$/);if(m)return{i:m[1],t:m[2],z:m[3]};m=x.match(/^(.*?)([.,!?:]*)$/);return{t:m[1],z:m[2]};});}
const cista=v=>v.replace(/\{[^|]+\|([^}]+)\}/g,'$1');
function vsechnyZvuky(){ // klíč -> text k namluvení
 const m={},d=(k,t)=>{m[k]=t||k;};
 LEKCE.forEach(l=>{l.p.forEach((p,j)=>{const o=l.o[j],n=JMENA[p]||p.toLowerCase();d('P:'+p,n+(o?', jako '+o.t:'')+'.');d('N:'+p,n+'.');});
  l.slab.forEach(s=>d('S:'+s,s+'.'));l.slova.forEach(w=>{d(w.t.toLowerCase(),w.t+'.');w.s.forEach(s=>d('S:'+s.toLowerCase(),s+'.'));});
  l.vety.forEach(v=>{d('V:'+v,cista(v));casti(v).forEach(c=>d(c.t.toLowerCase(),c.t+'.'));});});
 PRIBEHY.forEach(p=>{d('V:'+p.n,p.n+'.');d('V:'+p.q,p.q);p.v.forEach(v=>{d('V:'+v,v);casti(v).forEach(c=>d(c.t.toLowerCase(),c.t+'.'));});});
 FRAZE.forEach(f=>d('F:'+f,f));CISLA.forEach((c,i)=>d('C:'+i,c+'.'));TVARY.forEach(t=>d('T:'+t[0],t[0]+'.'));
 return m;}
function vsechnyObrazky(){const s=new Set(['owl','pencil','books','puzzle-piece','ear','eye','fox','hedgehog','rabbit','tiger','frog','elephant',...VECI]);LEKCE.forEach(l=>{l.o.forEach(o=>o&&o.i&&s.add(o.i));l.slova.forEach(w=>s.add(w.i));l.vety.forEach(v=>casti(v).forEach(c=>c.i&&s.add(c.i)));});PRIBEHY.forEach(p=>{s.add(p.i);p.a.forEach(x=>s.add(x));});return[...s];}
if(typeof module!=='undefined')module.exports={LEKCE,PRIBEHY,CISLA,TVARY,vsechnyZvuky,vsechnyObrazky,casti,cista};
