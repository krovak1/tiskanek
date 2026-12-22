"""Namluvi vsechny zvuky prirozenym neuralnim hlasem (misto robotickeho Piper/Supertonic).
  HLAS=edge   (vychozi) - bezplatny hlas Microsoft Edge, cs-CZ-VlastaNeural (zena) nebo cs-CZ-AntoninNeural (muz). Bez klice, jen pri vyrobe zvuku je potreba internet.
  HLAS=elevenlabs - ElevenLabs, hlas Kristyna (ddTFUOkzYhNsqPMyUMfA). Placene (knihovni hlasy pres API vyzaduji platny tarif). Zapnes ho jen vyslovne (HLAS=elevenlabs); klic z ELEVENLABS_API_KEY nebo ze souboru ~/.matematikanek-elevenlabs.
  HLAS=azure  - oficialni Azure Speech (bezplatny limit 500 000 znaku mesicne). Potrebuje AZURE_SPEECH_KEY a AZURE_SPEECH_REGION (napr. westeurope).
Volitelne: HLAS_VOICE (nazev hlasu), HLAS_RYCHLOST (napr. -8%). Hotove zvuky se preskakuji."""
import asyncio,hashlib,json,os,pathlib,subprocess,sys,tempfile,urllib.request
from xml.sax.saxutils import escape
import numpy as np
R=pathlib.Path(__file__).resolve().parent; OUT=R/'../app/assets/zvuk'; OUT.mkdir(parents=True,exist_ok=True)
VERZE='c1'
KLIC_SOUBOR=pathlib.Path.home()/'.matematikanek-elevenlabs'
if 'ELEVENLABS_API_KEY' not in os.environ and KLIC_SOUBOR.exists(): os.environ['ELEVENLABS_API_KEY']=KLIC_SOUBOR.read_text().strip()
ENGINE=os.environ.get('HLAS','edge')  # elevenlabs jen kdyz ho vyslovne zapnes: HLAS=elevenlabs
VOICE=os.environ.get('HLAS_VOICE','ddTFUOkzYhNsqPMyUMfA' if ENGINE=='elevenlabs' else 'cs-CZ-VlastaNeural')  # ElevenLabs: Kristyna
RATE=os.environ.get('HLAS_RYCHLOST','-8%')  # jen edge/azure
PITCH=os.environ.get('HLAS_VYSKA','+0Hz')  # jen edge, napr. +3Hz
JS=f"const D=require('{R}/../app/assets/js/data.js');console.log(JSON.stringify(D.vsechnyZvuky()))"
SR=24000

PISMENO={'A':'Á','E':'É','I':'Í','O':'Ó','U':'Ú','Á':'Dlouhé á','É':'Dlouhé é','Í':'Dlouhé í','Ó':'Dlouhé ó','Ú':'Dlouhé ú','Ů':'Ú s kroužkem','Ý':'Dlouhé ypsilon','Y':'Ypsilon','Ě':'Ije','W':'Dvojité vé'}

def priprav(k,t):
    """Text a tempo podle druhu zvuku (Tiskanek: N:/P: jmena pismen, S: slabiky; Matematikanek: jen T:)."""
    d=k[:2]
    if d in ('N:','P:'):
        p=k[2:]; z=PISMENO.get(p,t.split(',')[0].rstrip('.')); z=z[0].upper()+z[1:]+'.'
        if d=='P:' and ', ' in t: z+=' '+t.split(', ',1)[1][0].upper()+t.split(', ',1)[1][1:]
        return z,'-20%'
    if d=='S:': return t,'-30%'
    return t,None

def dekoduj(f):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',str(f),'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,dtype='<f4').copy()

def uloz(s,dst):
    i=np.flatnonzero(np.abs(s)>0.02*np.abs(s).max())
    s=s[max(0,i[0]-int(.02*SR)):i[-1]+int(.05*SR)]
    s=s*(0.11/np.sqrt(np.mean(s**2))); s=np.tanh(s*1.2)/1.2
    n=min(int(.008*SR),len(s)//4); s[:n]*=np.linspace(0,1,n); s[-n:]*=np.linspace(1,0,n)
    # Do výsledné složky se dostane až dokončená nahrávka.
    with tempfile.TemporaryDirectory(dir=dst.parent) as tmpdir:
        tmp=pathlib.Path(tmpdir)/'zvuk.mp3'
        pcm=(np.clip(s,-1,1)*32000).astype('<i2').tobytes()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),
                        '-ac','1','-i','-','-b:a','64k',str(tmp)],input=pcm,check=True)
        if not tmp.stat().st_size:
            raise RuntimeError('Prázdná nahrávka')
        tmp.replace(dst)

def eleven(t,tmp):
    d=json.dumps({'text':t,'model_id':os.environ.get('HLAS_MODEL','eleven_multilingual_v2'),'language_code':'cs'}).encode()
    rq=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128",data=d,headers={'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    open(tmp,'wb').write(urllib.request.urlopen(rq,timeout=90).read())

