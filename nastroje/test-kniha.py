"""Ověřit skutečnou čtečku v Chromium včetně souborů z APK."""
from playwright.sync_api import sync_playwright
import json
from predcitani import ASSETS,sentences,OUT,ROOT

timings=json.loads((ASSETS/'js/casovani.js').read_text().split('=',1)[1].strip().rstrip(';'))
for s in sentences():
    file, starts=timings[s]
    audio=OUT/(file+'.mp3')
    assert len(starts)==len(s.split()) and audio.stat().st_size>0
    assert starts==sorted(set(starts))
    assert json.loads((OUT/(file+'.json')).read_text())==starts

with sync_playwright() as pw:
    chrome=pw.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required'])
    page=chrome.new_page(viewport={'width':360,'height':740})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto((ASSETS/'index.html').as_uri())
    page.set_default_timeout(12000)
    page.evaluate("document.fonts.ready.then(() => true)")
    def tap(key):
        page.locator(f'[data-a="{key}"]').first.click()
    shot=ROOT/'nahledy'
    shot.mkdir(exist_ok=True)
    for w,h in [(360,740),(740,360),(1024,768)]:
        page.set_viewport_size({'width':w,'height':h})
        assert page.locator('.profil').bounding_box()['height']<=75
        assert page.locator('.obory .karta').count()==6
        page.screenshot(path=shot/f'domu-{w}.png')
        for action in ['pismena','slabikar','slova','ctu','hry','pocty','vyzva','odmeny','mazlicek','mapa']:
            tap(action)
            assert page.evaluate('document.querySelector("#app").scrollWidth<=innerWidth+2'),action
            if action=='pocty':
                assert page.evaluate("Array.from(document.querySelectorAll('.pocM .raz')).every(e=>e.scrollWidth<=e.parentElement.clientWidth+2)")
            if w==360:
                page.screenshot(path=shot/f'{action}.png')
            tap('zpet')
    page.set_viewport_size({'width':360,'height':740})
    tap('ctu')
    page.wait_for_function('Math.abs(au.playbackRate-1.05)<0.001')
    tap('pohadky')
    page.evaluate("Promise.all(Array.from(document.querySelectorAll('.obal')).slice(0,12).map(img=>img.decode())).then(()=>true)")
    page.screenshot(path=shot/"police.png")
    assert page.locator('.obal').count()==50
    tap('kniha|0')
    page.wait_for_selector('.prave')
    page.screenshot(path=shot/'kniha.png')
    assert page.evaluate('Math.abs(ctenar.audio.playbackRate-1.05)<0.001 && ctenar.audio.preservesPitch')
    tap('pauza')
    assert page.locator('#pauza').inner_text()=='▶ Číst'
    position=page.evaluate('ctenar.audio.currentTime')
    tap('tempoKnihy')
    assert page.evaluate('Math.abs(ctenar.audio.playbackRate-0.84)<0.001')
    assert abs(page.evaluate('ctenar.audio.currentTime')-position)<0.01
    tap('odSlova|1')
    page.wait_for_selector('[data-a="odSlova|1"].prave')
    page.wait_for_function('ctenar.j===1')
    tap('posunVetu|-1')
    tap('zvetsit')
    page.wait_for_selector('.kniha.cela')
    tap('zvetsit')
    page.wait_for_function('ctenar.konec',timeout=65000)
    tap('kvizKnihy|0')
    page.wait_for_selector('#otaz .volby button')
    tap('zpet')
    for w,h in [(360,740),(740,360),(1024,768)]:
        page.set_viewport_size({'width':w,'height':h})
        page.evaluate("""async () => {
          for(let i=0;i<50;i++){
            akce.kniha(i);
            const el=document.querySelector('.malba img');
            await el.decode();
            if(el.naturalWidth<300)throw Error('Malý obrázek '+i);
            if(!ctenar.casy)throw Error('Chybí čas '+i);
            const b=document.querySelector('#pauza').getBoundingClientRect();
            if(b.bottom>innerHeight+1||b.right>innerWidth)throw Error('Ovládání mimo obraz '+i);
            pozastavKnihu();
          }
        }""")
    tap('poh|49')
    assert page.evaluate('ctenar===null')
    assert page.locator('[data-a="precteno|49|0"]').count()==1
    assert not errors,errors[:5]
    print('50 knih, 3 rozměry, přehrávání, pauza, tempo, skok na slovo, konec i kvíz prošly.')
    chrome.close()
