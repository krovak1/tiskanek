"""Převezme ověřené nahrávky Vlasty bez nového volání služby Edge."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
assets = root / 'app/assets'
apk = Path(sys.argv[1])
digest = '0273d029bd541863abc8499553551ae599e78c83b0071972c49ff4af9bf164b8'
if hashlib.sha256(apk.read_bytes()).hexdigest() != digest:
    raise ValueError('Nesouhlasí kontrolní součet zdrojové APK')

def data(script):
    return json.loads(subprocess.check_output(['node','-e',
        "const d=require('./app/assets/js/data.js');console.log(JSON.stringify("+script+"))"],cwd=root))

with zipfile.ZipFile(apk) as archive:
    def table(key):
        raw = archive.read('assets/js/'+key+'.js').decode()
        return json.loads(raw.split('=',1)[1].strip().rstrip(';'))

    sounds, times = table('zvuky'), table('casovani')
    if set(sounds) != set(data('Object.keys(d.vsechnyZvuky())')):
        raise ValueError('Změnil se seznam slov, připravte nový dabing')
    if set(times) != set(data('d.PRIBEHY.flatMap(p=>p.v)')):
        raise ValueError('Změnily se pohádky, připravte nové časování')
    files = {'zvuk/'+name+'.mp3' for name in sounds.values()}
    for sentence,(name,starts) in times.items():
        if len(starts)!=len(sentence.split()) or starts!=sorted(set(starts)) or starts[0]<40:
            raise ValueError(sentence)
        files.update(['predcitani/'+name+'.mp3','predcitani/'+name+'.json'])
    for rel in sorted(files)+['js/zvuky.js','js/casovani.js']:
        target = assets / rel
        target.parent.mkdir(exist_ok=True)
        content = archive.read('assets/'+rel)
        if not content:
            raise ValueError(rel)
        target.write_bytes(content)
    print(len(sounds),'zvuků,',len(times),'vět,',sum(len(t) for _,t in times.values()),'časových značek')
