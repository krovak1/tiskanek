#!/usr/bin/env bash
# Jen namluvi dabing Tiskanka (zdarma, hlas Vlasta). Pouziti ve slozce tiskanek:  bash dabing.sh
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd)
source "$ROOT/nastroje/spolecne.sh"
zkontroluj_slozku
dabing
echo "Hotovo. Dal: bash sestav-lokalne.sh  (APK u tebe)  nebo  bash nahraj-na-github.sh  (GitHub)."
