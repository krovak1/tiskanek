#!/usr/bin/env bash
# Spolecne funkce pro nahraj-na-github.sh a sestav-lokalne.sh (nespousti se samostatne).
VENV=$HOME/mm-venv
GH_REPO=krovak1/tiskanek

dnf_kdyz_chybi() { # dnf_kdyz_chybi PRIKAZ BALICEK
  command -v "$1" >/dev/null 2>&1 || sudo dnf install -y "$2"
}

zkontroluj_slozku() {
  if [ "$ROOT" = "$HOME" ] || [ ! -f "$ROOT/app/assets/js/data.js" ]; then
    echo "Spust skript primo ze slozky tiskanek (musi v ni byt app/assets/js/data.js):"
    echo "  cd ~/cesta/k/tiskanek && bash $(basename "$0")"
    exit 1
  fi
}

dabing() {
  echo "== Dabing (prirozeny hlas, hotove zvuky se preskakuji)"
  dnf_kdyz_chybi curl curl
  command -v node >/dev/null 2>&1 || sudo dnf install -y nodejs
  if ! ffmpeg -hide_banner -encoders 2>/dev/null | grep -q libmp3lame; then
    echo "Potrebuji plny ffmpeg s MP3 (RPM Fusion)."
    sudo dnf install -y https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm
    sudo dnf install -y ffmpeg --allowerasing
  fi
  local PY=""
  for p in python3.13 python3.12 python3.11; do
    command -v $p >/dev/null 2>&1 || sudo dnf install -y $p || true
    if command -v $p >/dev/null 2>&1; then PY=$p; break; fi
  done
  [ -n "$PY" ] || PY=python3
  [ -d $VENV ] || $PY -m venv $VENV
  source $VENV/bin/activate
  python -c "import edge_tts, numpy" 2>/dev/null || pip install edge-tts numpy
  mkdir -p "$ROOT/app/assets/zvuk"
  python "$ROOT/nastroje/namluv_cloud.py" || echo "Nektere zvuky se nenamluvily - aplikace je pak cte hlasem systemu. Spust skript znovu pro doplneni."
}

najdi_klic() { # klic z projektu (klic/) nebo z ~/tiskanek-klic
  for d in "$ROOT/klic" "$HOME/tiskanek-klic"; do
    if [ -f "$d/tiskanek.jks" ] && [ -f "$d/heslo.txt" ]; then KLIC_DIR=$d; return 0; fi
  done
  KLIC_DIR=$HOME/tiskanek-klic; return 1
}
klic() {
  echo "== Podpisovy klic aplikace"
  dnf_kdyz_chybi keytool java-latest-openjdk-headless
  if najdi_klic; then echo "Pouziji klic z $KLIC_DIR"; return 0; fi
  echo "Zadny klic nenalezen (klic/tiskanek.jks ani ~/tiskanek-klic). Mas-li ho ze stareho zipu Tiskanka, zkopiruj slozku klic/ do projektu a spust skript znovu."
  echo "Jinak se vytvori NOVY klic - aplikaci pak nepujde nainstalovat pres uz nainstalovanou starsi verzi (nejdriv ji odinstaluj)."
  read -r -p "Vytvorit novy klic? [a/N] " ODP
  case "$ODP" in a|A|ano) ;; *) exit 1;; esac
  mkdir -p $KLIC_DIR
  while true; do
    read -r -s -p "Vymysli heslo ke klici (min. 6 znaku, zapamatuj si ho): " HESLO; echo
    [ ${#HESLO} -ge 6 ] && break
    echo "Moc kratke."
  done
  keytool -genkeypair -keystore $KLIC_DIR/tiskanek.jks -alias tk -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Tiskanek" -storepass "$HESLO" -keypass "$HESLO"
  printf %s "$HESLO" > $KLIC_DIR/heslo.txt; chmod 600 $KLIC_DIR/heslo.txt
  echo "Klic je v $KLIC_DIR - ZALOHUJ SI HO."
}
