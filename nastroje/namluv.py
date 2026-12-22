"""Namluví všechny zvuky dívčím hlasem. Použití:
  namluv.py SLOZKA_SUPERTONIC piper_cs_CZ-jirka.onnx
Supertonic 3 (sherpa-onnx-supertonic-3-tts-int8) mluví, Piper slouží jen jako vzor výslovnosti:
z několika pokusů se vybere ten, který vzoru odpovídá nejlíp. Hotové zvuky se přeskakují.
pip install sherpa-onnx piper-tts praat-parselmouth librosa"""
import json,subprocess,sys,pathlib,hashlib,re,os,warnings
warnings.filterwarnings('ignore')
import numpy as np,librosa,parselmouth,sherpa_onnx
from multiprocessing import get_context
from parselmouth.praat import call
R=pathlib.Path(__file__).resolve().parent; OUT=R/'../app/assets/zvuk'
HLAS,VYSKA,FORMANT,VERZE=1,255,1.10,'d2'   # číslo hlasu, výška v Hz, zmenšení hlasového traktu
# výslovnost vzoru tam, kde by Piper četl zkratku nebo římskou číslici
FON={'S:om':'ˈom.','S:o':'ˈo.','S:a':'ˈa.','S:e':'ˈe.','S:vi':'vˈi.','S:vl':'vl̩.','S:ča':'tʃˈa.','S:xi':'ksˈi.','a':'ˈa.','i':'ˈi.','z':'z.','v':'v.'}
# samostatná písmena se čtou dlouze: A = á, B = bé, C = cé …
PISMENO={'A':'Á','E':'É','I':'Í','O':'Ó','U':'Ú','Á':'Dlouhé á','É':'Dlouhé é','Í':'Dlouhé í','Ó':'Dlouhé ó','Ú':'Dlouhé ú','Ů':'Ú s kroužkem','Ý':'Dlouhé ypsilon','Y':'Ypsilon','Ě':'Ije','W':'Dvojité vé'}
PFON={'Á':'aː','É':'eː','Í':'iː','Ó':'oː','Ú':'uː','A':'aː','E':'eː','I':'iː','O':'oː','U':'uː'}
JS=f"const D=require('{R}/../app/assets/js/data.js');console.log(JSON.stringify(D.vsechnyZvuky()))"

def orez(s,sr,p=.03):
    i=np.flatnonzero(np.abs(s)>p*np.abs(s).max());return s[max(0,i[0]-int(.015*sr)):i[-1]+int(.05*sr)]
def uprav(s,sr,vyska=VYSKA,form=FORMANT,delka=1.,dno=90):
    r=call(parselmouth.Sound(s.astype(float),sr),'Change gender',dno,500,form,vyska,1.,float(delka))
    return r.values[0].astype(np.float32),int(r.sampling_frequency)
def rysy(s,sr):
    s=librosa.resample(orez(s,sr),orig_sr=sr,target_sr=16000)
    return librosa.feature.mfcc(y=s/np.abs(s).max(),sr=16000,n_mfcc=16,n_fft=400,hop_length=160,n_mels=40,fmax=7000)[1:]
def rozdil(a,b): D,w=librosa.sequence.dtw(a,b);return D[-1,-1]/len(w)
def slabika_delka(t):
    dl=bool(re.search('[áéíóúůý]|ou|au',t));return (.60 if dl else .37)+.05*max(0,len(re.sub('ch','h',t))-2)

def start(st,pi):
    global T,P,SC
    from piper import PiperVoice,SynthesisConfig as SC
    C=sherpa_onnx.OfflineTtsSupertonicModelConfig(**{k:f'{st}/{v}' for k,v in dict(duration_predictor='duration_predictor.int8.onnx',text_encoder='text_encoder.int8.onnx',vector_estimator='vector_estimator.int8.onnx',vocoder='vocoder.int8.onnx',tts_json='tts.json',unicode_indexer='unicode_indexer.bin',voice_style='voice.bin').items()})
    T=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=C,num_threads=1)));P=PiperVoice.load(pi)
def mluv(t,rych,kroky=8):
    g=sherpa_onnx.GenerationConfig();g.sid=HLAS;g.speed=rych;g.num_steps=kroky;g.extra={'lang':'cs'}
    a=T.generate(t,g);return orez(np.array(a.samples,np.float32),a.sample_rate),a.sample_rate
