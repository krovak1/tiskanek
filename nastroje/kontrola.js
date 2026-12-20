// Hlídá, že ve slovech a větách lekce jsou jen probraná písmena a že existují obrázky.
const D=require('../app/assets/js/data.js'),fs=require('fs');let chyb=0;
const roz=t=>(t.toLowerCase().match(/ch|\p{L}/gu)||[]);
D.LEKCE.forEach((l,i)=>{const z=new Set(l.znam.map(x=>x.toLowerCase()));
 const t=(w,k)=>{const b=roz(w).filter(x=>!z.has(x));if(b.length){chyb++;console.log(`L${i+1} ${l.p} ${k} "${w}" neprobráno: ${b}`);}};
 l.slova.forEach(w=>t(w.t,'slovo'));l.slab.forEach(s=>t(s,'slabika'));l.vety.forEach(v=>D.casti(v).forEach(c=>c.i||t(c.t,'věta')));});
const od=D.KRATKE.map(p=>D.odPribehu(p));console.log('krátké příběhy od lekce',od.map(x=>x+1).join(' '),'| věty od lekce',D.VETY.map(v=>D.odKdy(v.t)+1).join(' '));
if(od.filter(x=>x<=8).length<3||D.VETY.filter(v=>D.odKdy(v.t)<=8).length<6){chyb++;console.log('málo čtení pro začátečníky');}
const N=process.argv[2]&&new Set(fs.readFileSync(process.argv[2],'utf8').split('\n'));
D.vsechnyObrazky().forEach(x=>{if(N?!N.has(x):!fs.existsSync(__dirname+'/../app/assets/img/'+x+'.svg')){chyb++;console.log('chybí obrázek',x);}});
console.log('slov',D.LEKCE.reduce((a,l)=>a+l.slova.length,0),'zvuků',Object.keys(D.vsechnyZvuky()).length,'obrázků',D.vsechnyObrazky().length,'chyb',chyb);process.exit(chyb?1:0);
