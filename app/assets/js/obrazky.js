// Vektorové předlohy pro černobílý tisk. Plátno 600 × 400.
function dalsiOmalovanky(){
 const c=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
 const e=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
 const r=(x,y,w,h,k=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}"/>`;
 const p=d=>`<path d="${d}"/>`, linka=d=>`<path fill="none" d="${d}"/>`;
 const par=s=>s+'<g transform="translate(600 0) scale(-1 1)">'+s+'</g>';
 const rada=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const kruh=(n,x,y,s)=>rada(n,i=>`<g transform="rotate(${i*360/n} ${x} ${y})">${s}</g>`);
 const oci=par(c(251,187,13)+c(254,190,5)), usmev=linka('M270 220Q300 256 330 220');
 const nos=p('M280 218Q300 205 320 218L300 238Z')+linka('M300 238Q280 269 260 245M300 238Q320 269 340 245');
 const kolo=x=>c(x,300,48)+c(x,300,23);
 const krajina=linka('M20 350Q150 323 300 346T580 344')+c(510,65,41);
 const vlny=rada(2,i=>linka('M20 '+(323+i*40)+'q35 24 70 0t70 0t70 0t70 0t70 0t70 0t70 0t70 0'));
 const okenka=rada(4,i=>r(119+95*i,113,77,82));
 const kvet=(x,y)=>kruh(8,x,y,e(x,y-48,20,36))+c(x,y,30);
 const kniry=par(linka('M210 219L78 194M210 235L66 236M210 251L88 278'));
 return [
 ['Kočička',p('M156 167L138 45L241 102Q300 79 359 102L462 45L444 167C555 390 45 390 156 167Z')+par(p('M177 137L169 90L211 116Z'))+oci+nos+kniry],
 ['Medvídek',par(c(188,109,66)+c(188,109,42))+e(300,208,158,142)+oci+e(300,240,74,55)+nos],
 ['Králíček',par(e(241,114,42,99)+e(241,114,23,75))+e(300,240,140,126)+oci+r(281,245,38,38,3)+linka('M300 245V283')+nos+kniry],
 ['Žabka',e(300,223,181,119)+par(c(215,125,75)+c(215,125,42)+c(219,131,19))+linka('M181 230Q300 366 419 230')+par(c(281,218,5)+e(171,209,22,12))],
 ['Liška',p('M161 175L115 41L244 100Q300 83 356 100L485 41L439 175L503 247L300 356L97 247Z')+par(p('M181 144L157 89L218 118Z')+linka('M102 247Q254 194 300 325'))+oci+p('M266 311Q300 290 334 311L300 356Z')],
 ['Sova',par(e(239,342,36,16)+e(163,244,56,95))+p('M155 30L241 82Q300 63 359 82L445 30L431 183Q452 339 300 341Q148 339 169 183Z')+par(c(235,152,64)+c(235,152,33)+c(235,152,14))+p('M274 209L300 254L326 209Z')+rada(3,i=>linka('M'+(223+51*i)+' 271q25 40 51 0'))],
 ['Motýl',par(p('M290 179C70 -102 12 193 174 207C32 280 187 449 290 241Z')+e(172,135,49,39)+c(198,281,34)+linka('M300 135Q292 47 240 45')+c(240,45,11))+e(300,233,27,118)+c(300,141,42)+par(c(286,134,5))+linka('M284 151Q300 168 316 151')],
 ['Včelka',par(e(226,119,74,89))+p('M142 191L54 229L144 252Z')+e(293,225,171,105)+linka('M198 138Q153 224 198 311M259 122Q211 225 259 328M321 123Q271 225 321 329')+c(424,202,99)+c(455,181,17)+linka('M431 237Q462 259 494 220M428 103Q427 64 401 48')+c(401,48,12)],
 ['Rybička',p('M374 201Q463 115 552 85Q502 200 552 315Q463 285 374 201Z')+p('M175 122Q312 4 384 117L323 169Z')+e(245,207,189,111)+linka('M194 100Q253 203 194 314')+c(138,181,25)+c(133,181,10)+linka('M62 237Q112 260 128 232')+p('M248 201Q363 120 344 247Z')+c(59,88,23)+c(116,40,13)],
 ['Želvička',par(e(183,300,48,36))+e(463,226,95,64)+c(495,207,10)+linka('M490 252Q524 262 547 238')+p('M55 278Q73 52 235 62Q389 66 418 278Z')+r(50,263,383,32)+p('M179 143L276 143L318 201L277 263H183L139 201Z')+linka('M179 143L147 88M276 143L311 83M139 201L79 180M318 201L393 180')],
 ['Šnek',linka('M419 140L381 56M460 132L497 49')+c(381,56,17)+c(497,49,17)+p('M54 317L334 251L387 147C425 61 571 137 499 218L484 288Q487 373 54 317Z')+c(464,164,9)+linka('M459 204Q475 226 502 208')+c(238,188,135)+linka('M238 323C80 280 118 68 257 83C397 112 349 291 227 260C116 226 215 107 264 166Q288 218 231 204')],
 ['Beruška',par(linka('M185 176L122 146L87 163M175 224H78M181 269L125 296L93 289M287 76L242 29')+c(242,29,10))+c(300,114,79)+par(c(273,91,15))+e(300,242,137,138)+linka('M300 104V380')+par(c(239,174,23)+c(210,247,24)+c(247,307,23))],
 ['Plachetnice',c(485,76,45)+p('M81 252H519L464 320H145ZM289 30V231H106ZM313 81L482 231H313ZM313 30V69L399 47Z')+rada(5,i=>c(180+60*i,284,14))+vlny],
 ['Autíčko',krajina+p('M56 272V223Q61 194 131 186L201 99Q231 73 370 95L457 185Q545 184 545 254V294H56Z')+p('M174 185L225 116H275V185ZM305 116H356L421 185H305Z')+c(504,230,18)+kolo(165)+kolo(433)],
 ['Autobus',krajina+r(64,85,463,209,32)+okenka+linka('M64 228H527M64 246H527')+kolo(152)+kolo(434)],
 ['Parní mašinka',krajina+r(87,145,307,141)+r(335,69,150,221)+r(312,51,196,32)+r(367,103,87,91)+r(118,81,48,64)+r(102,66,79,25)+r(67,262,456,31)+c(161,23,14)+e(229,40,37,22)+kolo(156)+kolo(267)+kolo(413)],
 ['Horkovzdušný balón',p('M247 265C-35 -65 635 -65 353 265Z')+par(linka('M268 265C140 27 285 20 300 18M254 265L270 302'))+linka('M300 18V265')+r(236,256,128,24)+r(253,301,94,72)+linka('M255 327H345M255 348H345M286 301V373M314 301V373')],
 ['Maják',c(471,99,57)+p('M60 320Q298 243 540 320Z')+p('M206 292L247 113H353L394 292Z')+r(216,104,168,22)+r(248,52,104,52)+p('M215 52L300 12L385 52Z')+r(279,243,42,45)+linka('M235 163L363 146M223 215L373 193M248 65L52 37M248 95L33 154')+vlny],
 ['Hrad',krajina+r(146,157,308,178,0)+par(r(89,114,110,221,0)+p('M65 114L144 25L223 114Z')+r(128,162,32,55)+linka('M89 249H199M142 249V281M89 281H199'))+p('M247 335V254A53 53 0 0 1 353 254V335Z')+linka('M300 201V335M300 157V38')+p('M300 38H394L356 65L394 92H300Z')],
 ['Slunečnice',krajina+r(288,173,24,176)+par(p('M292 304Q180 329 126 222Q242 209 292 304Z')+linka('M292 304L162 241'))+kruh(12,300,138,e(300,65,22,55))+c(300,138,63)+kruh(8,300,138,c(300,100,10))+c(300,138,16)],
 ['Tulipány',krajina+rada(3,i=>`<g transform="translate(${135+165*i} ${i===1?0:38}) scale(.9)">`+p('M0 335Q-80 290 -74 213Q-14 239 0 335Q80 290 74 213Q14 239 0 335Z')+linka('M0 335V181')+p('M-71 46L-31 94L0 34L31 94L71 46Q96 191 0 191Q-96 191 -71 46Z')+'</g>')],
 ['Muchomůrka',krajina+p('M209 337Q250 250 251 154H349Q350 246 391 337Q300 370 209 337Z')+p('M84 190Q300 -131 516 190Q300 250 84 190Z')+c(290,96,34)+c(182,155,25)+c(397,142,29)+c(301,179,16)+kvet(104,296)],
 ['Jablíčko',p('M300 116L284 29L310 22L319 119Z')+p('M311 87Q349 1 465 39Q415 121 311 87Z')+p('M300 117C62 3 114 413 300 344C486 413 538 3 300 117Z')+linka('M183 184Q196 129 244 142M311 87L433 50')],
 ['Dort',r(97,183,406,151,24)+e(300,179,203,44)+rada(3,i=>r(183+99*i,80,34,98,1)+p('M'+(200+99*i)+' 76q-37 -10 0 -59q37 49 0 59Z'))+linka('M97 249Q148 314 199 249T301 249T403 249T503 249')+e(300,343,248,20)],
 ['Zmrzlina',p('M179 165H421L300 385Z')+linka('M213 228L328 331M247 197L355 280M388 226L273 332M354 196L244 281')+c(232,164,71)+c(368,164,71)+c(300,95,72)+r(173,209,254,26)],
 ['Sněhulák',linka('M181 228L75 148M419 228L525 148M106 171L112 125M491 175L485 131')+e(300,277,125,102)+c(300,143,87)+r(204,199,192,33)+r(241,19,118,55)+r(190,71,220,23)+par(c(271,132,9))+p('M293 145L382 159L293 165Z')+linka('M270 177Q300 205 330 177')+rada(3,i=>c(300,257+40*i,12))],
 ['Robot',par(r(106,202,61,109)+c(136,314,26)+r(203,301,62,69))+r(163,180,274,137)+r(143,66,314,130,30)+par(c(230,124,27)+c(230,124,10))+r(265,153,70,19)+linka('M300 66V40')+c(300,26,17)+r(194,220,121,63)+c(380,251,26)],
 ['Duha',rada(7,i=>p('M'+(51+i*27)+' 285A'+(249-i*27)+' '+(249-i*27)+' 0 0 1 '+(549-i*27)+' 285Z'))+par(p('M51 347C-5 347 13 256 71 277C73 180 201 180 201 277C285 253 285 347 224 347Z'))]
 ];
}

