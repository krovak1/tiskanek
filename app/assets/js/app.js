'use strict';
const $=s=>document.querySelector(s),A=$('#app');
const I={ // ikony
 zpet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg>',
 dal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>',
 zvuk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18.300 6a8.500 8.500 0 0 1 0 12"/></svg>',
 znovu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12a7.500 7.500 0 1 0 2.500-5.600M5 4v4.500h4.500"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>',
 oko:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
 tuzka:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 20l1.300-5L16 4.300l3.700 3.700L9 18.700z"/></svg>',
 u1:'<svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h24M20 5l7 7-7 7"/></svg>',
 u2:'<svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" opacity=".45"><path d="M7 12h18"/></svg>',
 u3:'<svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M3 6h26M3 19h26"/><path d="M3 12.500h26" stroke-dasharray="3 5"/></svg>',
 rod:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="7" r="3.700"/><path d="M1 20c0-5 3-8 7-8s7 3 7 8z"/><circle cx="18" cy="11" r="2.600"/><path d="M16.500 20c0-2-.3-3.500-1-5 4-1.500 7.500.5 7.500 5z"/></svg>'};
const hve=(on,c='')=>`<svg class="${c}" viewBox="0 0 24 24"><path d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.200L12 18l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z" fill="${on?'#FFC73A':'#DCE6F0'}" stroke="${on?'#D69A0C':'#C3D3E2'}" stroke-width="1.200" stroke-linejoin="round"/></svg>`;
const RAZITKO=`<svg viewBox="0 0 200 220"><ellipse cx="100" cy="206" rx="78" ry="9" fill="#B9D3EA"/>
<path d="M82 62h36l4 36H78z" fill="#B8703A"/><circle cx="100" cy="40" r="34" fill="#D98C4A"/><ellipse cx="88" cy="26" rx="11" ry="7" fill="#EDB07A" transform="rotate(-28 88 26)"/>
<path d="M50 122c-22 2-34 16-36 32M150 122c20-4 30-20 30-38" fill="none" stroke="#B8703A" stroke-width="9" stroke-linecap="round"/><circle cx="180" cy="80" r="9" fill="#D98C4A"/><circle cx="14" cy="158" r="9" fill="#D98C4A"/>
<rect x="42" y="94" width="116" height="88" rx="18" fill="#D98C4A"/><rect x="34" y="174" width="132" height="22" rx="8" fill="#E4483B"/><rect x="44" y="194" width="112" height="10" rx="4" fill="#1F2A5A"/>
<circle cx="78" cy="130" r="13" fill="#fff"/><circle cx="122" cy="130" r="13" fill="#fff"/><circle cx="81" cy="132" r="6.500" fill="#1F2A5A"/><circle cx="125" cy="132" r="6.500" fill="#1F2A5A"/>
<path d="M82 152c9 12 27 12 36 0z" fill="#1F2A5A"/><circle cx="60" cy="150" r="6" fill="#E98A6A"/><circle cx="140" cy="150" r="6" fill="#E98A6A"/></svg>`;
const ZVIRATA=['fox','owl','hedgehog','rabbit','tiger','frog','penguin','elephant'].filter(x=>vsechnyObrazky().includes(x));
const img=n=>`<img src="img/${n}.svg" alt="" draggable="false">`;

// ---------- uložený postup ----------
const PRAZDNE=()=>({deti:[{j:'',z:'fox',pis:{},lek:{},hv:0}],akt:0,nast:{verz:false,slab:true,volno:false}});
let S;try{S=JSON.parse(localStorage.getItem('tiskanek'))}catch(e){}if(!S||!S.deti||!S.deti.length)S=PRAZDNE();
const uloz=()=>{zkontrolujVyzvu();try{localStorage.setItem('tiskanek',JSON.stringify(S))}catch(e){}};
const D=()=>S.deti[S.akt]||S.deti[S.akt=0];

// ---------- zvuk ----------
// Vlasta 4.0. Značky ve čtečce zůstávají v čase původní nahrávky.
// Soubory z*.mp3 mají ticho odstraněné již při převodu.
function nastavTempo(audio,volba=1){
 const rychlost=1.05*volba;
 audio.preservesPitch=true;
 audio.defaultPlaybackRate=rychlost;
 audio.playbackRate=rychlost;
}
function nactiHlas(audio,slozka,id,volba=1,odSlova=null){
 audio.src=slozka+'/'+id+'.mp3';
 nastavTempo(audio,volba);
 const zacatek=odSlova??((slozka==='predcitani'||id.startsWith('vl'))?0.04:0);
 if(zacatek>0)audio.currentTime=zacatek;
}
const au=new Audio();let fr=[],zn=0,poS=null,krok=null,tempoDalsi=1;
function rekni(...k){const tempo=tempoDalsi;tempoDalsi=1;const t=++zn;fr=k.filter(x=>ZVUKY[x]);au.pause();let i=0;const kr=krok;krok=null; // kr(i) se zavolá na začátku každé nahrávky
 const dal=()=>{if(t!==zn)return;kr&&kr(i);if(i>=fr.length){if(poS){const dalsi=poS;poS=null;dalsi();}return;}nactiHlas(au,'zvuk',ZVUKY[fr[i++]],tempo);au.onended=dal;au.onerror=dal;const p=au.play();p&&p.catch(()=>{});};dal();}
const ticho=()=>{zn++;au.pause();};
const zvukZnaku=g=>/\d/.test(g)?'C:'+g:'N:'+(g.toLowerCase()==='ch'?'Ch':g.toUpperCase());
let ac;function cink(ok){if(S.nast.bezEfektu)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();(ok?[660,880,1175]:[260]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.32);});}catch(e){}}
const nah=a=>a[Math.floor(Math.random()*a.length)],mich=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const chvala=()=>'F:'+nah(['Výborně!','Paráda!','Skvěle!','To se ti povedlo!']);

// ---------- konfety ----------
function konfety(){if(S.nast.bezAnimaci)return;const c=$('#konfety'),x=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,B=['#E4483B','#2B62C9','#FFC73A','#2FA36B'];
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const p=Array.from({length:70},()=>({x:w/2+(Math.random()-.5)*w*.5,y:h*.5,u:(Math.random()-.5)*11,v:-Math.random()*13-5,r:Math.random()*6,b:nah(B),z:nah(['A','B','M','e','a','k'])}));let n=0;
 (function f(){x.clearRect(0,0,w,h);if(n++>110)return;p.forEach(q=>{q.x+=q.u;q.y+=q.v;q.v+=.42;q.r+=.08;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.b;x.font='700 24px Andika';x.fillText(q.z,0,0);x.restore();});requestAnimationFrame(f);})();}

// ---------- obrazovky ----------
let P=null,zpetF=null;
let kraj=0;
function pozadi(html){
 const svet=$('#svet');
 if(!svet)return;
 const n=html.includes('class="profil"')?1:
  /hryM|novaTip|pocM|priklad|pexeso/.test(html)?3:
  /class="poh"|sesM|id="cteni"|class="kniha"/.test(html)?4:
  /psani|slabikar|class="mriz"|lekce|class="zal"/.test(html)?2:1;
 if(kraj!==n){svet.innerHTML=Krajina.sky(n);svet.className='kraj'+n;kraj=n;}
}const akce={};
function obr(html,zpet){if(typeof konecCteni==="function")konecCteni();zastavHudbu();if(P){P.konec();P=null;}poS=null;clearTimeout(cas);pozadi(html);A.innerHTML=html;zpetF=zpet||null;A.className=(S.nast.verz?'verz ':'')+(S.nast.slab?'':'jedna')+(S.nast.bezAnimaci?' bez-animaci':'');}
let cas;const za=(f,ms)=>{clearTimeout(cas);cas=setTimeout(f,ms);};
window.zpet=()=>{if(!zpetF)return false;ticho();zpetF();return true;};
A.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[n,...a]=b.dataset.a.split('|');akce[n]&&akce[n](...a,b);});
const lista=(t,p='',hv=true)=>`<div class="lista"><button class="ko" data-a="zpet" aria-label="Zpět">${I.zpet}</button><h1>${t}</h1>${p}${hv?`<div class="hv">${hve(1)}${D().hv}</div>`:''}</div>`;
akce.zpet=()=>window.zpet();akce.rekni=k=>rekni(k);

// Tichá melodie jen v hlavní nabídce, po souhlasu v nastavení.
let hudbaCas, hudbaHlas;
function zastavHudbu(){
 clearInterval(hudbaCas);hudbaCas=null;
 if(hudbaHlas)hudbaHlas.disconnect();
 hudbaHlas=null;
}
function hudba(){
 if(!S.nast.hudba||document.hidden||hudbaCas||!A.querySelector('.domu'))return;
 try{
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();
  if(ac.state==='suspended')ac.resume();
  hudbaHlas=ac.createGain();hudbaHlas.gain.value=.035;hudbaHlas.connect(ac.destination);
  let i=0;
  const motiv=[0,4,7,12,9,7,4,null,2,5,9,7,4,2,0,null,4,7,12,14,12,9,7,null,5,4,2,7,0,null,null,null];
  hudbaCas=setInterval(()=>{
   const nota=motiv[i++%motiv.length];
   if(nota===null||!au.paused)return;
   const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
   o.frequency.value=261.63*Math.pow(2,nota/12);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.04);
   g.gain.exponentialRampToValueAtTime(.001,t+.8);
   o.connect(g);g.connect(hudbaHlas);o.start(t);o.stop(t+.81);
  },440);
 }catch(e){zastavHudbu();}
}
A.addEventListener('pointerdown',hudba);
document.addEventListener('visibilitychange',()=>{if(document.hidden)zastavHudbu();else{uloz();hudba();}});

