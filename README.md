# Tiskánek 4.0

Android aplikace (mobil i tablet) pro děti: psaní a čtení **tiskacího** písma. Bez reklam, plateb a internetu. Android 7+.

- **Písmena** – velká a malá písmena s háčky a čárkami, číslice, čáry a tvary. Tři stupně: se šipkami → bez šipek → samostatně na linky.
- **Slova** – psaní 129 slov od třípísmenných po sedmipísmenná: po písmenech → celé slovo se vzorem → samo na linky.
- **Slabikář** – 30 lekcí: skládání slabik a čtení slov po slabikách s obloučky.
- **Počítám** – číslice 0–10 (počítání klepáním, psaní), kolik jich je, najdi číslo, kde je víc, co chybí, sčítání, odčítání, tvary. Začíná do 5, po zvládnutí jde do 10.
- **Čtu si** – slova s odkrývacím obrázkem, přes 360 prvních vět podle písmen celé abecedy, věty s výběrem obrázku, 12 krátkých příběhů (jen z probraných písmen), 50 ilustrovaných pohádek a slovníček. V pohádkách Vlasta zvýrazňuje čtené slovo. Tlačítkem Čtu sám přepnete do samostatného čtení.
- **Hraji si** – 15 her včetně pexesa a procvičování slabik.
- **Pro rodiče** (za příkladem) – více dětí, statistiky, zálohy, tisk, nastavení a připnutí obrazovky.

## Instalace

Běžnou verzi můžete aktualizovat přímo. Z oddělené verze RC1 nejprve exportujte zálohu. V aplikaci 4.0 ji načtěte přes Pro rodiče → Záloha pokroku. Obnovení nahradí všechny profily i nastavení.

APK stáhněte z [Releases](https://github.com/krovak1/tiskanek/releases/latest), otevřete a povolte instalaci z neznámého zdroje.

## Úpravy
| Co | Kde |
|---|---|
| lekce, slova, věty, pohádky | `app/assets/js/data.js` |
| tahy písmen | `app/assets/js/tahy.js` |
| vzhled | `app/assets/styl.css` a `app/assets/vyprava.css` |

Pro vydání 4.0 stáhněte [zdrojový dabing v APK RC1](https://github.com/krovak1/tiskanek/releases/download/v4.0-rc1/Tiskanek-4.0-RC1.apk). Spusťte `python3 nastroje/hlas-4.py Tiskanek-4.0-RC1.apk`. Skript ověří kontrolní součet a připraví pouze zvuky, jejich seznam a časování. Hlas hraje o 5 % rychleji a u nahrávek s dostatečným tichem přeskočí prvních 40 ms. Zvýraznění sleduje čas nahrávky.

Po změně textů připravte nový dabing pomocí `nastroje/namluv_cloud.py` a `nastroje/predcitani.py`. Aktualizujte zdroj nahrávek v sestavení a zkontrolujte začátky nových souborů. Testy spustíte přes `node nastroje/kontrola.js`, `node nastroje/test-cteni.js` a `python3 nastroje/test-kniha.py` s Chrome a Playwright.

Podpisový klíč (`klic/`) do repozitáře nepatří a git ho ignoruje. GitHub ho bere ze Secrets `TISKANEK_KLIC` a `TISKANEK_HESLO`; jednorázově je nastaví skript **nastav klic na githubu** (`.sh` / `.bat`). Klíč si zálohujte, bez něj nepůjde nová verze nainstalovat přes starou.

## Licence použitých děl
Písmo Andika – SIL OFL 1.1. Obrázky Noto Emoji – Apache 2.0. Český hlas Vlasta (cs-CZ-VlastaNeural).

