// Spustit pomocí node nastroje/test-cteni.js. Simulace bez prohlížeče a MP3.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname+'/../app/assets/js/';
const app={addEventListener(){}},quiz={scrollIntoView(){},insertAdjacentHTML(){}};
const context=vm.createContext({
 assert,console,window:{},setTimeout,clearTimeout,clearInterval,
 document:{createElementNS:()=>({}),querySelector:s=>s==='#otaz'?quiz:app,addEventListener(){}},
 Audio:class{pause(){}}, ZVUKY:{}
});
for(const f of ['data','tahy','psani','app'])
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
 for(const i of [0,1])assert(tiskObsah("barvy",i).includes("<svg"));
 akce.odmeny();assert(A.innerHTML.includes("Samolepky"));
 console.log(PRIBEHY.length,'pohádek,',SLOVNIK.length,'slovních tvarů,',Object.keys(m).length,'zvuků');
`,context);