const nalepky=['fox','penguin','frog','lion','rocket','butterfly','dragon-face','owl','dolphin','castle'];
function album(){
 const h=D().hv;
 return `<h2 class="nad">Samolepky</h2><div class="volby">${nalepky.map((n,i)=>h>=(i+1)*5?
 `<button data-a="nalepka|${i}" style="border-radius:50%;transform:rotate(${i%2?7:-7}deg)">${img(n)}</button>`:
 `<button disabled>${(i+1)*5} ★</button>`).join('')}</div>
 <h2 class="nad">Medaile za pohádky</h2><div class="odmeny-grid">${[5,20,50].map((n,i)=>
 `<article class="odmena"><span class="odmena-ikona">${pocetPohadek()>=n?['🥉','🥈','🥇'][i]:'🔒'}</span><p>${n} pohádek</p></article>`).join('')}</div>`;
}
function pocetPohadek(){return PRIBEHY.filter(p=>(D().cte||{})[p.n]).length;}
akce.nalepka=i=>{if(D().hv>=(+i+1)*5){D().z=nalepky[i];uloz();cink(true);domu();}};
const omalovanky=[
 '<path d="M170 341V175L300 55L430 175V341ZM140 191L300 32L460 191L430 206L300 84L170 206Z"/><rect x="208" y="211" width="70" height="70"/><path d="M243 211V281M208 246H278M318 341V215H391V341M40 341H560M85 341V258H108V341"/><circle cx="96" cy="210" r="61"/><circle cx="375" cy="279" r="5"/><circle cx="510" cy="70" r="38"/>',
 '<path d="M232 290Q195 115 300 20Q405 115 368 290ZM236 278L169 328Q160 232 224 211M364 278L431 328Q440 232 376 211M256 290Q260 348 300 386Q340 348 344 290M246 96H354M228 244H372"/><circle cx="300" cy="164" r="44"/><circle cx="300" cy="164" r="31"/><circle cx="91" cy="92" r="42"/><ellipse cx="91" cy="92" rx="77" ry="13" transform="rotate(-23 91 92)"/><path d="M485 65L498 98L535 100L507 124L517 161L485 140L453 161L463 124L435 100L472 98Z"/>'
];
const nazvyOmalovanek=['Domeček','Raketa'];
for(const [nazev,svg] of dalsiOmalovanky()){
 nazvyOmalovanek.push(nazev);
 omalovanky.push(svg);
}
const kresba=i=>`<svg viewBox="0 0 600 400" width="100%" fill="white" stroke="black" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${omalovanky[i]}</svg>`;
function tiskObsah(typ,i){
 const j=esc(D().j||'________________');
 if(typ==='diplom')return `<section style="border:6px double #29557a;text-align:center;padding:40px 10px"><h1 style="font-size:44px">Diplom</h1><h2>${j}</h2><p>Za vytrvalost při čtení a psaní</p><h2>★ ${D().hv} ★</h2><p>Počet přečtených pohádek · ${pocetPohadek()}</p><p>${new Date().toLocaleDateString('cs-CZ')}</p><br><p>Podpis __________________</p></section>`;
 if(typ==='barvy')return `<h1>${nazvyOmalovanek[i]}</h1>${kresba(i)}<p>Vybarvi obrázek a dokresli okolí.</p>`;
 const l=LEKCE[i];
 const radky=[l.p.join('   '),l.p.map(MAL).join('   '),...l.slab.slice(0,3),...l.slova.slice(0,3).map(w=>w.t)];
 return `<h2>Lekce ${i+1} · ${j}</h2><p>Obtáhni vzor a pokračuj na řádku.</p>${radky.map(w=>`<div style="font-size:28px;line-height:1.75;color:#999;border-bottom:1px solid #444;margin:8px 0">${w}　${w}</div>`).join('')}<p>Přečti a nakresli.</p><b>${cista(l.vety[0]||l.slova[0].t)}</b>`;
}
akce.papir=(typ,i)=>{
 const html='<meta charset="utf-8"><style>body{font:18px sans-serif;margin:6%;line-height:1.45}</style>'+tiskObsah(typ,+i);
 if(window.Android&&window.Android.tisk){window.Android.tisk(html);return;}
 const w=window.open('','_blank');if(w){w.document.write(html);w.document.close();w.print();}
};
function tiskMenu(){
 return `<section><h2>Tisk nebo uložení do PDF</h2>
 <details><summary>Omalovánky · ${omalovanky.length}</summary><div class="tisk-vyber">${nazvyOmalovanek.map((n,i)=>`<button data-a="papir|barvy|${i}">${kresba(i)}${n}</button>`).join('')}</div></details>
 ${D().hv?'<button class="tl m" data-a="papir|diplom|0">Diplom</button>':'<p>Diplom se otevře po první hvězdičce.</p>'}
 <details><summary>Pracovní listy podle lekce</summary>${LEKCE.map((l,i)=>`<button class="tl" data-a="papir|list|${i}">${i+1}. ${l.p.join(' ')}</button>`).join('')}</details></section>`;
}

