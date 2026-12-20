# Tiskánek

Android aplikace (mobil i tablet) pro děti: psaní a čtení **tiskacího** písma. Bez reklam, plateb a internetu. Android 7+.

- **Písmena** – velká a malá písmena s háčky a čárkami, číslice, čáry a tvary. Tři stupně: se šipkami → bez šipek → samostatně na linky.
- **Slova** – psaní 129 slov od třípísmenných po sedmipísmenná: po písmenech → celé slovo se vzorem → samo na linky.
- **Slabikář** – 30 lekcí: skládání slabik a čtení slov po slabikách s obloučky.
- **Počítám** – číslice 0–10 (počítání klepáním, psaní), kolik jich je, najdi číslo, kde je víc, co chybí, sčítání, odčítání, tvary. Začíná do 5, po zvládnutí jde do 10.
- **Čtu si** – slova s odkrývacím obrázkem, přes 360 prvních vět podle písmen celé abecedy, věty s výběrem obrázku, 12 krátkých příběhů (jen z probraných písmen), 12 pohádek, přečti a najdi. Dítě nejdřív čte samo, hlas se odemkne potom.
- **Hraji si** – najdi písmeno, co začíná na…, slož slovo, pexeso.
- **Pro rodiče** (za příkladem) – více dětí, postup, nastavení, připnutí obrazovky.

## Instalace
APK stáhněte z [Releases](https://github.com/krovak1/tiskanek/releases/latest), otevřete a povolte instalaci z neznámého zdroje.

## Úpravy
| Co | Kde |
|---|---|
| lekce, slova, věty, pohádky | `app/assets/js/data.js` |
| tahy písmen | `app/assets/js/tahy.js` |
| vzhled | `app/assets/styl.css` |

Po změně textů: `node nastroje/kontrola.js` (hlídá probraná písmena a obrázky), `python3 nastroje/namluv.py slozka_supertonic piper.onnx` (namluví jen nové texty; co je potřeba, je nahoře ve skriptu). Nové obrázky: `nastroje/obrazky.py icons.json` z npm balíčku `@iconify-json/noto`.

Nová verze: zvyšte číslo ve `VERSION` a spusťte **nahraj na git** (`.sh` / `.bat`). APK sestaví GitHub a přidá do Releases. Lokálně na Ubuntu: `./sestav-apk.sh`.

Podpisový klíč (`klic/`) do repozitáře nepatří a git ho ignoruje. GitHub ho bere ze Secrets `TISKANEK_KLIC` a `TISKANEK_HESLO`; jednorázově je nastaví skript **nastav klic na githubu** (`.sh` / `.bat`). Klíč si zálohujte, bez něj nepůjde nová verze nainstalovat přes starou.

## Licence použitých děl
Písmo Andika – SIL OFL 1.1. Obrázky Noto Emoji – Apache 2.0. Hlas Supertonic 3 (Supertone Inc., kód MIT, model OpenRAIL-M), posunutý do dívčí polohy.
