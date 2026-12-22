// Vektorové ilustrace pro WebView, bez síťových zdrojů.
var Krajina=(function(){
  var icons={
    book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    trophy:'M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17',
    home:'M2 11L12 3L22 11M5 9V21H10V15H14V21H19V9',
    family:'M9 6A3 3 0 1 1 3 6A3 3 0 1 1 9 6M2 20V16Q2 11 7 11Q10 11 11 14M20 10A2.8 2.8 0 1 1 14.4 10A2.8 2.8 0 1 1 20 10M13 21V19Q13 15 17 15Q22 15 22 19V21',
    aim:'M20 11A8.5 8.5 0 1 1 13 4M15 13A4 4 0 1 1 11 9M11 13L20 4M17 7V3L20 1V4H23L21 7Z',
    lock:'M6 10H18Q20 10 20 12V19Q20 21 18 21H6Q4 21 4 19V12Q4 10 6 10M7 10V7A5 5 0 0 1 17 7V10M12 15V17',
    down:'M6 9L12 15L18 9', play:'M7 4L20 12L7 20Z',
    voice:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
    star:'M12 2L15.3 8L22 9L17 14L18.3 21L12 18L5.7 21L7 14L2 9L8.7 8Z',
    gift:'M4 12V21H20V12M2 7H22V12H2ZM12 7V21M12 7Q5 7 6 3Q9 0 12 7Q15 0 18 3Q19 7 12 7',
    back:'M20 12H4M11 5L4 12L11 19'
  };
  function icon(id){
    return '<svg class="symbol" aria-hidden="true" viewBox="0 0 24 24" fill="'+
      (id==='star'||id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[id]+'"/></svg>';
  }
  function sky(n){
    var night=n>=5,trees='',flowers='',stars='';
    for(var i=0;i<36;i++){
      var x=i*59%803,y=85+i*73%270;
      stars+=`<circle cx="${x}" cy="${y}" r="${i%3+1}" fill="white" opacity=".8"/>`;
      if(x>265&&x<535)continue;
      var h=420+i*97%156;
      trees+=`<g transform="translate(${x} ${h}) scale(${(i%4+3)*.17})"><rect x="-5" y="-25" width="10" height="29" rx="4" fill="#79502d"/><path d="M0 -120L-26 -68H-18L-35 -39H-25L-41 -14Q0 -5 41 -14L25 -39H35L18 -68H26Z" fill="${i%2?'#217f70':'#39996e'}"/><path d="M0 -120L-26 -68H-18L-35 -39H-25L-41 -14L0 -10" fill="#84c969" opacity=".55"/></g>`;
    }
    for(var k=0;k<64;k++){
      var fx=k*137%800,fy=568+k*43%148;
      flowers+=`<g transform="translate(${fx} ${fy}) scale(${.55+k%3*.35})"><path d="M0 0L-10 -9L-3 -7L0 -18L3 -6L11 -11L6 -1" fill="#398362" opacity=".55"/>${k%3?'':'<path d="M0 -12C-20 -9 -12 -26 -4 -21C-8 -35 10 -32 5 -21C18 -25 16 -9 3 -12Z" fill="'+(k%2?'#ff957a':'#fffdf1')+'"/><circle cy="-18" r="4" fill="#ffc632"/>'}</g>`;
    }
    return `<svg class="panorama" viewBox="0 0 800 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="540" cy="125" r="64" fill="#ffedac" opacity=".28"/><circle cx="540" cy="125" r="48" fill="${night?'#f8eaca':'#ffce55'}"/>
      ${night?stars+`<ellipse cx="540" cy="125" rx="83" ry="14" transform="rotate(-24 540 125)" fill="none" stroke="#f8a7ae" stroke-width="7"/>`:
      `<g class="clouds" fill="#fff" opacity=".85"><path d="M177 162Q184 133 212 138C212 91 286 89 286 140Q321 131 324 162Z"/><path d="M463 174Q464 147 493 152C500 107 558 132 555 151Q601 141 605 174Z"/></g><path d="M278 81q8 -3 13 6q4 -10 14 -9M306 60q6 -1 9 5q4 -8 12 -6" fill="none" stroke="#317782" stroke-width="3" stroke-linecap="round"/>`}
      <path d="M0 535L234 267L353 410L519 248L800 488V720H0" fill="var(--ridge)"/>
      ${n===3?'<path d="M180 329L234 267L296 342L250 323L226 344L216 316ZM449 316L519 248L606 322L543 303L517 328L502 296Z" fill="white"/>':''}
      ${n===4?'<path d="M477 309V198H499V222H539V172H562V309Z" fill="#fff0bd"/><path d="M470 202L488 166L507 202ZM532 174L550 134L569 174Z" fill="#de507a"/>':''}
      <path d="M0 370Q230 310 482 470Q657 307 800 324V720H0" fill="var(--hill)"/>
      ${night?'':trees}
      <path d="M0 498Q260 413 482 563Q665 448 800 479V720H0" fill="var(--field)"/>
      <path d="M0 585Q166 677 510 550Q691 491 800 588V720H0" fill="var(--grass)"/>
      ${night?'':flowers}</svg>`;
  }
  return {sky:sky,icon:icon};
})();