// Jeden místní den, jeden poklad. Každé dítě má svůj vlastní začátek.
function dnes(d=new Date()){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function vyzvaDne(d,den=dnes()){
 if(!d.vyzva||d.vyzva.den<den)d.vyzva={den,start:d.hv,hotovo:false};
 return d.vyzva;
}
function zkontrolujVyzvu(){
 const d=D(),v=vyzvaDne(d);
 if(!v.hotovo&&d.hv-v.start>=5){
  v.hotovo=true;
  d.poklady=(d.poklady||0)+1;
 }
}
function denniStav(){
 const d=D(),v=vyzvaDne(d);
 return v.hotovo?'💎 Dnešní poklad je tvůj!':'⭐ Dnešní výzva · '+Math.min(5,Math.max(0,d.hv-v.start))+' / 5';
}
const pokladZvirata=['turtle','zebra','parrot','camel','giraffe'],pokladCeny=[1,3,5,7,10];
akce.vyzva=()=>{
 const d=D();
 obr(lista('Moje poklady')+`<div class="obsah"><div class="stred" style="text-align:center">
 <h2>${denniStav()}</h2><p>Za pět hvězdiček za den získáš drahokam. Zítra tě čeká další.</p>
 <h2>💎 ${d.poklady||0}</h2><div class="odmeny-grid">${pokladZvirata.map((z,i)=>{
  const n=pokladCeny[i];
  return `<button class="odmena" data-a="poklad|${i}" ${(d.poklady||0)<n?'disabled':''}><span style="display:block">${(d.poklady||0)>=n?img(z):'🔒'}</span>${n} 💎</button>`;
 }).join('')}</div>
 <p>Vyber si odemčeného kamaráda.</p>
 <button class="tl m" data-a="hry">Hrát hry</button> <button class="tl" data-a="ctu">Číst</button></div></div>`,domu);
};
akce.poklad=i=>{
 const d=D(),z=pokladZvirata[+i];
 if(z&&(d.poklady||0)>=pokladCeny[+i]){d.z=z;uloz();cink(true);domu();}
};
function domu(){uloz();setTimeout(hudba,0);const d=D(), hot=Object.values(d.lek||{}).filter(x=>Number(x)>0).length;
 const svety=[['k1','pismena','A a','pencil','Písmenková země','Písmena a psaní'],['k2','slabikar','MA','books','Slabikový vláček','Čtení po slabikách'],['k6','slova','PES','red-apple','Království slov','Piš celá slova'],['k4','ctu','','owl','Kouzelná knihovna','Věty a pohádky'],['k3','hry','','puzzle-piece','Herní svět','Uč se hraním'],['k5','pocty','123','','Svět čísel','Počítej a objevuj']];
 const ik=Krajina.icon;
 const dole=[['mapa','book','Cesta'],['vyzva','aim','Výzva'],['odmeny','trophy','Odměny'],['mazlicek','gift','Kamarád']];
 obr(`<header class="profil">
 <button class="jmeno" data-a="kdo" aria-label="Vybrat dítě">${img(d.z)}
 <span><b>${esc(d.j)||'Čtenář '+(S.akt+1)}</b><span class="skore"><span class="meritko" role="progressbar" aria-label="Dokončené lekce" aria-valuenow="${hot}" aria-valuemin="0" aria-valuemax="${LEKCE.length}"><i style="width:${100*hot/LEKCE.length}%"></i></span>${hot}/${LEKCE.length}</span></span></button>
 <button class="bodyHvezdy" data-a="odmeny" aria-label="Odměny, ${d.hv} hvězdiček">${ik('star')}${d.hv}</button>
 <button class="rodina" data-a="brana" aria-label="Pro rodiče">${ik('family')}</button></header>
 <main class="domu vyprava"><div class="obory">${svety.map(([k,ak,z,o,t,p])=>`<button class="karta ${k}" data-a="${ak}"><span class="ob">${o?img(o):'<span class="raz">123</span>'}</span><span class="svet-nazev">${t}</span><small>${p}</small></button>`).join('')}</div></main>
 <nav class="pristav">${dole.map(([a,ikona,t])=>`<button data-a="${a}" ${a==='vyzva'?'aria-label="'+denniStav()+'"':''}>${ik(ikona)}${t}${a==='vyzva'?`<small>${d.vyzva.hotovo?'✓':Math.max(0,d.hv-d.vyzva.start)+'/5'}</small>`:''}</button>`).join('')}</nav>`);}

const odznaky=()=>{const d=D(),l=Object.values(d.lek||{}).filter(Boolean).length,p=Object.values(d.pis||{}).filter(x=>x>=3).length,c=Object.values(d.cte||{}).filter(Boolean).length;return [['🌱','První krůček',l>=1,'Dokonči jednu lekci'],['🚂','Strojvedoucí',l>=5,'Dokonči pět lekcí'],['🏰','Mistr slabik',l>=LEKCE.length,'Dokonči všechny lekce'],['✏️','Malý písař',p>=5,'Napiš samostatně pět znaků'],['📚','Knihomol',c>=5,'Přečti pět textů'],['⭐','Hvězdný čtenář',d.hv>=50,'Získej 50 hvězd']];};
akce.odmeny=()=>obr(lista('Moje odměny')+`<div class="obsah"><div class="odmeny-grid">${odznaky().map(([e,t,ok,p])=>`<article class="odmena ${ok?'ziskana':''}"><span class="odmena-ikona">${ok?e:'🔒'}</span><h2>${t}</h2><p>${ok?'Získáno!':p}</p></article>`).join('')}</div>${album()}</div>`,domu);
akce.mapa=()=>obr(lista('Moje dobrodružství')+`<div class="obsah"><div class="mapa-cesta">${LEKCE.map((l,i)=>`<button class="mapa-bod ${D().lek[i]?'hot':''}" data-a="lekce|${i}"><span>${D().lek[i]?'⭐':'🚂'}</span><b>${i+1}. ${l.p.join(', ')}</b><small>${D().lek[i]?'Splněno':'Objevuj slabiky'}</small></button>`).join('')}</div></div>`,domu);
const dekorace=[['🌼','Květina',0],['🧸','Medvídek',10],['🌈','Duha',25],['🏰','Hrad',50],['🚀','Raketa',100]];
akce.mazlicek=()=>{const d=D();obr(lista('Můj kamarád')+`<div class="obsah"><div class="mazlicek-pokoj"><div class="mazlicek-zvire">${img(d.z)}</div><span class="mazlicek-dekor">${dekorace[d.dekor||0]?.[0]||'🌼'}</span></div><h2 class="nad">Vyzdob si pokojíček</h2><div class="odmeny-grid">${dekorace.map(([e,t,n],i)=>`<button class="odmena ${d.dekor===i?'ziskana':''}" data-a="dekor|${i}" ${d.hv<n?'disabled':''}><span class="odmena-ikona">${e}</span><b>${t}</b><small>${d.hv<n?'🔒 '+n+' hvězd':'Vybrat'}</small></button>`).join('')}</div></div>`,domu);};
akce.dekor=i=>{i=+i;if(!dekorace[i]||D().hv<dekorace[i][2])return;D().dekor=i;uloz();cink(true);akce.mazlicek();};
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
akce.kdo=()=>{if(S.deti.length<2){rekni('F:Ahoj! Co dnes budeme dělat?');return;}obr(lista('Kdo si hraje?','',false)+`<div class="obsah"><div class="volby">${S.deti.map((d,i)=>`<button data-a="vyber|${i}" style="flex-direction:column;font-size:calc(var(--u)*3)">${img(d.z)}${esc(d.j)}</button>`).join('')}</div></div>`,domu);};
akce.vyber=i=>{S.akt=+i;uloz();domu();};

// ---------- výběr písmen ----------
const ABC='A Á B C Č D Ď E É Ě F G H Ch I Í J K L M N Ň O Ó P Q R Ř S Š T Ť U Ú Ů V W X Y Ý Z Ž'.split(' ');
let zal='V';
const SAD={V:ABC,m:ABC.map(MAL),c:'0123456789'.split('')};
function pismena(){const d=D(),n=[['V','VELKÁ'],['m','malá'],['c','123'],['k','Čáry a tvary']];
 const dl=zal==='k'?CVIKY.map((c,i)=>`<button class="raz1" data-a="cvik|${i}" aria-label="${c[0]}">${mini(c[1],'#2B62C9')}<small>${d.pis['k'+i]?hve(1):''}</small></button>`)
  :SAD[zal].map((g,i)=>{const h=d.pis[g]||0;return`<button class="raz1 ${SAMO.includes(g.toUpperCase())?'s':''} ${h>2?'hot':''}" data-a="znak|${i}">${g}<small>${[1,2,3].map(j=>hve(h>=j)).join('')}</small></button>`;});
 obr(lista('Písmena')+`<div class="obsah"><div class="zal">${n.map(x=>`<button class="${zal===x[0]?'on':''}" data-a="zal|${x[0]}">${x[1]}</button>`).join('')}</div><div class="mriz">${dl.join('')}</div></div>`,domu);}
akce.pismena=()=>{rekni('F:Písmena');pismena();};akce.zal=z=>{zal=z;pismena();};
function mini(t,b){const B=t.map(body),x=B.flat().map(p=>p[0]),y=B.flat().map(p=>p[1]),m=Math.min(...x)-9,n=Math.min(...y)-9;
 return`<svg viewBox="${m} ${n} ${Math.max(...x)-m+9} ${Math.max(...y)-n+9}" style="height:calc(var(--u)*6);max-width:90%" fill="none" stroke="${b}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${t.map(d=>d[0]==='.'?`<path d="M${d.slice(1)}v.1"/>`:`<path d="${d}"/>`).join('')}</svg>`;}

// ---------- psaní ----------
// W: {fr:[znaky], i, r:režim, zpet, slovo, konec, cvik}
let W;
akce.znak=i=>{const f=SAD[zal],h=D().pis[f[i]]||0;pis({fr:f,i:+i,r:h>=3?1:h+1,zpet:pismena});};
akce.cvik=i=>pis({fr:CVIKY.map((c,j)=>'k'+j),i:+i,r:1,cvik:true,zpet:pismena});
function pis(w){W=w;const g=W.fr[W.i],t=W.cvik?CVIKY[+g.slice(1)][1]:TAHY[g]&&!W.slova?TAHY[g]:slozTahy(g),zvG=W.slova?W.sl[W.i].t.toLowerCase():zvukZnaku(g);
 const hl=W.slova?`<div class="slovoP">${img(W.sl[W.i].i)}<span class="t2">${g}</span></div>`:W.slovo?`<div class="slovoP" style="${W.fr.length>6?'font-size:calc(var(--u)*3.1)':''}">${W.slovo.i?img(W.slovo.i):''}${W.fr.map((z,i)=>`<span class="${i<W.i?'h':i===W.i?'t':''}">${z}</span>`).join('')}</div>`:`<h1>${W.cvik?CVIKY[+g.slice(1)][0]:''}</h1>`;
 obr(`<div class="lista"><button class="ko" data-a="zpet" aria-label="Zpět">${I.zpet}</button>${hl}${W.cvik?'':`<button class="ko" data-a="rekni|${zvG}" aria-label="Přečti">${I.zvuk}</button>`}</div>
<div class="psani"><div class="platno"><div id="pl"></div>${W.slova&&delkaS(W.sl[W.i].t)>5?`<div class="otoc"><svg viewBox="0 0 48 34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="15" height="26" rx="3"/><path d="M24 12c6-4 12-2 14 4M38 16l-5-1M38 16l2-5"/><rect x="22" y="20" width="23" height="11" rx="3"/></svg>Otoč mobil, písmena budou větší</div>`:''}${W.r===3&&!W.slova?`<div class="vzor">${mini(t,'#2B62C9')}</div>`:''}<div class="vysl" id="vysl" style="top:auto;pointer-events:none"></div></div>
<div class="bok" id="bok">${bok()}</div></div>`,()=>W.zpet());
 P=new Psani($('#pl'),t,W.r,{znak:g,pismena:W.slova&&t.pismena,bezCisel:!!t.pismena,linky:!W.cvik,tolerance:S.nast.volno?1.4:1,tempo:W.cvik?1.5:1.1,tah:()=>cink2(),hotovo:konecZnaku});
 const uv=W.cvik?'F:Obtáhni čáru.':W.slova&&W.r===2?'F:Obtáhni celé slovo.':W.r===1?'F:Obtáhni písmeno prstem.':W.r===2?'F:Teď to zkus bez šipek.':'F:A teď úplně sám, jen na linky.';
 if(W.slovo)rekni(zvG);else if(W.cvik)W.uv?0:rekni(uv);else rekni(zvG,...(W.uv===W.r?[]:[uv]));W.uv=W.r;}
const cink2=()=>{if(S.nast.bezEfektu)return;try{ac&&cinkM()}catch(e){}};function cinkM(){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=720;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(ac.destination);o.start();o.stop(t+.13);}
function bok(){const st=W.kslovo!=null?1:W.r,ur=W.cvik||W.slovo&&W.kslovo==null?'':[1,2,3].map(r=>`<button class="ur ${st===r?'on':''}" data-a="rezim|${r}" aria-label="${['Se šipkami','Bez šipek','Samostatně'][r-1]}">${r===1&&(W.slova||W.kslovo!=null)?'<b>a</b>':I['u'+r]}</button>`).join('');
 return ur+(W.r<3?`<button class="ko" data-a="ukaz" aria-label="Ukaž, jak se píše">${I.oko}</button>`:'')+`<button class="ko" data-a="smaz" aria-label="Znovu">${I.znovu}</button>`+(W.r===3?`<button class="ko ok" data-a="hodnot" aria-label="Hotovo">${I.ok}</button>`:`<button class="ko" data-a="dalsi" aria-label="Přeskočit">${I.dal}</button>`);}
akce.rezim=r=>{if(W.slova||W.kslovo!=null)return slovoKrok(W.slova?W.i:W.kslovo,+r);W.r=+r;pis(W);};akce.ukaz=()=>{$('#vysl').innerHTML='';clearTimeout(cas);P.ukaz();};akce.smaz=()=>{clearTimeout(cas);$('#vysl').innerHTML='';$('#bok').innerHTML=bok();P.znovu();};
akce.hodnot=()=>{if(!P.ink.length)return;if(P.done)return akce.dalsi();const h=P.vyhodnot();if(h>1)konecZnaku(h);else{cink(false);rekni('F:Zkus to ještě jednou.');za(()=>P&&P.znovu(),900);}};
function konecZnaku(h){const d=D(),g=W.fr[W.i];cink(true);
 if(W.slova){d.slo=d.slo||{};const k=W.sl[W.i].t;if(W.r>(d.slo[k]||0))d.hv++;d.slo[k]=Math.max(d.slo[k]||0,W.r);}
 else{if(W.cvik||W.r>(d.pis[g]||0))d.hv++;d.pis[g]=Math.max(d.pis[g]||0,W.cvik?3:W.r);}uloz();
 if(W.slovo){if(W.i<W.fr.length-1){za(()=>{W.i++;pis(W);},750);return;}$('#vysl').innerHTML=hve(1,'hve').repeat(3);konfety();rekni(W.slovo.t.toLowerCase(),chvala());za(()=>W.konec(true),2800);return;}
 $('#vysl').innerHTML=[1,2,3].map(i=>hve(i<=h,'hve')).join('');if(W.r===3||W.cvik)konfety();if(W.slova)rekni(W.sl[W.i].t.toLowerCase(),chvala());else rekni(chvala());
 $('#bok').innerHTML=`<button class="ko" data-a="smaz" aria-label="Znovu">${I.znovu}</button><button class="ko ok" data-a="dalsi" aria-label="Dál">${I.dal}</button>`;}
akce.dalsi=()=>{if(W.slovo){if(W.i<W.fr.length-1){W.i++;pis(W);}else W.konec();return;}
 if(!W.cvik&&W.r<3)W.r++;else{if(W.i+1>=W.fr.length){W.zpet();return;}if(W.slova)return slovoKrok(W.i+1,1);W.i++;W.r=1;}pis(W);};

// ---------- slabikář ----------
const pary=p=>p==='Ch'?'Ch ch':p+' '+MAL(p);
function slabikar(){const d=D(),dal=LEKCE.findIndex((l,i)=>!d.lek[i]);
 obr(lista('Slabikář')+`<div class="obsah"><div class="mriz" style="grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*14),1fr))">${LEKCE.map((l,i)=>`<button class="raz1 ${SAMO.includes(l.p[0])?'s':''} ${d.lek[i]?'hot':''}" style="${i===dal?'background:#FFE9A8':''}" data-a="lekce|${i}">${l.p.length>1?`<span style="white-space:nowrap;font-size:.82em">${barvy(l.p.map(MAL).join(' '))}</span>`:pary(l.p[0])}<small>${d.lek[i]?hve(1):''}</small></button>`).join('')}</div></div>`,domu);
 const b=A.querySelectorAll('.raz1')[Math.max(0,dal)];b&&b.scrollIntoView({block:'center'});}
akce.slabikar=()=>{rekni('F:Slabikář');slabikar();};
let L,st,Q;akce.lekce=i=>{L=LEKCE[+i];st=0;Q=null;stranka();};
const slabiky=w=>w.s.map((s,i)=>`<span class="s${i%2}">${s}</span>`).join('');
function barvy(s){return (s.match(/ch|./gi)||[]).map(c=>c===' '?c:`<span class="${SAMO.includes(c.toUpperCase())?'sam':'sou'}">${c}</span>`).join('');}
function veta(v){return`<div class="veta" data-v="${esc(v)}"><button class="ko hl" data-a="vetu" aria-label="Přečti větu">${I.zvuk}</button><p>${casti(v).map(c=>c.i?`<span data-a="slovo|${c.t.toLowerCase()}">${img(c.i)}${c.z}</span>`:`<span class="txt" data-a="slovo|${c.t.toLowerCase()}">${c.t}${c.z}</span>`).join(' ')}</p></div>`;}
akce.vetu=b=>rekni('V:'+b.closest('.veta').dataset.v); // text věty může obsahovat |, proto ne přes data-a
function rozsvit(b){A.querySelectorAll('.hraje').forEach(x=>x.classList.remove('hraje'));b.classList.add('hraje');setTimeout(()=>b.classList.remove('hraje'),900);}
akce.slovo=(k,b)=>{if(b.closest('.zam'))return;rekni(k);rozsvit(b);};akce.slabika=(k,b)=>{rekni('S:'+k);skladej(k);rozsvit(b);};
akce.poslab=(i,b)=>{tempoDalsi=1.15;const w=L.slova[+i],O=[...b.querySelectorAll('.sl')];krok=n=>O.forEach((x,j)=>x.classList.toggle('zni',w.s.length>1?(n<w.s.length?j===n:n===w.s.length):n===0));rekni(...(w.s.length>1?w.s.map(s=>'S:'+s.toLowerCase()):[]),w.t.toLowerCase());rozsvit(b);};
function stranka(){const T=['Slabiky','Slova','Procvičování','Čteme věty'];let h='';
 if(st===0)h=`<div class="pismR">${L.p.map(p=>`<button class="raz1 ${SAMO.includes(p)?'s':''}" data-a="rekni|P:${p}">${pary(p)}</button>`).join('')}</div><div class="sklad txt" id="sklad"></div><div class="slab">${L.slab.map(s=>`<button class="txt" data-a="slabika|${s}">${barvy(s)}</button>`).join('')}</div>`;
 else if(st===1)h=`<div class="slova">${L.slova.map((w,i)=>`<button data-a="poslab|${i}">${img(w.i)}<span class="txt sObl${w.t.length>8?' d2':w.t.length>6?' d1':''}">${w.s.map((x,i)=>`<span class="sl s${i%2}">${x}</span>`).join('')}</span></button>`).join('')}</div>`;
 else if(st===2)h=slabUkol();
 else h=L.vety.map(veta).join('');
 obr(`<div class="lekce">${lista(T[st]+' – '+L.p.join(', '))}<div class="obsah"><div class="stred">${h}</div></div><div class="pata"><button class="ko" data-a="str|-1" aria-label="Předchozí strana">${I.zpet}</button><div class="tec">${T.map((x,i)=>`<i class="${i===st?'on':''}"></i>`).join('')}</div><button class="ko ${st===3?'ok':'hl'}" data-a="str|1" ${st===2&&Q&&!Q.done?'disabled':''} aria-label="Další strana">${st===3?I.ok:I.dal}</button></div></div>`,slabikar);
 if(st===0){skladej(L.slab[0]);if(!L.ticho)rekni('P:'+L.p[0]);}L.ticho=false;if(st===2&&Q&&!Q.done&&Q.items[Q.k].listen)akce.slabPoslech();}

function slabUkol(){
 if(!Q){const words=[...new Map(LEKCE.slice(0,L.i+1).flatMap(l=>l.slova).filter(w=>w.s.length>1).map(w=>[w.t.toLowerCase(),w])).values()];const pool=[...new Set(L.slab.concat(L.slova.flatMap(w=>w.s.map(s=>s.toLowerCase()))))];
 const chyby=D().slabChyby||{};const obt=S.nast.obtizne?7:5;const items=mich(words).sort((a,b)=>(chyby['W:'+b.t]||0)-(chyby['W:'+a.t]||0)).slice(0,obt).map(w=>{const i=Math.floor(Math.random()*w.s.length),a=w.s[i].toLowerCase();return {w,i,a,opts:mich([a,...mich(pool.filter(s=>s!==a)).slice(0,3)])};});
 const listen=mich(L.slab.filter(s=>ZVUKY['S:'+s])).sort((a,b)=>(chyby['S:'+b]||0)-(chyby['S:'+a]||0)).slice(0,S.nast.obtizne?6:4).map(a=>({a,listen:true,opts:mich([a,...mich(pool.filter(s=>stejne(s)!==stejne(a))).slice(0,3)])}));
 Q={items:listen.concat(items),k:0,wrong:0,done:!listen.length&&!items.length};}
 if(Q.done)return '<h2>Výborně! Procvičování dokončeno.</h2><p>Správně vyřešeno: '+Q.items.length+'</p>';
 const q=Q.items[Q.k];if(q.listen)return `<h2>Poslouchej a vyber slabiku</h2><p>${Q.k+1} / ${Q.items.length}</p><button class="ko hl" data-a="slabPoslech" aria-label="Poslech">${I.zvuk}</button><div class="slab">${q.opts.map((s,i)=>`<button class="txt" data-a="slabTip|${i}">${barvy(s)}</button>`).join('')}</div><p role="status" id="slabStav"></p>`;return `<h2>Doplň chybějící slabiku</h2><p>${Q.k+1} / ${Q.items.length}</p><div class="slova"><button data-a="rekni|${q.w.t.toLowerCase()}">${img(q.w.i)}<span class="txt">${q.w.s.map((s,i)=>i===q.i?'___':s).join(' · ')}</span></button></div><div class="slab">${q.opts.map((s,i)=>`<button class="txt" data-a="slabTip|${i}">${barvy(s)}</button>`).join('')}</div><p role="status" id="slabStav"></p>`;
}
akce.slabPoslech=()=>{if(st===2&&Q&&!Q.done&&Q.items[Q.k].listen)rekni('S:'+Q.items[Q.k].a);};
akce.slabTip=(i,b)=>{if(st!==2||!Q||Q.done)return;const q=Q.items[Q.k];if(q.opts[+i]!==q.a){Q.wrong++;q.chyboval=true;const d=D();d.slabChyby=d.slabChyby||{};const k=q.listen?'S:'+q.a:'W:'+q.w.t;d.slabChyby[k]=(d.slabChyby[k]||0)+1;uloz();cink(false);$('#slabStav').textContent='Zkus to ještě jednou.';b.disabled=true;return;}const d=D(),k=q.listen?'S:'+q.a:'W:'+q.w.t;d.slabChyby=d.slabChyby||{};if(!q.chyboval&&d.slabChyby[k])d.slabChyby[k]--;uloz();cink(true);Q.k++;Q.done=Q.k>=Q.items.length;stranka();if(Q.done){const d=D();d.slabStat=d.slabStat||{};const old=d.slabStat[L.i]||{};d.slabStat[L.i]={spravne:Q.items.length,chyb:Q.wrong,pokusy:(old.pokusy||0)+1,celkem:(old.celkem||0)+Q.items.length,chybyCelkem:(old.chybyCelkem||0)+Q.wrong};uloz();}if(!Q.done&&Q.items[Q.k].listen)akce.slabPoslech();else if(q.w)rekni(q.w.t.toLowerCase());};

// rozklad slabiky: m + á = má
const skladej=s=>{const z=s.match(/ch|./gi);const el=$('#sklad');if(!el||!z)return;el.innerHTML=z.length<2?barvy(s):z.map(barvy).join('<em>+</em>')+'<em>=</em><b>'+barvy(s)+'</b>';const b=el.querySelector('b');if(b&&b.animate&&!S.nast.bezAnimaci&&!matchMedia('(prefers-reduced-motion:reduce)').matches)b.animate([{opacity:.25,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],{duration:420});};
akce.str=s=>{ticho();st+=+s;if(st<0)return slabikar();if(st>3){const d=D();if(!d.lek[L.i]){d.lek[L.i]=1;d.hv+=3;uloz();}cink(true);rekni('F:Hotovo! Získáváš hvězdu.');slabikar();konfety();return;}stranka();};

// ---------- slova: psaní celých krátkých slov ----------
const delkaS=t=>t.match(/ch|./gi).length;
const KRATKA=(()=>{const v=new Set(),o=[];LEKCE.forEach(l=>l.slova.forEach(w=>{const n=delkaS(w.t);if(n>2&&n<8&&!v.has(w.t)){v.add(w.t);o.push(w);}}));return o.sort((a,b)=>delkaS(a.t)-delkaS(b.t));})();
function slova(){const h=D().slo||{},dl=KRATKA.findIndex(w=>(h[w.t]||0)<3);obr(lista('Slova')+`<div class="obsah">${[3,4,5,6,7].map(n=>`<h2 class="nad">${n} ${n<5?'písmena':'písmen'}</h2><div class="mriz slM">${KRATKA.map((w,i)=>delkaS(w.t)!==n?'':`<button class="raz1 ${h[w.t]>2?'hot':''}" ${i===dl?'style="background:#FFE9A8"':''} data-a="slovopis|${i}">${img(w.i)}<span class="txt">${w.t}</span><small>${[0,1,2].map(j=>hve(h[w.t]>j)).join('')}</small></button>`).join('')}</div>`).join('')}</div>`,domu);
 if(dl>5){const b=A.querySelectorAll('.slM .raz1')[dl];b&&b.scrollIntoView({block:'center'});}}
akce.slova=()=>{rekni('F:Slova');slova();};
const velk=t=>S.nast.verz?t.toUpperCase():t;
// 1 = po písmenech, 2 = celé slovo se vzorem, 3 = celé slovo samo na linky
function slovoKrok(i,r){const w=KRATKA[i];
 if(r===1)pis({kslovo:i,slovo:w,fr:S.nast.verz?velk(w.t).split(''):w.t.match(/ch|./gi),i:0,r:2,zpet:slova,konec:ok=>{const d=D();d.slo=d.slo||{};if(ok&&!d.slo[w.t]){d.slo[w.t]=1;uloz();}slovoKrok(i,2);}});
 else pis({slova:true,sl:KRATKA,fr:KRATKA.map(x=>velk(x.t)),i,r,zpet:slova});}
akce.slovopis=i=>{const h=(D().slo||{})[KRATKA[+i].t]||0;slovoKrok(+i,h>2?2:h+1);};

// ---------- hry ----------
const HRY=[['najdi','Najdi písmeno','ear'],['zacina','Co začíná na…?','red-apple'],['sloz','Slabikový vláček','puzzle-piece'],['pexeso','Pexeso','butterfly'],['cti','Obrázkový detektiv','owl'],['slova','Tajemná krabička','books'],['vety','Čtení s obrázky','books'],['ryby','Rybaření se slabikami','🐟'],['balon','Písmenkové balónky','🎈'],['konec','Poslední slabika','🚀'],['pocetslab','Počítání slabik','🍎'],['chybs','Chybějící slabika','🧩'],['poslech','Malý posluchač','ear'],['prvnis','První slabika','🐸'],['stejnes','Slabikové dvojice','🦋']];
function hry(){obr(lista('Hraji si')+`<div class="obsah"><div class="hryM">${HRY.map((h,i)=>`<button class="karta k${[3,2,1,4,5,6][i%6]}" data-a="hra|${h[0]}"><span class="ob">${/^[a-z-]+$/.test(h[2])?img(h[2]):`<span class="herni-emoji">${h[2]}</span>`}</span>${h[1]}</button>`).join('')}</div></div>`,domu);}
akce.hry=()=>{rekni('F:Hraji si');hry();};
const poLekci=()=>{const d=D();let m=8;Object.keys(d.lek).forEach(k=>m=Math.max(m,+k));return LEKCE.slice(0,m+1);};
const bezDup=(a,f)=>{const s=new Set();return a.filter(x=>!s.has(f(x))&&s.add(f(x)));};
const stejne=s=>s.toLowerCase().replace(/y/g,'i').replace(/ý/g,'í').replace(/ů/g,'ú').replace(/w/g,'v');
// slova s obrázkem, u kterých je zřejmé, co na obrázku je
const NEJASNE=new Set('máma táta pán ema míla malá zima les los vlna dřevo box oliva zelí led úl hora'.split(' '));
const zacatek=t=>/^ch/i.test(t)?'Ch':t[0].toUpperCase(),zakl=z=>z==='Ch'?z:z.normalize('NFD')[0];
let H;akce.hra=t=>{if(t==='pexeso')return pexeso();if(NOVEHRY.includes(t))return novaHra(t);const lk=poLekci(),sl=bezDup([].concat(...lk.map(l=>l.slova)),w=>w.i);
 H={t,k:0,n:t==='slova'?8:6,sl,zn:sl.filter(w=>!NEJASNE.has(w.t.toLowerCase())),vt:VETY.filter(v=>odKdy(v.t)<lk.length),vic:sl.filter(w=>w.s.length>1&&new Set(w.s).size===w.s.length),slab:bezDup([].concat(...lk.map(l=>l.slab)),stejne),pism:[].concat(...lk.map(l=>l.p)).filter(p=>!'ÁÉÍÓÚŮÝ'.includes(p)),chyb:false,hist:[]};
 H.uvod={najdi:'F:Poslouchej a vyber.',cti:'F:Přečti slovo a vyber obrázek.',slova:'F:Přečti slovo a odkryj obrázek.',vety:'F:Přečti větu a vyber obrázek.',zacina:'F:Co začíná na písmeno:',sloz:'F:Slož slovo ze slabik.'}[t];kolo();};

const NOVEHRY=['ryby','balon','konec','pocetslab','chybs','poslech','prvnis','stejnes'];
let NH;
function novaHra(t){NH={t,k:0,n:6,chyby:0,sl:bezDup(poLekci().flatMap(l=>l.slova),w=>w.t.toLowerCase()),sy:bezDup(poLekci().flatMap(l=>l.slab),stejne)};novaKolo();}
function novaKolo(){const h=NH,t=h.t,nazev=HRY.find(x=>x[0]===t)[1];if(h.k>=h.n){const d=D();d.hv+=3;d.hryStat=d.hryStat||{};const z=d.hryStat[t]||{hry:0,chyby:0};z.hry++;z.chyby+=h.chyby;d.hryStat[t]=z;uloz();obr(lista(nazev)+`<div class="obsah"><div class="stred"><h2>Výborně! ⭐⭐⭐</h2><button class="tl" data-a="hra|${t}">Ještě jednou</button></div></div>`,hry);konfety();rekni(chvala());return;}
let w=nah(h.sl.filter(w=>w.s.length>1)),a,opts,ukol,zv='',symbol='';
const sy=h.sy,vyber=(a,p,f=x=>x)=>mich([a,...mich(bezDup(p.filter(x=>f(x)!==f(a)),f)).slice(0,3)]);
if(t==='ryby'||t==='balon'){const p=t==='balon'?bezDup(poLekci().flatMap(l=>l.p),x=>stejne(x)):sy;a=nah(p);opts=vyber(a,p,stejne);zv=(t==='balon'?'N:':'S:')+a;ukol='Poslouchej a vyber';symbol=t==='ryby'?'🐟':'🎈';}
else if(t==='poslech'){w=nah(bezDup(h.sl,x=>x.i));a=w.i;opts=vyber(a,bezDup(h.sl,x=>x.i).map(x=>x.i));zv=w.t.toLowerCase();ukol='Který obrázek slyšíš?';}
else if(t==='pocetslab'){a=String(w.s.length);opts=mich([...new Set(['1','2','3','4',a])]);ukol='Kolik slabik má slovo?';}
else if(t==='stejnes'){const pairs=h.sl.filter(x=>h.sl.some(y=>y!==x&&y.s[0].toLowerCase()===x.s[0].toLowerCase()&&y.i!==x.i));w=nah(pairs);if(!w){h.t='prvnis';return novaKolo();}const first=w.s[0].toLowerCase(),good=nah(h.sl.filter(x=>x!==w&&x.i!==w.i&&x.s[0].toLowerCase()===first));a=good.i;opts=vyber(a,bezDup(h.sl.filter(x=>x.i!==w.i&&x.s[0].toLowerCase()!==first),x=>x.i).map(x=>x.i));ukol='Najdi slovo se stejnou první slabikou';}
else{const j=t==='prvnis'?0:t==='konec'?w.s.length-1:Math.floor(Math.random()*w.s.length);a=w.s[j].toLowerCase();opts=vyber(a,sy,stejne);ukol=t==='prvnis'?'Jaká je první slabika?':t==='konec'?'Jaká je poslední slabika?':'Doplň chybějící slabiku';if(t==='chybs')ukol+=': '+w.s.map((s,i)=>i===j?'___':s).join(' · ');}
h.a=a;h.zv=zv||w.t.toLowerCase();h.zam=false;const obraz=t==='poslech'||t==='stejnes';obr(lista(nazev)+`<div class="obsah"><div class="stred"><p>${h.k+1} / ${h.n}</p><h2>${ukol}</h2><div class="ukol"><button data-a="rekni|${h.zv}" aria-label="Poslech">${zv?I.zvuk:img(w.i)}</button></div><div class="volby nove-volby">${opts.map(x=>`<button class="txt" data-a="novaTip|${x}">${obraz?img(x):symbol?'<span class="herni-emoji">'+symbol+'</span>'+barvy(x):barvy(x)}</button>`).join('')}</div><p id="novaStav" role="status"></p></div></div>`,hry);if(zv)rekni(zv);}
akce.novaTip=(x,b)=>{if(NH.zam)return;if(x!==NH.a){NH.chyby++;b.disabled=true;b.classList.add('ne');$('#novaStav').textContent='Zkus to ještě jednou.';cink(false);return;}NH.zam=true;b.classList.add('ano');$('#novaStav').textContent='Výborně!';cink(true);rekni(NH.zv);NH.k++;za(novaKolo,1600);};
const jiny=a=>{let x,n=0;do x=nah(a);while(H.hist.includes(x)&&n++<30);H.hist.push(x);return x;};
function hraObr(h){obr(`<div class="lista"><button class="ko" data-a="zpet" aria-label="Zpět">${I.zpet}</button><div class="prub"><i style="width:${H.k/H.n*100}%"></i></div><div class="hv">${hve(1)}${D().hv}</div></div><div class="obsah" style="display:flex"><div class="stred">${h}</div></div>`,['cti','slova','vety'].includes(H.t)?ctu:hry);}
function kolo(){if(H.k>=H.n){D().hv+=3;uloz();hraObr(`<div style="text-align:center"><div style="max-width:calc(var(--u)*28);margin:auto">${RAZITKO}</div><button class="tl" data-a="hra|${H.t}">${I.znovu}Ještě jednou</button></div>`);konfety();cink(true);rekni('F:Hotovo! Získáváš hvězdu.');return;}
 const uv=H.k===0?[H.uvod]:[];
 if(H.t==='najdi'){const pis=H.k<3,zd=pis?H.pism.map(p=>({t:nah([p,MAL(p)]),z:'N:'+p,k:p})):H.slab.map(s=>({t:s,z:'S:'+s,k:s}));const c=jiny(zd.map(z=>z.k)),x=zd.find(z=>z.k===c);
  H.spr=c;H.zv=x.z;const v=mich([x].concat(mich(zd.filter(z=>z.k!==c)).slice(0,3)));
  hraObr(`<div class="ukol"><button class="ko hl" data-a="rekni|${x.z}" aria-label="Poslechni si znovu">${I.zvuk}</button></div><div class="volby">${v.map(z=>`<button class="txt" data-a="tip|${z.k}">${barvy(z.t)}</button>`).join('')}</div>`);rekni(...(uv.length?uv:['F:Najdi:']),x.z);}
 if(H.t==='cti'){const w=jiny(H.sl);H.spr=w.i;H.zv=w.t.toLowerCase();const v=mich([w].concat(mich(H.sl.filter(z=>z!==w)).slice(0,2)));
  hraObr(`<div class="ukol"><span class="txt">${slabiky(w)}</span></div><div class="volby">${v.map(z=>`<button data-a="tip|${z.i}">${img(z.i)}</button>`).join('')}</div>`);if(uv.length)rekni(...uv);}
 if(H.t==='slova'){const w=jiny(H.sl);H.zv=w.t.toLowerCase();hraObr(`<div class="ukol"><span class="txt">${slabiky(w)}</span></div><div class="odkryj" id="odk"><button data-a="odkryj|${w.i}" aria-label="Odkryj obrázek">?</button></div>`);if(uv.length)rekni(...uv);}
 if(H.t==='vety'){const v=jiny(H.vt);H.spr=v.o[0];H.zv='V:'+v.t;hraObr(`<div class="ukol"><span class="txt vetaC">${v.t}</span></div><div class="volby">${mich(v.o).map(x=>`<button data-a="tip|${x}">${img(x)}</button>`).join('')}</div>`);if(uv.length)rekni(...uv);}
 if(H.t==='zacina'){const P=[...new Set(H.zn.map(w=>zacatek(w.t)))],p=jiny(P),w=nah(H.zn.filter(x=>zacatek(x.t)===p)),j=mich(H.zn.filter(x=>zakl(zacatek(x.t))!==zakl(p))).slice(0,3);H.spr=w.i;H.zv=w.t.toLowerCase();H.sl2=[w,...j];
  hraObr(`<div class="ukol"><button class="raz1 ${SAMO.includes(p)?'s':''} pismC" data-a="rekni|N:${p}">${pary(p)}</button></div><div class="volby ctyri">${mich(H.sl2).map(z=>`<button data-a="tip|${z.i}">${img(z.i)}</button>`).join('')}</div>`);rekni('F:Co začíná na písmeno:','N:'+p);}
 if(H.t==='sloz'){const w=jiny(H.vic);H.w=w;H.j=0;const cizi=nah(H.vic.filter(z=>z!==w).map(z=>z.s[0]).filter(s=>!w.s.includes(s)));const v=mich(w.s.concat(cizi));
  hraObr(`<div class="ukol"><button data-a="rekni|${w.t.toLowerCase()}">${img(w.i)}</button></div><div class="mista">${w.s.map(()=>'<span class="txt"></span>').join('')}</div><div class="volby">${v.map(s=>`<button class="txt" data-a="kus|${s}">${barvy(s)}</button>`).join('')}</div>`);rekni(...uv,w.t.toLowerCase());}
}
const dobre=(ms=1700)=>{D().hv+=H.chyb?0:1;H.chyb=false;uloz();cink(true);H.k++;za(kolo,ms);};
akce.tip=(k,b)=>{if(H.zam&&Date.now()<H.zam)return;if(k===H.spr){const ms=H.t==='vety'?3600:1700;H.zam=Date.now()+ms-50;b.classList.add('ano');rekni(H.zv,...(Math.random()<.5&&H.t!=='vety'?[chvala()]:[]));dobre(ms);}else{H.chyb=true;b.classList.add('ne');b.disabled=true;cink(false);if(H.t==='najdi')rekni(H.zv);if(H.t==='zacina'){const w=H.sl2.find(x=>x.i===k);w&&rekni(w.t.toLowerCase());}}};
akce.odkryj=i=>{$('#odk').innerHTML=`${img(i)}<div class="jakslo"><button class="ko" data-a="neslo" aria-label="Nepovedlo se">${I.znovu}</button><button class="ko hl" data-a="rekni|${H.zv}" aria-label="Poslechni si slovo">${I.zvuk}</button><button class="ko ok" data-a="slo" aria-label="Přečetl jsem správně">${I.ok}</button></div>`;rekni(H.zv);};
akce.slo=()=>{D().hv++;uloz();cink(true);H.k++;kolo();};akce.neslo=()=>{H.k++;H.n=Math.min(H.n+1,12);kolo();};
// pexeso: písmeno a obrázek, který na něj začíná
let X;function pexeso(){const sl=bezDup([].concat(...poLekci().map(l=>l.slova)),w=>w.i).filter(w=>!NEJASNE.has(w.t.toLowerCase())),n=(D().pex||0)>0?6:4,P=[],Z=new Set();
 for(const w of mich(sl)){const z=zacatek(w.t),q=zakl(z);if(!Z.has(q)){Z.add(q);P.push([z,w]);if(P.length===n)break;}}
 X={n:P.length,ok:0,otoc:[],zam:false,k:mich([].concat(...P.map(([z,w],i)=>[{p:i,h:`<span class="${SAMO.includes(z)?'sam':'sou'}">${pary(z)}</span>`,z:'N:'+z},{p:i,h:img(w.i),z:w.t.toLowerCase()}])))};
 obr(lista('Pexeso')+`<div class="obsah" style="display:flex"><div class="pex p${X.k.length}">${X.k.map((c,i)=>`<button data-a="otoc|${i}" aria-label="Karta ${i+1}"><span class="rub">${RAZITKO}</span><span class="lic">${c.h}</span></button>`).join('')}</div></div>`,hry);rekni('F:Najdi písmeno a obrázek, který na něj začíná.');}
akce.otoc=(i,b)=>{if(X.zam||b.classList.contains('on'))return;const c=X.k[i];b.classList.add('on');X.otoc.push([c,b]);rekni(c.z);if(X.otoc.length<2)return;
 const[[a,A1],[d,B1]]=X.otoc;X.otoc=[];if(a.p===d.p){A1.classList.add('par');B1.classList.add('par');cink(true);D().hv++;uloz();if(++X.ok===X.n){X.zam=true;const u=D();u.pex=(u.pex||0)+1;uloz();konfety();za(()=>{obr(lista('Pexeso')+`<div class="obsah" style="display:flex"><div class="stred" style="text-align:center"><div style="max-width:calc(var(--u)*28);margin:auto">${RAZITKO}</div><button class="tl" data-a="hra|pexeso">${I.znovu}Ještě jednou</button></div></div>`,hry);rekni(chvala());},1900);}}
 else{X.zam=true;za(()=>{A1.classList.remove('on');B1.classList.remove('on');X.zam=false;},1500);}};
akce.kus=(s,b)=>{const w=H.w;if(H.j>=w.s.length)return;if(w.s[H.j]===s){const m=A.querySelectorAll('.mista>span')[H.j++];m.innerHTML=barvy(s);b.style.visibility='hidden';if(H.j===w.s.length){const M=$('.mista');setTimeout(()=>M.classList.add('cele'),650);rekni('S:'+s.toLowerCase(),w.t.toLowerCase());dobre(2600);}else rekni('S:'+s.toLowerCase());}
 else{H.chyb=true;b.classList.remove('ne');void b.offsetWidth;b.classList.add('ne');setTimeout(()=>b.classList.remove('ne'),400);cink(false);}};

// ---------- počítání ----------
const POCTY=[['cisla','Číslice','<span class="raz cis">1<i>2</i>3</span>'],['kolik','Kolik jich je?',img('red-apple')+img('red-apple')],['najdic','Najdi číslo',img('ear')],['vic','Kde je jich víc?','<span class="raz cis">5<i>&gt;</i>2</span>'],['chybi','Co chybí?','<span class="raz cis">1<i>?</i>3</span>'],['plus','Sčítání','<span class="raz cis">2<i>+</i>1</span>'],['minus','Odčítání','<span class="raz cis">3<i>−</i>1</span>'],['tvar','Tvary','<svg viewBox="0 0 210 100" fill="#fff" style="height:60%;max-width:90%"><circle cx="50" cy="50" r="44"/><path d="M155 8L202 92H108z"/></svg>']];
const UVOD={kolik:'Kolik jich je?',najdic:'Najdi číslo:',vic:'Kde je jich víc?',chybi:'Které číslo chybí?',plus:'Kolik je to dohromady?',minus:'Kolik jich zbylo?',tvar:'Najdi tvar:'};
const uroven=t=>((D().mat||{})[t]||0);
function pocty(){obr(lista('Počítám')+`<div class="obsah"><div class="pocM">${POCTY.map((h,i)=>`<button class="karta k${[5,1,3,2,4,2,1,3][i]}" data-a="${h[0]==='cisla'?'cisla':'pocet|'+h[0]}"><span class="ob">${h[2]}</span>${h[1]}<small>${h[0]==='cisla'?'':hve(uroven(h[0])>0)+hve(uroven(h[0])>1)}</small></button>`).join('')}</div></div>`,domu);}
akce.pocty=()=>{rekni('F:Počítám');pocty();};
// skupina obrázků; po klepnutí se počítají nahlas
const hejno=(v,n,o={})=>`<div class="hejno ${o.c||''}">${Array.from({length:n},(x,i)=>o.mrt?`<span>${img(v)}</span>`:`<button data-a="pocitej" class="${o.pryc&&i>=n-o.pryc?'pryc':''}">${img(v)}</button>`).join('')}</div>`;
akce.pocitej=b=>{if(b.classList.contains('pryc'))return;const h=b.closest('.pocitadlo')||b.parentElement,uz=h.querySelectorAll('[data-n]').length;
 if(b.dataset.n){if(uz>=h.querySelectorAll('.hejno button:not(.pryc)').length||h.classList.contains('hejno')&&uz>=h.children.length)h.querySelectorAll('[data-n]').forEach(x=>x.removeAttribute('data-n'));else return;return akce.pocitej(b);}
 b.dataset.n=uz+1;rekni('C:'+(uz+1));};
let cis=1;akce.cisla=()=>{cis=1;cislo();};
function cislo(){obr(`<div class="lekce">${lista('Číslice')}<div class="obsah"><div class="stred"><div class="cisK"><div class="cisV"><button class="velke" data-a="rekni|C:${cis}">${cis}</button><button class="tl" data-a="napisc">${I.tuzka}Napsat</button></div><div class="pocitadlo">${cis?hejno(VECI[cis%VECI.length],cis):'<div class="hejno"></div>'}</div></div></div></div>
<div class="pata"><button class="ko" data-a="cstr|-1" aria-label="Předchozí">${I.zpet}</button><div class="tec">${CISLA.map((x,i)=>`<i class="${i===cis?'on':''}"></i>`).join('')}</div><button class="ko hl" data-a="cstr|1" aria-label="Další">${I.dal}</button></div></div>`,pocty);rekni('C:'+cis,...(cis===1?['F:Klepej a počítej.']:[]));}
akce.cstr=s=>{cis+=+s;if(cis<0||cis>10){ticho();return pocty();}cislo();};
akce.napisc=()=>pis({fr:String(cis).split(''),i:0,r:1,zpet:cislo});
let M;akce.pocet=t=>{M={t,k:0,n:6,ch:0,max:uroven(t)?10:5,hist:[]};uloha();};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function uloha(){if(M.k>=M.n){const d=D();d.mat=d.mat||{};if(M.ch<=1)d.mat[M.t]=Math.max(d.mat[M.t]||0,M.max===10||M.t==='tvar'?2:1);d.hv+=3;uloz();M.konec=true;
  H={k:1,n:1};hraObr(`<div style="text-align:center"><div style="max-width:calc(var(--u)*28);margin:auto">${RAZITKO}</div><button class="tl" data-a="pocet|${M.t}">${I.znovu}Ještě jednou</button></div>`);zpetF=pocty;konfety();cink(true);rekni('F:Hotovo! Získáváš hvězdu.');return;}
 const t=M.t,m=M.max,v=nah(VECI);let sp,h='',vyb=null,zv=[],n=0,a,b;
 do{ // zadání se v jednom kole neopakují
  if(t==='kolik'||t==='najdic')sp=rnd(t==='kolik'?1:0,m),a=sp;
  if(t==='vic'){do{a=rnd(1,m);b=rnd(1,m);}while(a===b);sp=Math.max(a,b);}
  if(t==='chybi'){a=rnd(0,m-3);b=rnd(1,2);sp=a+b;}
  if(t==='plus'){a=rnd(1,m-1);b=rnd(1,m-a);sp=a+b;}
  if(t==='minus'){a=rnd(2,m);b=rnd(1,a-1);sp=a-b;}
  if(t==='tvar'){a=rnd(0,3);sp=a;}
 }while((M.hist.includes(a+','+b)&&n++<40)&&(t!=='tvar'||n<3&&M.hist[M.hist.length-1]===a+','+b));
 M.hist.push(a+','+b);M.spr=String(sp);
 if(t==='kolik')h=`<div class="pocitadlo">${hejno(v,sp)}</div>`;
 if(t==='najdic'||t==='tvar')h=`<div class="ukol"><button class="ko hl" data-a="zadani" aria-label="Poslechni si znovu">${I.zvuk}</button></div>`;
 if(t==='chybi')h=`<div class="rada">${[0,1,2,3].map(i=>i===b?'<span class="q">?</span>':`<span>${a+i}</span>`).join('')}</div>`;
 if(t==='plus')h=`<div class="pocitadlo prik"><div>${hejno(v,a)}<b>${a}</b></div><em>+</em><div>${hejno(v,b)}<b>${b}</b></div></div>`;
 if(t==='minus')h=`<div class="pocitadlo prik jeden"><div>${hejno(v,a,{pryc:b})}<b>${a} − ${b}</b></div></div>`;
 if(t==='vic')vyb=[a,b].map(x=>[x,hejno(v,x,{mrt:1})]);
 if(t==='tvar')vyb=mich([0,1,2,3]).map(i=>[i,`<svg viewBox="0 0 100 100" fill="${['#2B62C9','#E4483B','#2FA36B','#FFC73A'][(i+M.k)%4]}" style="height:calc(var(--u)*13)">${TVARY[i][1]}</svg>`]);
 if(!vyb){const bl=[];for(let i=Math.max(t==='kolik'?1:0,sp-3);i<=Math.min(10,sp+3);i++)if(i!==sp)bl.push(i);vyb=[sp].concat(mich(bl).slice(0,3)).sort((x,y)=>x-y).map(x=>[x,x]);}
 M.vys=t==='tvar'?['T:'+TVARY[sp][0]]:t==='plus'?['C:'+a,'F:plus','C:'+b,'F:je to','C:'+sp]:t==='minus'?['C:'+a,'F:mínus','C:'+b,'F:je to','C:'+sp]:['C:'+sp];
 M.zad=['F:'+UVOD[t]].concat(t==='najdic'||t==='tvar'?M.vys:[]);
 H={k:M.k,n:M.n};hraObr(`${h}<div class="volby cisla ${t==='vic'?'vic':''}">${vyb.map(x=>`<button data-a="odpoved|${x[0]}">${x[1]}</button>`).join('')}</div>`);zpetF=pocty;
 const kratce=M.k&&!['najdic','tvar'].includes(t);if(!kratce)rekni(...M.zad);M.bl=false;M.sp1=false;}
akce.zadani=()=>rekni(...M.zad);
akce.odpoved=(x,b)=>{if(M.bl)return;if(x===M.spr){M.bl=true;b.classList.add('ano');if(!M.sp1)D().hv++;else M.ch++;uloz();cink(true);rekni(...M.vys,...(Math.random()<.4?[chvala()]:[]));M.k++;za(uloha,['plus','minus'].includes(M.t)?4200:2100);}
 else{M.sp1=true;b.classList.add('ne');b.disabled=true;cink(false);}};

// ---------- čtu si ----------
const CTU=[['hra|slova','Čtu slova',`<span class="raz">les</span>`],['hra|cti','Přečti a najdi',img('eye')],['prvni','První věty',img('red-apple')],['hra|vety','Věta a obrázek',img('automobile')],['kratke','Příběhy',img('dog')],['pohadky','Pohádky',img('castle')],['slovnik','Slovníček',img('books')]];
const PRVNI=LEKCE.map(l=>({n:'Věty '+l.p.join(', '),p:l.p,v:l.vety}));
function ctu(){obr(lista('Čtu si')+`<div class="obsah"><div class="sesM">${CTU.map((h,i)=>`<button class="karta k${[6,3,2,1,5,4,6][i]}" data-a="${h[0]}"><span class="ob">${h[2]}</span>${h[1]}</button>`).join('')}</div></div>`,domu);}
akce.ctu=()=>{rekni('F:Čtu si');ctu();};
// Malé stránky drží počet tlačítek ve WebView nízko.
akce.slovnik=(d='0',str='0')=>{
 const filtr=Number(d)||0, page=Number(str)||0;
 const words=SLOVNIK.filter(w=>!filtr||Math.min(7,delkaS(w))===filtr);
 const pages=Math.ceil(words.length/24);
 const nav=(n,label)=>`<button style="min-height:48px;padding:10px;border-radius:16px;background:white" data-a="slovnik|${filtr}|${n}">${label}</button>`;
 obr(lista('Slovníček')+`<div class="obsah"><div class="stred">
 <div class="volby">${[0,2,3,4,5,6,7].map(n=>`<button class="${filtr===n?'ano':''}" data-a="slovnik|${n}|0">${n===7?'7+':n||'Vše'}</button>`).join('')}</div>
 <p>Počet písmen · ${words.length} slov</p>
 <div style="display:flex;align-items:center;justify-content:space-around">${page?nav(page-1,'Zpět'):''} ${page+1} / ${pages} ${page+1<pages?nav(page+1,'Další'):''}</div>
 <div class="volby">${words.slice(page*24,page*24+24).map(w=>`<button class="txt" data-a="slovo|${w}" style="font-size:clamp(18px,5vw,32px);min-height:48px">${w}</button>`).join('')}</div></div></div>`,ctu);
};
let vyb='P';const sada=()=>({K:KRATKE,P:PRIBEHY,V:PRVNI})[vyb];
function seznam(){const c=D().cte||{};if(vyb==='V')return obr(lista('První věty')+`<div class="obsah"><div class="mriz" style="grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*14),1fr))">${PRVNI.map((p,i,v)=>`<button class="raz1 ${c[p.n]?'hot':''}" ${i===v.findIndex(x=>!c[x.n])?'style="background:#FFE9A8"':''} data-a="poh|${i}">${p.p.length>1?`<span style="white-space:nowrap;font-size:.82em">${barvy(p.p.map(MAL).join(' '))}</span>`:pary(p.p[0])}<small>${c[p.n]?hve(1):''}</small></button>`).join('')}</div></div>`,ctu);obr(lista(vyb==='K'?'Příběhy':'Pohádky')+`<div class="obsah"><div class="poh">${sada().map((p,i)=>`<button data-a="${vyb==='P'?'kniha':'poh'}|${i}">${vyb==='P'?`<img class="obal" loading="${i<12?'eager':'lazy'}" src="kniha/${i}.webp" alt="">`:img(p.i)}<span class="txt">${p.n}</span>${c[p.n]?hve(1,'prec'):''}</button>`).join('')}</div></div>`,ctu);}
akce.pohadky=()=>{vyb='P';rekni('F:Pohádky');seznam();};akce.kratke=()=>{vyb='K';seznam();};akce.prvni=()=>{vyb='V';seznam();};
// nejdřív čte dítě: zvuk věty se odemkne až po klepnutí na fajfku
akce.poh=i=>{const p=sada()[+i];obr(lista(p.n,`<button class="ko hl" id="cel" style="display:none" data-a="celou|${i}" aria-label="Přečti celé">${I.zvuk}</button>`)+`<div class="obsah"><div class="stred" id="cteni">${p.i?scenaKnihy(p,vyb==='P'?+i:-1):''}${p.v.map((v,j)=>veta(v).replace('class="veta"',`class="veta zam ${j?'':'ted'}"`).replace(/<button class="ko hl" data-a="[^"]*" aria-label="[^"]*">.*?<\/button>/s,`<button class="ko ok" data-a="precteno|${i}|${j}" aria-label="Přečetl jsem">${I.ok}</button>`)).join('')}<div id="otaz"></div></div></div>`,seznam);rekni('F:Nejdřív si to přečti, potom si to poslechni.');};
akce.precteno=(i,j,b)=>{const p=sada()[+i],V=A.querySelectorAll('#cteni>.veta'),v=V[+j];if(!v.classList.contains('ted'))return;v.classList.remove('zam','ted');b.className='ko hl';b.dataset.a='vetu';b.setAttribute('aria-label','Přečti větu');b.innerHTML=I.zvuk;rekni('V:'+p.v[j]);
 const d=V[+j+1];if(d){d.classList.add('ted');d.scrollIntoView({block:'center',behavior:'smooth'});return;}
 $('#cel').style.display='';
 if(!p.q){const u=D();u.cte=u.cte||{};u.hv+=u.cte[p.n]?0:2;u.cte[p.n]=1;uloz();konfety();rekni('V:'+p.v[j],chvala());return;}
 otazkaPohadky(p,i);$('#otaz').scrollIntoView({block:'end',behavior:'smooth'});rekni('V:'+p.v[j],'V:'+p.q);};
function otazkaPohadky(p,i){
 $('#otaz').innerHTML=veta(p.q)+`<div class="volby">${mich(p.a).map(a=>`<button data-a="odp|${i}|${a}">${img(a)}</button>`).join('')}</div>`;
}
akce.celou=i=>{if(vyb==='P')return akce.kniha(i);const p=sada()[+i],V=A.querySelectorAll('#cteni>.veta');let j=0;const dal=()=>{V.forEach(v=>v.classList.remove('hraje'));if(j>=p.v.length||!document.contains(V[0]))return;V[j].classList.add('hraje');V[j].scrollIntoView({block:'center',behavior:'smooth'});poS=dal;rekni('V:'+p.v[j++]);};poS=null;dal();};
function pokus(p,b,spravne){
 const d=D();
 const stats=d.porozumeni||(d.porozumeni={});
 const zaznam=stats[p.n]||(stats[p.n]={otazky:0,napoprve:0,chyby:0});
 if(!b.parentElement.querySelector('.ne')){
  zaznam.otazky++;
  if(spravne)zaznam.napoprve++;
 }
 if(!spravne){zaznam.chyby++;b.classList.add('ne');b.disabled=true;cink(false);}
 uloz();
 return spravne;
}
function docteno(p,b){
 const d=D();
 d.cte=d.cte||{};
 d.hv+=d.cte[p.n]?1:3;
 d.cte[p.n]=1;
 uloz();cink(true);konfety();rekni(chvala());
 b.classList.add('ano');
 b.parentElement.querySelectorAll('button').forEach(x=>x.disabled=true);
 $('#otaz').insertAdjacentHTML('beforeend','<div class="volby"><button data-a="zpet">Zpět na výběr</button></div>');
}
akce.odp=(i,a,b)=>{
 const p=sada()[+i];
 if(!pokus(p,b,a===p.a[0]))return;
 if(!p.dotaz)return docteno(p,b);
 cink(true);
 $('#otaz').innerHTML=veta(p.dotaz)+`<div class="volby">${mich([0,1,2]).map(j=>
  `<button class="txt" style="min-height:52px;font-size:clamp(18px,5vw,32px);width:94%" data-a="vyznam|${i}|${j}">${p.moznosti[j]}</button>`).join('')}</div>`;
 $('#otaz').scrollIntoView({block:'end'});
 rekni('V:'+p.dotaz);
};
akce.vyznam=(i,j,b)=>{
 const p=sada()[+i];
 if(pokus(p,b,+j===0))docteno(p,b);
 else rekni('V:'+p.moznosti[j]);
};
function prehledCteni(d){
 const hodnoty=Object.values(d.porozumeni||{});
 if(!hodnoty.length)return '';
 const suma=k=>hodnoty.reduce((a,x)=>a+x[k],0);
 const opakovat=Object.entries(d.porozumeni).filter(([,x])=>x.chyby).sort((a,b)=>b[1].chyby-a[1].chyby).slice(0,3);
 return `<p>Porozumění napoprvé <b>${suma('napoprve')} z ${suma('otazky')}</b></p>${opakovat.length?'<p>K procvičení · '+opakovat.map(([n])=>esc(n)).join(', ')+'</p>':''}`;
}

// ---------- rodiče ----------
akce.brana=()=>{const a=6+Math.floor(Math.random()*4),b=3+Math.floor(Math.random()*6),v=a*b;obr(lista('Pro rodiče','',false)+`<div class="obsah" style="display:flex"><div class="brana"><p style="font-size:calc(var(--u)*5);font-weight:700">${a} × ${b} = ?</p><div class="volby">${mich([v,v+a,v-b,v+2]).map(x=>`<button data-a="${x===v?'rodice':'domu'}">${x}</button>`).join('')}</div></div></div>`,domu);};
akce.domu=domu;let maz=-1,nz=0;
// Záloha obsahuje jen postup a nastavení. Obrázky a namluvené věty zůstávají v APK.
function zabal(data){
 return JSON.stringify({aplikace:'Tiskánek',verze:1,datum:new Date().toISOString(),data});
}
function rozbal(text){
 const over=ok=>{if(!ok)throw Error('Neplatná záloha');};
 const objekt=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const cislo=x=>Number.isSafeInteger(x)&&x>=0;
 const mapa=(x,test)=>objekt(x)&&Object.entries(x).every(([k,v])=>k.length<=160&&!(k in Object.prototype)&&test(v));
 over(typeof text==='string'&&text.length<=1048576);
 const soubor=JSON.parse(text);
 over(soubor?.aplikace==='Tiskánek'&&soubor.verze===1);
 const s=soubor.data;
 over(objekt(s)&&Array.isArray(s.deti)&&s.deti.length>=1&&s.deti.length<=6);
 over(cislo(s.akt)&&s.akt<s.deti.length&&mapa(s.nast,v=>typeof v==='boolean'));
 const pole=['pis','lek','cte','mat','slo','slabChyby'],stat=['porozumeni','slabStat','hryStat'];
 for(const d of s.deti){
  over(objekt(d)&&typeof d.j==='string'&&d.j.length<=40&&[...ZVIRATA,...nalepky,...pokladZvirata].includes(d.z));
  over(cislo(d.hv)&&objekt(d.lek)&&objekt(d.pis));
  for(const [k,v] of Object.entries(d)){
   if(pole.includes(k))over(mapa(v,cislo));
   else if(stat.includes(k))over(mapa(v,x=>mapa(x,cislo)));
   else if(['dekor','pex','poklady'].includes(k))over(cislo(v));
   else if(k==='vyzva')over(objekt(v)&&typeof v.den==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.den)&&cislo(v.start)&&typeof v.hotovo==='boolean');
   else over(['j','z','hv'].includes(k));
  }
 }
 return {deti:s.deti,akt:s.akt,nast:s.nast};
}
const predObnovou='tiskanek-pred-obnovou';
let kandidat=null;
function panelZalohy(){
 let lzeVratit=false;
 try{lzeVratit=!!localStorage.getItem(predObnovou);}catch(e){}
 return `<section id="zalohy"><h2>Záloha pokroku</h2>
 <p>Soubor obsahuje jména, výsledky všech dětí a nastavení. Uložte ho na soukromé místo.</p>
 <button class="tl m" data-a="exportuj">Uložit zálohu</button>
 <button class="tl" data-a="importuj">Načíst ze souboru</button>
 ${lzeVratit?'<button class="tl" data-a="vratit">Vrátit stav před obnovou</button>':''}
 <div role="status" id="zpravaZalohy"></div></section>`;
}
function zpravaZalohy(html){
 const el=$('#zpravaZalohy');
 if(el){el.innerHTML=html;el.scrollIntoView({block:'nearest'});}
}
akce.exportuj=()=>{
 kandidat=null;
 try{
  const json=zabal(S);
  rozbal(json);
  window.Android.ulozitZalohu(json);
 }catch(e){zpravaZalohy('Zálohu se nepodařilo připravit. Zkontrolujte verzi aplikace.');}
};
akce.importuj=()=>{
 kandidat=null;
 try{window.Android.nacistZalohu();}catch(e){zpravaZalohy('Načtení vyžaduje novou verzi APK.');}
};
akce.vratit=()=>{
 try{window.vysledekZalohy('loaded',localStorage.getItem(predObnovou));}
 catch(e){zpravaZalohy('Předchozí stav není dostupný.');}
};
window.vysledekZalohy=(stav,text)=>{
 kandidat=null;
 if(!$('#zalohy'))return;
 if(stav!=='loaded')return zpravaZalohy(stav==='saved'?'Záloha je uložená.':stav==='cancel'?'Akce zrušena.':'Soubor nelze zpracovat. Limit je 1 MB.');
 try{
  kandidat=rozbal(text);
  zpravaZalohy(`<h3>Nahradit všechny profily i nastavení?</h3>
  <ul>${kandidat.deti.map((d,i)=>`<li>${esc(d.j)||'Dítě '+(i+1)} · ${d.hv} ★</li>`).join('')}</ul>
  <p>Dosavadní stav půjde vrátit do příští obnovy.</p>
  <button class="tl c" data-a="obnovit">Nahradit postup</button>
  <button class="tl" data-a="odmitnout">Zrušit</button>`);
 }catch(e){zpravaZalohy('Soubor není platná záloha Tiskánka. Postup zůstal beze změny.');}
};
akce.odmitnout=()=>{kandidat=null;zpravaZalohy('Postup zůstal beze změny.');};
akce.obnovit=()=>{
 if(!kandidat||!$('#zalohy'))return;
 try{
  localStorage.setItem(predObnovou,zabal(S));
  localStorage.setItem('tiskanek',JSON.stringify(kandidat));
 }catch(e){return zpravaZalohy('Nedostatek místa. Současný postup zůstal zachovaný.');}
 S=kandidat;kandidat=null;maz=-1;rodice();zpravaZalohy('Obnova byla dokončena.');
};

function rodice(){kandidat=null;const d=D(),n=S.nast,z=k=>SAD[k].filter(g=>(d.pis[g]||0)>2).length;
 const ch=(k,t)=>`<label><span>${t}</span><input type="checkbox" data-n="${k}" ${n[k]?'checked':''}></label>`;
 obr(lista('Pro rodiče','',false)+`<div class="obsah"><div class="rod">
<section><h2>Děti</h2><div class="deti">${S.deti.map((x,i)=>`<button class="${i===S.akt?'on':''}" data-a="dite|${i}">${img(x.z)}${esc(x.j)||'Dítě '+(i+1)}</button>`).join('')}</div>
<p><input type="text" id="jm" maxlength="14" placeholder="Jméno" value="${esc(d.j)}" aria-label="Jméno dítěte"></p><button class="tl m" data-a="zvire">Změnit zvířátko</button>${S.deti.length<6?'<button class="tl" data-a="pridej">Přidat dítě</button>':''}<button class="tl c" data-a="maz|${S.akt}">${maz===S.akt?'Opravdu smazat postup?':'Smazat postup'}</button></section>
<section><h2>Postup${d.j?' – '+esc(d.j):''}</h2><p>Velká písmena zvládnutá samostatně: <b>${z('V')} z ${ABC.length}</b></p><p>Malá písmena: <b>${z('m')} z ${ABC.length}</b>, číslice: <b>${z('c')} z 10</b></p><p>Přečtené příběhy a pohádky: <b>${[...KRATKE,...PRIBEHY].filter(p=>(d.cte||{})[p.n]).length} z ${KRATKE.length+PRIBEHY.length}</b></p>${prehledCteni(d)}<p>Slova napsaná samostatně: <b>${Object.values(d.slo||{}).filter(x=>x>2).length} z ${KRATKA.length}</b></p><p>Počítání: <b>${Object.values(d.mat||{}).filter(x=>x>1).length} z ${POCTY.length-1}</b> her zvládnuto do desíti</p><p>Lekce slabikáře: <b>${Object.keys(d.lek).length} z ${LEKCE.length}</b></p></section>
<section><h2>Procvičování slabik</h2><p>Dokončené sady: <b>${Object.values(d.slabStat||{}).reduce((a,x)=>a+(x.pokusy||1),0)}</b></p><p>Správně vyřešené úkoly: <b>${Object.values(d.slabStat||{}).reduce((a,x)=>a+(x.celkem||x.spravne||0),0)}</b></p><p>Slabiky a slova k opakování: <b>${Object.entries(d.slabChyby||{}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>esc(x[0].slice(2))).join(', ')||'Zatím žádné'}</b></p></section>${panelZalohy()}${tiskMenu()}<section><h2>Nastavení</h2>${ch('hudba','Přehrávat hudbu v hlavní nabídce')}${ch('verz','Číst jen VELKÝMI písmeny')}${ch('slab','Barevně odlišit slabiky ve slovech')}${ch('volno','Tolerantnější obtahování (pro menší děti)')}${ch('obtizne','Delší procvičování slabik')}${ch('bezEfektu','Vypnout zvukové efekty')}${ch('bezAnimaci','Omezit animace')}</section>
${window.Android?'<section><h2>Zamknout na aplikaci</h2><p>Dítě pak neodejde jinam. Odemknete podržením tlačítek Zpět a Přehled, u ovládání gesty potažením zdola nahoru a podržením.</p><button class="tl m" data-a="pripni">Připnout obrazovku</button></section>':''}
<section><h2>Tiskánek 4.0</h2><p>Bez reklam, bez plateb a bez internetu. Postup je uložený jen v tomto zařízení.</p><p>Písmo Andika (SIL OFL), obrázky Noto Emoji (Apache 2.0), český hlas Vlasta.</p></section></div></div>`,()=>{maz=-1;domu();});
 $('#jm').addEventListener('input',e=>{D().j=e.target.value.trim();uloz();});
 A.querySelectorAll('[data-n]').forEach(x=>x.addEventListener('change',()=>{S.nast[x.dataset.n]=x.checked;uloz();}));}
akce.rodice=rodice;akce.dite=i=>{S.akt=+i;maz=-1;uloz();rodice();};akce.zvire=()=>{const d=D();d.z=ZVIRATA[(ZVIRATA.indexOf(d.z)+1)%ZVIRATA.length];uloz();rodice();};
akce.pridej=()=>{S.deti.push({j:'',z:ZVIRATA[S.deti.length%ZVIRATA.length],pis:{},lek:{},hv:0});S.akt=S.deti.length-1;uloz();rodice();};
akce.maz=i=>{i=+i;if(maz!==i){maz=i;return rodice();}if(S.deti.length>1){S.deti.splice(i,1);S.akt=0;}else S.deti[0]={...PRAZDNE().deti[0],j:D().j};maz=-1;uloz();rodice();};
akce.pripni=()=>window.Android.pripni();
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden)ticho();});
domu();
