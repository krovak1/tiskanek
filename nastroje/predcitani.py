"""Ke každé větě uloží zvuk a jeho přesné značky ze stejného streamu Vlasty."""
import asyncio
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'app/assets'
OUT = ASSETS / 'predcitani'
VOICE = 'cs-CZ-VlastaNeural'
RATE = '-15%'


def words(text):
    return re.findall(r'[^\W\d_]+', text.lower(), re.UNICODE)


def offsets(sentence, events):
    # Interpunkce nemá vlastní zvýraznění. Značky ukládáme v milisekundách.
    wanted = words(sentence)
    got, starts = [], []
    for event in events:
        parts = words(event['text'])
        if not parts:
            continue
        # Vlasta někdy spojí krátkou předložku či spojku s dalším slovem.
        # Zachovej přesný začátek a délku skupiny, rozpočítej jen vnitřní hranice.
        got.extend(parts)
        weights = [max(1,len(part)) for part in parts]
        total = sum(weights)
        elapsed = 0
        for weight in weights:
            starts.append(round((event['offset'] + event.get('duration',0)*elapsed/total)/10000))
            elapsed += weight
    if wanted != got or not starts or starts[0] < 0 or any(a >= b for a,b in zip(starts, starts[1:])):
        raise ValueError(f'Časování nesouhlasí {sentence!r} {got!r}')
    return starts


def sentences():
    script = "console.log(JSON.stringify(require('./app/assets/js/data.js').PRIBEHY.flatMap(p=>p.v)))"
    return list(dict.fromkeys(json.loads(subprocess.check_output(['node','-e',script],cwd=ROOT))))


def valid(audio, times, sentence):
    if not audio.is_file() or not times.is_file():
        return False
    try:
        starts = json.loads(times.read_text())
        duration = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration',
            '-of','default=nw=1:nk=1',str(audio)],text=True))
        return (len(starts)==len(words(sentence)) and all(type(t) is int for t in starts)
                and starts==sorted(set(starts)) and starts[0]>=0 and starts[-1]<duration*1000)
    except (ValueError,TypeError,IndexError,subprocess.CalledProcessError):
        return False


async def generate(sentence, sem):
    import edge_tts
    name = hashlib.sha256((VOICE+RATE+sentence).encode()).hexdigest()[:20]
    audio, times = OUT/(name+'.mp3'), OUT/(name+'.json')
    async with sem:
        if not valid(audio,times,sentence):
            for attempt in range(5):
                try:
                    with tempfile.TemporaryDirectory(dir=OUT) as folder:
                        mp3, meta = Path(folder)/audio.name, Path(folder)/times.name
                        stream = edge_tts.Communicate(sentence,VOICE,rate=RATE,boundary='WordBoundary')
                        events = []
                        with mp3.open('wb') as f:
                            async for event in stream.stream():
                                if event['type']=='audio':
                                    f.write(event['data'])
                                elif event['type']=='WordBoundary':
                                    events.append(event)
                        meta.write_text(json.dumps(offsets(sentence,events)))
                        if not valid(mp3,meta,sentence):
                            raise ValueError('Chybná délka zvuku nebo chybějící slovo')
                        times.unlink(missing_ok=True)
                        mp3.replace(audio)
                        meta.replace(times)
                    break
                except Exception:
                    if attempt==4:
                        raise
                    await asyncio.sleep(2**attempt)
        return sentence, [name,json.loads(times.read_text())]


async def main():
    OUT.mkdir(exist_ok=True)
    sem = asyncio.Semaphore(3)
    data = dict(await asyncio.gather(*(generate(s,sem) for s in sentences())))
    target = ASSETS/'js/casovani.js'
    tmp = target.with_suffix('.tmp')
    tmp.write_text('window.CASOVANI='+json.dumps(data,ensure_ascii=False)+';\n',encoding='utf-8')
    tmp.replace(target)
    print(len(data),'vět,',sum(len(t) for _,t in data.values()),'časových značek')


if __name__=='__main__':
    asyncio.run(main())
