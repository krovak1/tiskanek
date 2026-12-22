// Jediný přehrávač knihy. Zvuk i časy značek jsou uloženy lokálně.
let ctenar=null;
function konecCteni(){
 if(!ctenar)return;
 const r=ctenar;ctenar=null;
 cancelAnimationFrame(r.raf);
 r.audio.onended=r.audio.onerror=r.audio.onloadedmetadata=null;
 r.audio.pause();
}
function indexSlova(starty,ms){
 let i=-1;
 while(i+1<starty.length&&starty[i+1]<=ms)i++;
 return i;
}
function vyznac(r,i){
 if(r.slovo===i)return;
 r.spany[r.slovo]?.classList.remove('prave');
 r.slovo=i;
 const span=r.spany[i];
 if(!span)return;
 span.classList.add('prave');
 const box=span.getBoundingClientRect(),area=r.radek.getBoundingClientRect();
 if(box.top<area.top||box.bottom>area.bottom)span.scrollIntoView({block:'nearest'});
}
function sledujHlas(r){
 cancelAnimationFrame(r.raf);
 if(ctenar!==r||r.pauza||r.konec)return;
 if(r.casy)vyznac(r,indexSlova(r.casy,Math.round(r.audio.currentTime*1000)));
 r.raf=requestAnimationFrame(()=>sledujHlas(r));
}
function stavKnihy(r){
 $('#pauza').textContent=r.konec?'↻ Znovu':r.pauza?'▶ Číst':'Ⅱ Pauza';
 $('#cisloVety').textContent=(r.j+1)+' / '+r.p.v.length;
 $('#zpetVeta').disabled=r.j===0;
 $('#dalVeta').disabled=r.j===r.p.v.length-1;
 $('#otazkyKnihy').hidden=!r.konec;
}
function pozastavKnihu(){
 const r=ctenar;
 if(!r||r.konec)return;
 r.pauza=true;r.audio.pause();cancelAnimationFrame(r.raf);stavKnihy(r);
}
function prehratHlas(r){
 const a=r.audio;
 r.pauza=false;
 nastavTempo(a,r.rychlost);
 stavKnihy(r);
 const promise=a.play();
 if(promise)promise.catch(()=>{if(ctenar===r&&r.audio===a&&!r.pauza)pozastavKnihu();});
 sledujHlas(r);
}
function prectiRadek(r,j,k=0){
 if(r!==ctenar||j<0||j>=r.p.v.length)return;
 cancelAnimationFrame(r.raf);
 r.audio.pause();
 const a=r.audio=new Audio();
 const veta=r.p.v[j],slova=veta.split(/\s+/),polozka=window.CASOVANI?.[veta];
 r.j=j;r.konec=false;r.pauza=false;r.slovo=-1;
 r.radek.innerHTML=slova.map((s,i)=>`<button class="txt" data-a="odSlova|${i}">${esc(s)}</button>`).join(' ');
 r.radek.scrollTop=0;
 r.spany=r.radek.querySelectorAll('button');
 r.casy=polozka?.[1]?.length===slova.length?polozka[1]:null;
 const platne=()=>ctenar===r&&r.audio===a;
 const dalsi=()=>{
  if(!platne())return;
  if(j+1<r.p.v.length)return prectiRadek(r,j+1);
  cancelAnimationFrame(r.raf);
  vyznac(r,-1);r.konec=true;A.querySelector('.kniha').classList.remove('cela');const malba=A.querySelector('.malba');malba.setAttribute('aria-pressed','false');malba.setAttribute('aria-label','Zvětšit ilustraci');stavKnihy(r);
 };
 // Starší nebo neúplná sada může přehrát jednotlivé slovní nahrávky.
 function poSlovech(){
  if(!platne())return;
  if(k>=slova.length)return dalsi();
  const id=ZVUKY[slova[k].replace(/[,.!?]+$/,'').toLowerCase()];
  if(!id){pozastavKnihu();$('#cisloVety').textContent='Chybí zvuk';return;}
  vyznac(r,k++);nactiHlas(a,'zvuk',id,r.rychlost);a.onended=poSlovech;
  a.onerror=()=>{if(platne())pozastavKnihu();};
  prehratHlas(r);
 }
 if(!r.casy)return poSlovech();
 a.onended=dalsi;
 a.onerror=()=>{if(platne()){r.casy=null;poSlovech();}};
 nactiHlas(a,'predcitani',polozka[0],r.rychlost,k>0?r.casy[k]/1000:null);
 prehratHlas(r);
}
akce.kniha=i=>{
 ticho();vyb='P';
 const p=PRIBEHY[+i];
 obr(`<article class="kniha" style="--obrazek:url(kniha/${i}.webp)">
 <button class="malba" data-a="zvetsit" aria-label="Zvětšit ilustraci" aria-pressed="false"><img src="kniha/${i}.webp" alt="${esc(p.n)}"></button>
 <header><button data-a="zpet" aria-label="Zpět do knihovny">‹</button><h1>${esc(p.n)}</h1><button data-a="poh|${i}">Čtu sám</button></header>
 <section class="listKnihy">
 <div class="radekKnihy" id="radekKnihy"></div>
 <div class="ovladac"><button id="zpetVeta" data-a="posunVetu|-1" aria-label="Předchozí věta">‹</button>
 <button id="pauza" data-a="pauza"></button>
 <button id="dalVeta" data-a="posunVetu|1" aria-label="Další věta">›</button>
 <button id="tempoKnihy" data-a="tempoKnihy" aria-label="Rychlost čtení">1×</button>
 <span id="cisloVety"></span></div>
 <button id="otazkyKnihy" hidden data-a="kvizKnihy|${i}">Zkusit otázky →</button></section></article>`,seznam);
 ctenar={p,j:0,rychlost:1,audio:new Audio(),radek:$('#radekKnihy')};
 prectiRadek(ctenar,0);
};
akce.zvetsit=b=>{
 const velka=b.closest('.kniha').classList.toggle('cela');
 b.setAttribute('aria-pressed',String(velka));
 b.setAttribute('aria-label',velka?'Zobrazit text':'Zvětšit ilustraci');
};
akce.pauza=()=>{
 const r=ctenar;
 if(r.konec)return prectiRadek(r,0);
 if(r.pauza)return prehratHlas(r);
 pozastavKnihu();
};
akce.odSlova=i=>prectiRadek(ctenar,ctenar.j,+i);
akce.posunVetu=n=>prectiRadek(ctenar,ctenar.j+(+n));
akce.tempoKnihy=b=>{
 const r=ctenar;
 r.rychlost=r.rychlost===1?.8:r.rychlost===.8?1.15:1;
 nastavTempo(r.audio,r.rychlost);b.textContent=String(r.rychlost).replace('.',',')+'×';
};
akce.kvizKnihy=i=>{
 const p=PRIBEHY[+i];
 obr(lista(p.n)+'<div class="obsah"><div class="stred" id="otaz"></div></div>',seznam);
 otazkaPohadky(p,i);rekni('V:'+p.q);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pozastavKnihu();});
