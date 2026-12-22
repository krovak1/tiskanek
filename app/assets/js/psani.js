// Plátno na obtahování. rezim 1 = se šipkami, 2 = jen světlý tvar, 3 = volně na linky.
const svgP=document.createElementNS('http://www.w3.org/2000/svg','path');
const _cache={};
function body(d){ // cesta -> body po ~1,5 jednotky
 if(_cache[d])return _cache[d];
 if(d[0]==='.'){const[x,y]=d.slice(1).split(' ').map(Number);const r=[[x,y]];r.tecka=true;return _cache[d]=r;}
 svgP.setAttribute('d',d);const L=svgP.getTotalLength(),n=Math.max(4,Math.round(L/1.5)),r=[];
 for(let i=0;i<=n;i++){const p=svgP.getPointAtLength(L*i/n);r.push([p.x,p.y]);}
 r.L=L;return _cache[d]=r;}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);

const PODOBNA=['bdpqaog','EF','coe','38B','nhurmp','OQ','CG','PRB','vuy','69','ij','TI','VU','S52Z'].map(x=>x.split(''));
class Psani{
 constructor(el,tahy,rezim,o){ // o: {hotovo(hvezdy), tah(), volne, linky, tolerance}
  this.el=el;this.o=o;this.rezim=rezim;this.T=tahy.map(body);this.c=document.createElement('canvas');el.innerHTML='';el.appendChild(this.c);
  this.x=this.c.getContext('2d');this.pera=0;
  const X=this.T.flat().map(p=>p[0]);this.mx=Math.min(...X);this.Mx=Math.max(...X);
  this.ro=()=>this.velikost();window.addEventListener('resize',this.ro);
  this.c.addEventListener('pointerdown',e=>this.dolu(e));this.c.addEventListener('pointermove',e=>this.pohyb(e));
  ['pointerup','pointercancel'].forEach(n=>this.c.addEventListener(n,e=>this.nahoru(e)));
  this.znovu();this.velikost();if(rezim===1)this.ukaz();}
 konec(){window.removeEventListener('resize',this.ro);cancelAnimationFrame(this.raf);this.mrtvy=true;}
 znovu(){cancelAnimationFrame(this.raf);this.demo=null;this.k=0;this.i=0;this.ink=[];this.akt=null;this.ven=0;this.done=false;this.kresli();}
 velikost(){const r=this.el.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2.5);this.w=r.width;this.h=r.height;if(!r.width)return;
  this.c.width=r.width*d;this.c.height=r.height*d;this.dpr=d;
  const gw=this.Mx-this.mx;this.s=Math.min(this.h/190,this.w/(gw+50));
  this.ox=(this.w-gw*this.s)/2-this.mx*this.s;this.oy=(this.h-190*this.s)/2+38*this.s;this.kresli();}
 bod(e){const r=this.c.getBoundingClientRect();return[(e.clientX-r.left-this.ox)/this.s,(e.clientY-r.top-this.oy)/this.s];}
 get tol(){ // aspoň šířka prstu i na malém mobilu
  return Math.max([0,15,13,14][this.rezim]*(this.o.tolerance||1),17/this.s);}
 cil(){const t=this.T[this.k];return t&&t[Math.min(this.i,t.length-1)];}
 dolu(e){e.preventDefault();if(this.done)return;
  if(e.pointerType==='pen')this.pero=Date.now();else if(e.pointerType==='touch'&&this.pero&&Date.now()-this.pero<4000)return; // dlaň při psaní perem
  const p=this.bod(e);
  if(this.akt!=null){ // položená dlaň nesmí blokovat prst, který míří na začátek tahu
   if(this.rezim===3||dist(p,this.cil())>this.tol*1.3)return;if(this.postup)return;this.ink.pop();}
  if(this.demo){cancelAnimationFrame(this.raf);this.demo=null;}
  this.akt=e.pointerId;this.postup=false;try{this.c.setPointerCapture(e.pointerId);}catch(_){}
  this.ink.push([p]);this.posl=p;this.krok(p);this.kresli();}
 pohyb(e){if(e.pointerId!==this.akt||this.done)return;e.preventDefault();
  if(e.pointerType==='pen')this.pero=Date.now();
  const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];
  (ev.length?ev:[e]).forEach(q=>{const p=this.bod(q),n=Math.max(1,Math.ceil(dist(p,this.posl)/4)),a=this.posl;
   for(let i=1;i<=n&&this.akt!=null;i++)this.krok([a[0]+(p[0]-a[0])*i/n,a[1]+(p[1]-a[1])*i/n]);
   if(this.akt!=null)this.ink[this.ink.length-1].push(p);this.posl=p;});
  this.kresli();}
 krok(p){if(this.rezim===3)return;const t=this.T[this.k];if(!t)return;
  if(t.tecka){if(dist(p,t[0])<this.tol*1.4){this.postup=true;this.tahHotov();}return;}
  // postup jen dopředu a po malých kouscích, aby nešlo tah zkrátit
  let nej=-1,nd=this.tol;const okno=Math.min(t.length-1,this.i+(this.i===0?6:13));
  for(let j=this.i;j<=okno;j++){const d=dist(p,t[j]);if(d<nd||(d<this.tol*.6)){nd=Math.min(nd,d);nej=j;}}
  if(nej>=0){if(nej>this.i||this.i===0){this.i=Math.max(this.i,nej);this.postup=true;}}
  else if(this.postup&&dist(p,t[this.i])>this.tol*1.6)this.ven++;
  if(this.i>=t.length-3)this.tahHotov();}
 tahHotov(){this.akt=null;this.k++;this.i=0;this.ink=[];
  if(this.k>=this.T.length){this.done=true;this.kresli();const L=this.T.reduce((a,t)=>a+(t.L||5),0);this.o.hotovo(this.ven>L*.12?2:3);}else this.o.tah&&this.o.tah();}
 nahoru(e){if(e.pointerId!==this.akt)return;this.akt=null;if(this.rezim!==3)this.ink=[];else if(this.o.zmena)this.o.zmena(this.ink.length);this.kresli();}
 shoda(T,volne){ // volné psaní: po srovnání polohy a velikosti musí sedět místo i směr čar
  const hust=P=>{const r=[P[0]];let z=0;for(let i=1;i<P.length;i++){let a=P[i-1],d=dist(a,P[i]);while(z+d>=2.5){const u=(2.5-z)/d;a=[a[0]+(P[i][0]-a[0])*u,a[1]+(P[i][1]-a[1])*u];r.push(a);d=dist(a,P[i]);z=0;}z+=d;}return r;};
  const smer=X=>X.map(t=>t.map((p,i)=>{const a=t[Math.max(0,i-3)],b=t[Math.min(t.length-1,i+3)];return dist(a,b)<3?[p[0],p[1],null]:[p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0])];})).flat();
  const I=this.ink.filter(t=>t.length).map(hust),V=T.map(hust);if(!I.length)return null;
  const bb=P=>{const x=P.flat().map(p=>p[0]),y=P.flat().map(p=>p[1]);const a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);return{x:(a+b)/2,y:(c+d)/2,w:b-a,h:d-c};};
  const a=bb(I),b=bb(V),vel=Math.max(b.w,b.h),m=vel/Math.max(a.w,a.h,1);if(volne?m>7||m<.25:m>3||m<.4)return null;
  const J=smer(I.map(t=>t.map(p=>[(p[0]-a.x)*m+b.x,(p[1]-a.y)*m+b.y]))),W=smer(V),q=(this.o.tolerance||1)*(volne?1.22:1),tol=vel*.12*q;
  const uhel=(u,v)=>{if(u===null||v===null)return 0;// Rozdíl 180° je opačný tah, nikoli shodná čára.
   const d=Math.abs(u-v);return Math.min(d,2*Math.PI-d);};
  const podil=(P,Q)=>P.filter(p=>Q.some(r=>dist(p,r)<tol&&uhel(p[2],r[2])<.62*q)).length/P.length;
  // každý tah předlohy musí mít svou čáru (jinak by prošlo E jako F nebo A bez příčky)
  let o=0;const tahy=V.map(t=>{const n=W.slice(o,o+=t.length);return podil(n,J);});
  const A=podil(W,J),B=podil(J,W);return{z:Math.min(A,B),prum:(A+B)/2+Math.min(...tahy)*.3,min:Math.min(...tahy)};}
 // rozdělí tahy zleva doprava na písmena tak, aby dohromady co nejlíp seděla, a každé ohodnotí zvlášť
 vyhodnotSlovo(){const P=this.o.pismena,n=P.length,T=P.map(z=>TAHY[z].map(body));if(!this.ink.length)return 0;
  const st=t=>{const x=t.map(p=>p[0]);return(Math.min(...x)+Math.max(...x))/2;},I=this.ink.slice().sort((a,b)=>st(a)-st(b)),k=I.length,puv=this.ink;
  if(k>n*6)return 1;const D=[Array(k+1).fill(null)];D[0][0]={c:0,h:[]};
  for(let i=0;i<n;i++){D.push(Array(k+1).fill(null));for(let a=0;a<k;a++){const z=D[i][a];if(!z)continue;
   for(let b=a+1;b<=Math.min(k,a+6)&&k-b>=n-i-1;b++){this.ink=I.slice(a,b);const v=this.shoda(T[i],true),c=z.c+(v?v.prum:0);if(!D[i+1][b]||D[i+1][b].c<c)D[i+1][b]={c,h:z.h.concat([{v,a,b}])};}}}
  const N=D[n][k];this.ink=puv;if(!N){this.kresli();return 1;}
  // mírně: stačí přibližný tvar; přísně se hlídá jen zrcadlová záměna b/d/p/q; u delších slov smí jedno písmeno ujet
  const stav=N.h.map(({v,a,b},i)=>{if(!v||v.z<.3)return'ne';const zrc='bdpq'.includes(P[i]),sk=zrc?[...'bdpq']:[...new Set(PODOBNA.filter(x=>x.includes(P[i])).flat())];
   this.ink=I.slice(a,b);const jine=sk.some(j=>{if(j===P[i])return false;const w=this.shoda(TAHY[j].map(body),true);return w&&w.prum>v.prum+(zrc?.1:.3);});this.ink=puv;
   return jine?(zrc?'zrcadlo':'ujelo'):v.z<.5||v.min<.2?'ujelo':'ok';});
  const pr=N.h.reduce((s,x)=>s+(x.v?x.v.z:0),0)/n,uj=stav.filter(x=>x==='ujelo').length,ok=!stav.includes('ne')&&!stav.includes('zrcadlo')&&uj<=(n>3?1:0)&&pr>=.72;
  this.done=ok;this.kresli();return!ok?1:!uj&&pr>=.8?3:2;}
 vyhodnot(){if(this.o.pismena)return this.vyhodnotSlovo();if(!this.ink.length)return 0;const v=this.shoda(this.T);let ok=!!v&&v.z>=.7&&v.min>=.45;
  if(ok&&this.o.znak)for(const sk of PODOBNA)if(sk.includes(this.o.znak))for(const j of sk)if(j!==this.o.znak){const w=this.shoda(TAHY[j].map(body));if(w&&w.prum>v.prum+.08)ok=false;}
  this.done=ok;this.kresli();return!ok?1:v.z>=.88?3:2;}
 ukaz(){cancelAnimationFrame(this.raf);this.k=0;this.i=0;this.ink=[];this.akt=null;this.done=false;this.demo={k:0,i:0};let t0=0,ceka=0;
  const f=t=>{if(this.mrtvy||!this.demo)return;const d=t0?Math.min(50,t-t0):0;t0=t;
   if(ceka>0)ceka-=d;else{const T=this.T[this.demo.k];this.demo.i+=d*.055*(this.o.tempo||1);
    if(this.demo.i>=T.length+(T.tecka?10:0)){this.demo.k++;this.demo.i=0;ceka=280;if(this.demo.k>=this.T.length){this.demo=null;this.kresli();return;}}}
   this.kresli();this.raf=requestAnimationFrame(f);};this.raf=requestAnimationFrame(f);}
 cara(P,b,w,n){const x=this.x;if(!P.length||n<=0)return;x.strokeStyle=x.fillStyle=b;x.lineWidth=w;x.lineCap=x.lineJoin='round';n=n==null?P.length:n;
  if(P.length===1||n<2){x.beginPath();x.arc(P[0][0],P[0][1],w*(P.tecka?.62:.5),0,7);x.fill();return;}
  x.beginPath();x.moveTo(P[0][0],P[0][1]);for(let i=1;i<Math.min(n,P.length);i++)x.lineTo(P[i][0],P[i][1]);x.stroke();}
 kresli(){const x=this.x;if(!this.s)return;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,this.c.width,this.c.height);
  const s=this.s*this.dpr;x.setTransform(s,0,0,s,this.ox*this.dpr,this.oy*this.dpr);
  const L=-this.ox/this.s,R=L+this.w/this.s;
  if(this.o.linky!==false)[[0,'#B9D3EA',1.1],[40,'#B9D3EA',1.1,1],[100,'#E4483B',1.5],[140,'#DCE8F2',1]].forEach(([y,b,w,c])=>{x.strokeStyle=b;x.lineWidth=w;x.setLineDash(c?[5,5]:[]);x.beginPath();x.moveTo(L,y);x.lineTo(R,y);x.stroke();});
  x.setLineDash([]);const hot=this.demo?this.demo.k:this.k,W=15;
  if(this.rezim<3||this.done){if(this.rezim<3)this.T.forEach(t=>this.cara(t,this.rezim===1?'#D6DEEA':'#E3E9F1',W));}
  if(this.rezim<3){this.T.forEach((t,i)=>{if(i<hot||this.done)this.cara(t,this.done?'#2FA36B':'#2B62C9',W-2);});
   if(!this.done){const t=this.T[hot],n=this.demo?this.demo.i:this.i;
    if(t){if(n>0)this.cara(t,this.demo?'#8FB0EA':'#2B62C9',W-2,n+1);
     if(!this.demo&&this.rezim===1&&!t.tecka)this.sipky(t,n);
     const q=t[Math.min(Math.floor(n),t.length-1)];
     if(this.demo){x.fillStyle='#FFC73A';x.strokeStyle='#1F2A5A';x.lineWidth=2;x.beginPath();x.arc(q[0],q[1],10,0,7);x.fill();x.stroke();}
     else if(this.rezim===1||n===0){x.fillStyle='#FFC73A';x.strokeStyle='#1F2A5A';x.lineWidth=1.6;x.beginPath();x.arc(q[0],q[1],9,0,7);x.fill();x.stroke();
      if(this.T.length>1&&!this.o.bezCisel){x.fillStyle='#1F2A5A';x.font='700 12px Andika';x.textAlign='center';x.textBaseline='middle';x.fillText(hot+1,q[0],q[1]+.8);}}
    }}
   this.ink.forEach(i=>this.cara(i,'rgba(31,42,90,.28)',5));
  }else this.ink.forEach(i=>this.cara(i,this.done?'#2FA36B':'#1F2A5A',W-4));}
 sipky(t,n){const x=this.x;x.strokeStyle='#1F2A5A';x.lineWidth=1.8;x.lineCap='round';
  for(let i=Math.max(12,Math.ceil((n+10)/15)*15);i<t.length-3;i+=15){const a=t[i-2],b=t[i+1],u=Math.atan2(b[1]-a[1],b[0]-a[0]);x.save();x.translate(b[0],b[1]);x.rotate(u);x.beginPath();x.moveTo(-3.5,-3.5);x.lineTo(0,0);x.lineTo(-3.5,3.5);x.stroke();x.restore();}}
}
