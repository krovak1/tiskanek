"""Vytáhne použité obrázky z balíčku @iconify-json/noto. Použití: obrazky.py icons.json"""
import json,subprocess,sys,pathlib
R=pathlib.Path(__file__).parent; out=R/'../app/assets/img'
d=json.load(open(sys.argv[1]))
for n in json.loads(subprocess.check_output(['node','-e',f"console.log(JSON.stringify(require('{R.resolve()}/../app/assets/js/data.js').vsechnyObrazky()))"])):
    i=d['icons'].get(n) or d['icons'][d['aliases'][n]['parent']]
    w,h=i.get('width',d.get('width',128)),i.get('height',d.get('height',128))
    (out/f'{n}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {w} {h}">{i["body"]}</svg>')
