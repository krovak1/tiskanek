"""python -m pip install edge-tts; python nastroje/namluv_edge.py
Requires Node.js and internet only during generation. Review syllable pronunciation before release.
"""
import asyncio, hashlib, json, pathlib, subprocess, sys
import edge_tts
ROOT = pathlib.Path(__file__).resolve().parents[1]
ASSETS = ROOT / "app/assets"
OUT = ASSETS / "zvuk"
VOICE = "cs-CZ-VlastaNeural"

async def main():
    sounds = json.loads(subprocess.check_output(["node", "-e",
        "console.log(JSON.stringify(require('./app/assets/js/data.js').vsechnyZvuky()))"], cwd=ROOT))
    OUT.mkdir(parents=True, exist_ok=True)
    mapping = {}
    force = '--force' in sys.argv
    print(f'Vlasta: {len(sounds)} zvuku, force={force}', flush=True)
    for i, (key, value) in enumerate(sounds.items(), 1):
        rate = "-25%" if key.startswith("S:") else "-15%"
        name = "vl" + hashlib.sha256((VOICE + rate + key + value).encode()).hexdigest()[:20]
        mapping[key] = name
        target = OUT / (name + ".mp3")
        if not force and target.exists() and target.stat().st_size > 0:
            continue
        temp = target.with_suffix(".tmp")
        for attempt in range(4):
            try:
                await edge_tts.Communicate(value, VOICE, rate=rate).save(str(temp))
                if not temp.stat().st_size:
                    raise RuntimeError("Empty audio")
                temp.replace(target)
                break
            except Exception:
                temp.unlink(missing_ok=True)
                if attempt == 3:
                    raise
                await asyncio.sleep(2 ** attempt)
        print(f'{i}/{len(sounds)} {key}', flush=True)
    manifest = ASSETS / "js/zvuky.js"
    temp = manifest.with_suffix(".tmp")
    temp.write_text("const ZVUKY=" + json.dumps(mapping, ensure_ascii=False) + ";\n", encoding="utf-8")
    temp.replace(manifest)

if __name__ == "__main__":
    asyncio.run(main())