// Prostředí a vedlejší motiv v pořadí pohádek. Postavičky jsou lokální SVG.
const kulisy=[
 'pokoj yarn','louka house','snih snowman','pokoj rose','louka mountain',
 'louka chicken','noc crescent-moon','pokoj bed','louka fire','les evergreen-tree',
 'voda frog','pokoj window','les droplet','nebe fairy','louka deciduous-tree',
 'pokoj mouse','snih ice','noc star','les girl','louka droplet',
 'vesmir cat','voda baby-chick','louka dragon-face','pokoj window','pokoj sun',
 'voda books','pokoj musical-notes','louka ram','voda duck','louka mouse',
 'pokoj cloud','snih droplet','noc house','louka rabbit','voda sailboat',
 'les wood','noc bed','snih bowl-with-spoon','voda musical-notes','louka water-wave',
 'nebe scarf','pokoj mouse','louka books','les leafy-green','voda pencil',
 'nebe dragon-face','noc bread','les musical-notes','snih sun','louka deciduous-tree'
];
function scenaKnihy(p,index){
 const [svet,druhy]=(kulisy[index]||'louka sun').split(' ');
 const tma=svet==='noc'||svet==='vesmir';
 const [nebe,zem,bliz]=({
  snih:['#b8dcff','#e1efff','#fff'],voda:['#b7eeff','#60c8e8','#309dc7'],
  pokoj:['#ffe6c3','#f1be87','#e9a978'],les:['#caf1d6','#78bb76','#569759'],
  vesmir:['#242155','#464579','#69649e'],noc:['#323467','#4c5391','#324875'],
  nebe:['#9bdcff','#d8f6ff','#fff'],louka:['#aee6fc','#afe08c','#78c573']
 })[svet];
 const domaci=svet==='pokoj';
 const strom=x=>`<g transform="translate(${x} 12)"><path d="M0 125v-53" stroke="#a56544" stroke-width="8"/><path fill="#317451" d="M-32 99L0 21L32 99Z"/><path fill="#52a070" d="M-25 74L0 12L25 74Z"/></g>`;
 const mrak='<path fill="white" opacity=".8" d="M34 46a13 13 0 0 1 11-22a23 23 0 0 1 43-1a13 13 0 0 1 10 23Z"/>';
 const hvezdy=Array.from({length:16},(_,i)=>`<circle fill="white" cx="${12+(i*79)%413}" cy="${10+(i*37)%85}" r="${i%3+1}"/>`).join('');
 return `<div class="knizni-scena ${svet}" aria-hidden="true">
 <svg viewBox="0 0 440 165" preserveAspectRatio="none">
 <rect width="440" height="165" fill="${nebe}"/>
 ${domaci?'<rect x="36" y="13" width="82" height="75" rx="8" fill="#abe0ff" stroke="white" stroke-width="7"/><path d="M77 13v75M36 50h82" stroke="white" stroke-width="5"/>':tma?hvezdy:mrak+'<circle cx="370" cy="33" r="22" fill="#ffda60"/>'}
 <path fill="${zem}" d="${domaci?'M0 106H440V165H0Z':'M0 102Q85 56 226 108T440 83V165H0Z'}"/>
 ${['les','louka','snih','noc'].includes(svet)?strom(38)+strom(399):''}
 <path fill="${bliz}" d="M0 129Q124 160 243 122T440 131V165H0Z"/>
 ${svet==='voda'?'<path fill="none" stroke="#dcf8ff" stroke-width="4" d="M20 140q15 14 30 0t30 0t30 0M290 145q15 14 30 0t30 0t30 0"/>':''}
 </svg>${img(p.i)}${img(druhy)}</div>`;
}