def eleven_test():
    import urllib.error
    try: eleven('Test.','/tmp/mm-test.mp3')
    except urllib.error.HTTPError as e:
        sys.exit(f"ElevenLabs odmitl pozadavek ({e.code}): {e.read().decode()[:300]}\n"
                 "401 = spatny klic; 402/403 = je potreba placeny tarif (Starter) pro knihovni hlasy pres API; "
                 "404/voice_not_found = na elevenlabs.io otevri Voices > Explore, najdi Kristyna (ddTFUOkzYhNsqPMyUMfA) a dej Add to my voices.")

def azure(t,tmp,rate=None):
    ssml=f"<speak version='1.0' xml:lang='cs-CZ'><voice name='{VOICE}'><prosody rate='{rate or RATE}'>{escape(t)}</prosody></voice></speak>"
    rq=urllib.request.Request(f"https://{os.environ['AZURE_SPEECH_REGION']}.tts.speech.microsoft.com/cognitiveservices/v1",data=ssml.encode(),headers={'Ocp-Apim-Subscription-Key':os.environ['AZURE_SPEECH_KEY'],'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-96kbitrate-mono-mp3','User-Agent':'matematikanek'})
    open(tmp,'wb').write(urllib.request.urlopen(rq,timeout=60).read())

async def edge(t,tmp,rate=None):
    import edge_tts
    await edge_tts.Communicate(t,VOICE,rate=rate or RATE,pitch=PITCH).save(tmp)

async def jedno(sem,k,t0,f):
    t,rate=priprav(k,t0)
    async with sem:
        for pokus in range(5):
            with tempfile.NamedTemporaryFile(suffix='.mp3',delete=False) as audio:
                tmp=audio.name
            try:
                if ENGINE=='azure': await asyncio.to_thread(azure,t,tmp,rate)
                elif ENGINE=='elevenlabs': await asyncio.to_thread(eleven,t,tmp)
                else: await edge(t,tmp,rate)
                s=await asyncio.to_thread(dekoduj,tmp); await asyncio.to_thread(uloz,s,OUT/f'{f}.mp3'); return True
            except Exception as e:
                chyba=e; await asyncio.sleep(2*(pokus+1))
            finally:
                if os.path.exists(tmp): os.unlink(tmp)
        print('CHYBA:',k,t,chyba,flush=True); return False

async def main():
    zv=json.loads(subprocess.check_output(['node','-e',JS]))
    mapa={k:'z'+hashlib.md5((VERZE+ENGINE+VOICE+k+t).encode()).hexdigest()[:8] for k,t in zv.items()}
    # Původní sada Vlasty vznikla skriptem namluv_edge.py.
    if ENGINE=='edge' and VOICE=='cs-CZ-VlastaNeural':
        import re
        try:
            raw=(R/'../app/assets/js/zvuky.js').read_text(encoding='utf-8')
            previous=json.loads(raw.split('=',1)[1].strip().rstrip(';'))
            if not isinstance(previous,dict): previous={}
        except (OSError,ValueError,IndexError):
            previous={}
        for k,t in zv.items():
            rate='-25%' if k.startswith('S:') else '-15%'
            value=k[2:].lower().strip() if k.startswith('S:') else t
            old='vl'+hashlib.sha256((VOICE+rate+k+value).encode()).hexdigest()[:20]
            for name in (old,previous.get(k,'')):
                if not isinstance(name,str) or not re.fullmatch(r'vl[0-9a-f]{20}',name): continue
                path=OUT/f'{name}.mp3'
                if path.is_file() and path.stat().st_size:
                    mapa[k]=name
                    break
    def ready(name):
        path=OUT/f'{name}.mp3'
        return path.is_file() and path.stat().st_size>0
    prace=[(k,zv[k],f) for k,f in mapa.items() if not ready(f)]
    print(len(mapa),'zvuku, chybi',len(prace),'(hlas',VOICE+')',flush=True)
    if ENGINE=='elevenlabs' and prace:
        await asyncio.to_thread(eleven_test)
        znaku=sum(len(t) for _,t,_ in prace); print('ElevenLabs spotrebuje priblizne',znaku,'kreditu (1 znak = 1 kredit).')
        if sys.stdin.isatty() and input('Pokracovat? [a/N] ').strip().lower() not in ('a','ano','y'): sys.exit(2)
    sem=asyncio.Semaphore(2 if ENGINE=='elevenlabs' else 4); hotovo=0; chyb=0
    for i in range(0,len(prace),40):
        res=await asyncio.gather(*[jedno(sem,k,t,f) for k,t,f in prace[i:i+40]])
        chyb+=res.count(False); hotovo+=len(res); print(hotovo,'/',len(prace),flush=True)
        if chyb>=20 and chyb==hotovo: print('Hlas se nedari ziskat. Zkus HLAS=azure (viz zacatek skriptu).'); break
    ok={k:f for k,f in mapa.items() if ready(f)}
    if len(ok)==len(mapa):
        manifest=R/'../app/assets/js/zvuky.js'
        temp=manifest.with_suffix('.tmp')
        temp.write_text('const ZVUKY='+json.dumps(ok,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
        temp.replace(manifest)
    else:
        print('Původní seznam nahrávek zůstává beze změny. Opakujte dabing.')
    print('hotovo, namluveno',len(ok),'z',len(mapa))
    if len(ok)<len(mapa): sys.exit(1)
asyncio.run(main())