def vzor(t):
    s=np.concatenate([a.audio_float_array for a in P.synthesize(t,SC(length_scale=1.2,noise_scale=.3,noise_w_scale=.3))]);return rysy(*uprav(s,22050,230,1.15,dno=70))
POSUN=None
def nejlepsi(text,fon,rychlosti):
    global POSUN
    if POSUN is None: # rozdíl barvy obou hlasů
        V=['Máma má mísu.','Kočka honí míč.','Žirafa má dlouhý krk.','Robot hraje na buben.']
        POSUN=np.mean([rysy(*mluv(v,.85)).mean(1)-vzor(v).mean(1) for v in V],0)[:,None]
    v=vzor('[['+fon+']]' if fon else text)+POSUN; c=[mluv(text,r) for r in rychlosti]; d=[rozdil(rysy(*x),v) for x in c]
    i=int(np.argmin(d));return c[i][0],c[i][1],d[i],v.shape[1]/100 # délka vzoru v s
def tempo(s,sr,vz): return np.clip(vz*1.05/(len(s)/sr-.06),1.,1.6) # děti potřebují pomalejší řeč
def uloz(s,sr,f):
    s=orez(s,sr); s=s*(.11/np.sqrt(np.mean(s**2))); s=np.tanh(s*1.1)/1.1
    n=int(.008*sr); s[:n]*=np.linspace(0,1,n); s[-n:]*=np.linspace(1,0,n); s=np.concatenate([np.zeros(n,np.float32),s])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-ar','24000','-b:a','48k',str(OUT/f'{f}.mp3')],input=(np.clip(s,-1,1)*32000).astype('<i2').tobytes(),check=True)
    return s
def jedno(a):
    k,t,f=a; cil=None; druh=k[:2]
    if druh in('N:','P:'):
        p=k[2:]; z=PISMENO.get(p,t.split(',')[0].rstrip('.')); z=z[0].upper()+z[1:]+'.'
        fo=(('dlˈoʊheː ' if z.startswith('Dlouh') else '')+'ˈ'+PFON[p]+'.') if p in PFON else None
        s,sr,d,vz=nejlepsi(z,fo,(.62,.7,.7,.8)); cil=.68 if len(z)<=4 else None
        s,sr=uprav(s,sr,delka=np.clip(cil/(len(s)/sr-.06),.8,2.2) if cil else tempo(s,sr,vz))
        if druh=='P:' and ', ' in t:
            q,_,_,vz=nejlepsi(t.split(', ')[1],None,(.75,.75)); q,_=uprav(q,sr,delka=tempo(q,sr,vz)); s=np.concatenate([s,np.zeros(int(.2*sr),np.float32),q])
    else:
        x=t[0].upper()+t[1:]
        r={'S:':(.65,.72,.8),'V:':(.72,),'F:':(.88,.88),'C:':(.75,.8),'T:':(.8,.8)}.get(druh,(.7,.78))
        s,sr,d,vz=nejlepsi(x,FON.get(k),r); b=tempo(s,sr,vz)
        if druh=='S:': b=np.clip(slabika_delka(k[2:])/(len(s)/sr-.06),.75,2.2)
        s,sr=uprav(s,sr,delka=b)
    s=uloz(s,sr,f)
    return k,float(d),round(len(s)/sr,2)

if __name__=='__main__':
    zv=json.loads(subprocess.check_output(['node','-e',JS])); mapa={k:'z'+hashlib.md5((VERZE+k+t).encode()).hexdigest()[:8] for k,t in zv.items()}
    prace=[(k,zv[k],f) for k,f in mapa.items() if not (OUT/f'{f}.mp3').exists()]; print(len(mapa),'zvuků, chybí',len(prace),flush=True)
    if prace:
        with get_context('spawn').Pool(2,start,sys.argv[1:3]) as p, open('/tmp/namluv.tsv','a') as log:
            for i,(k,d,l) in enumerate(p.imap_unordered(jedno,prace),1):
                log.write(f'{k}\t{d:.2f}\t{l}\n');log.flush()
                if i%50==0: print(i,'/',len(prace),flush=True)
    uz={f'{f}.mp3' for f in mapa.values()}
    for x in OUT.glob('z*.mp3'):
        if x.name not in uz: x.unlink()
    (R/'../app/assets/js/zvuky.js').write_text('const ZVUKY='+json.dumps(mapa,ensure_ascii=False,separators=(',',':'))+';\n'); print('hotovo')
