// Spustit pomocí node nastroje/test-cteni.js. Simulace bez prohlížeče a MP3.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname+'/../app/assets/js/';
const app={addEventListener(){}},quiz={scrollIntoView(){},insertAdjacentHTML(){}};
const context=vm.createContext({
 assert,console,window:{},setTimeout,clearTimeout,clearInterval,
 document:{createElementNS:()=>({}),querySelector:s=>s==='#svet'?null:s==='#otaz'?quiz:app,addEventListener(){}},
 Audio:class{pause(){}}, ZVUKY:{}
});
for(const f of ['krajina','data','tahy','psani','obrazky','app'])
 vm.runInContext(fs.readFileSync(root+f+'.js','utf8'),context,{filename:f});
vm.runInContext(`
 S.nast.bezAnimaci=S.nast.bezEfektu=true;
 assert.equal(PRIBEHY.length,50);
 assert.equal(new Set(PRIBEHY.map(p=>p.n)).size,50);
 assert(new Set(SLOVNIK).size>2000);
 const m=vsechnyZvuky();
 for(const w of SLOVNIK)assert(m[w],w);
 akce.slovnik();
 assert(A.innerHTML.includes('slovnik|0|1'));
 akce.slovnik('7','1');
 akce.pohadky();
 function button(wrong=false){
  return {classList:{add(){}},parentElement:{querySelector:()=>wrong,querySelectorAll:()=>[]}};
 }
 PRIBEHY.forEach((p,i)=>{
  for(const a of [p.a,p.moznosti])assert.equal(new Set(a).size,3);
  for(const t of [...p.v,p.q,p.dotaz,...p.moznosti])assert(m['V:'+t],t);
  akce.poh(i);
  assert(A.innerHTML.includes('precteno|'+i+'|0'));
  if(!i)akce.odp(i,p.a[1],button());
  akce.odp(i,p.a[0],button(!i));
  assert(!D().cte?.[p.n]);
  assert($('#otaz').innerHTML.includes('vyznam|'+i+'|0'));
  if(i===1)akce.vyznam(i,'2',button());
  akce.vyznam(i,'0',button(i===1));
  assert(D().cte[p.n]);
 });
 assert.equal(D().hv,150);
 assert(prehledCteni(D()).includes('98 z 100'));
 const tah=[[0,0],[0,100]], hodnot=(body,vzor)=>Psani.prototype.shoda.call({ink:[body],o:{}},[vzor]).z;
 assert(hodnot(tah,tah)>.95);
 assert(hodnot([...tah].reverse(),tah)<.1);
 assert(hodnot([[100,0],[0,1]],[[100,0],[0,-1]])>.95);
 D().j="<Eva>";
 assert(tiskObsah("diplom",0).includes("&#60;Eva&#62;"));
 LEKCE.forEach((l,i)=>assert(!tiskObsah("list",i).includes("undefined")));
 assert.equal(new Set(omalovanky).size,30);
 omalovanky.forEach((_,i)=>assert(tiskObsah("barvy",i).includes("<svg")));
 assert.equal(kulisy.length,PRIBEHY.length);
 for(const k of kulisy)assert(vsechnyObrazky().includes(k.split(" ")[1]),k);
 assert.equal(new Set(PRIBEHY.map(scenaKnihy)).size,50);
 akce.odmeny();assert(A.innerHTML.includes("Samolepky"));
 console.log(PRIBEHY.length,'pohádek,',SLOVNIK.length,'slovních tvarů,',Object.keys(m).length,'zvuků');
`,context);
const pamet=new Map();
context.localStorage={getItem:k=>pamet.get(k),setItem:(k,v)=>pamet.set(k,v)};
app.scrollIntoView=()=>{};
app.querySelectorAll=()=>[];
vm.runInContext(`
 const puvodni=S;
 const deti=Array.from({length:6},(_,i)=>({...PRAZDNE().deti[0],j:'Dítě '+i,hv:i}));
 const test={deti,akt:4,nast:{hudba:true}};
 const json=zabal(test);
 assert.deepEqual(rozbal(json),test);
 for(const vadny of ['{}','{',zabal({...test,akt:6}),zabal({...test,deti:[]}),
    json.replace('"hv":0','"hv":-1'),json.replace('fox','<img>'),json.replace('"pis":{}','"pis":{"__proto__":8}')]){
   assert.throws(()=>rozbal(vadny));
 }
 window.vysledekZalohy('loaded',json);assert.equal(S,puvodni);
 akce.odmitnout();akce.obnovit();assert.equal(S,puvodni);
 window.vysledekZalohy('loaded',json);
 const zapis=localStorage.setItem;
 localStorage.setItem=()=>{throw Error('Plno')};
 akce.obnovit();assert.equal(S,puvodni);
 localStorage.setItem=zapis;
 akce.obnovit();assert.equal(D().j,'Dítě 4');
 akce.vratit();akce.obnovit();assert.deepEqual(S,puvodni);
 const d=D();assert.equal(d.poklady,1);
 uloz();assert.equal(d.poklady,1);
 d.vyzva.den='2000-01-01';uloz();assert.equal(d.vyzva.start,d.hv);
 d.hv+=5;uloz();assert.equal(d.poklady,2);
 akce.poklad('1');assert.notEqual(d.z,'zebra');
 akce.poklad('0');assert.equal(d.z,'turtle');
 console.log('Zálohy, vrácení obnovy, denní výzvy a odemykání prošly.');
`,context);

vm.runInContext(`
 for(const [dir,id,seek,start] of [
  ['zvuk','vl123',null,.04],['zvuk','z123',null,0],
  ['predcitani','123',null,.04],['predcitani','123',.53,.53]
 ]){
  const audio={currentTime:0};
  nactiHlas(audio,dir,id,1,seek);
  assert.equal(audio.currentTime,start);
  assert.equal(audio.playbackRate,1.05);
  assert.equal(audio.defaultPlaybackRate,1.05);
  assert(audio.preservesPitch);
  audio.currentTime=1.2;
  for(const speed of [.8,1,1.15]){
   nastavTempo(audio,speed);
   assert.equal(audio.playbackRate,1.05*speed);
   assert.equal(audio.currentTime,1.2);
  }
 }
 console.log('Tempo a začátky Vlasty prošly.');
`,context);
