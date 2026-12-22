#!/usr/bin/env bash
# SESTAVI APK LOKALNE na tomto pocitaci (Fedora), bez GitHubu. Vysledek: vystup/Tiskanek-<verze>.apk
# Pouziti:  bash sestav-lokalne.sh               (namluvi chybejici zvuky, sestavi)
#           bash sestav-lokalne.sh bez-dabingu    (sestavi bez namluvani)
#           bash sestav-lokalne.sh instaluj       (po sestaveni nainstaluje do telefonu pres USB, pokud je pripojen)
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd)
source "$ROOT/nastroje/spolecne.sh"
zkontroluj_slozku
cd "$ROOT"
SDK=$HOME/android-sdk
BTV=34.0.0; PLV=android-34

echo "== Nastroje"
dnf_kdyz_chybi javac java-latest-openjdk-devel
dnf_kdyz_chybi unzip unzip
dnf_kdyz_chybi curl curl

echo "== Android SDK (jen poprve, asi 1 GB)"
SM=$SDK/cmdline-tools/latest/bin/sdkmanager
if [ ! -x $SM ]; then
  mkdir -p $SDK/cmdline-tools; T=$(mktemp -d)
  for B in 11076708 17093898 15859902; do
    curl -fL -o $T/ct.zip https://dl.google.com/android/repository/commandlinetools-linux-${B}_latest.zip && break || true
  done
  [ -s $T/ct.zip ] || { echo "Nepodarilo se stahnout Android command-line tools."; exit 1; }
  unzip -q $T/ct.zip -d $T
  rm -rf $SDK/cmdline-tools/latest; mv $T/cmdline-tools $SDK/cmdline-tools/latest; rm -rf $T
fi
if [ ! -d $SDK/build-tools/$BTV ] || [ ! -f $SDK/platforms/$PLV/android.jar ]; then
  yes | $SM --sdk_root=$SDK --licenses >/dev/null || true
  $SM --sdk_root=$SDK "platforms;$PLV" "build-tools;$BTV"
fi
BT=$SDK/build-tools/$BTV; JAR=$SDK/platforms/$PLV/android.jar

[ "${1:-}" = "bez-dabingu" ] || dabing
klic

echo "== Sestavuji APK"
V=$(tr -d '[:space:]' < VERSION); IFS=. read -r a b c <<< $V; KOD=$((a*10000+b*100+c))
mkdir -p vystup
prelozit() { # prelozit CESTA_K_JDK - javac + d8 s danym JDK
  local JH=$1; rm -rf tmp; mkdir -p tmp/tridy
  "$JH/bin/javac" -g:none -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath $JAR -d tmp/tridy $(find app/java -name '*.java') 2>&1 | grep -v -E 'warning|Picked up|JAVA_TOOL|^Note:' || true
  test -f tmp/tridy/cz/krovak/tiskanek/MainActivity.class || return 1
  JAVA_HOME=$JH PATH=$JH/bin:$PATH $BT/d8 --release --min-api 24 --lib $JAR --output tmp $(find tmp/tridy -name '*.class') || return 1
  test -f tmp/classes.dex
}
jdk_cesta() { # jdk_cesta VERZE -> vypise cestu k JDK nebo nic
  local java
  for java in /usr/lib/jvm/java-"$1"-openjdk*/bin/javac; do
    if [[ -x "$java" ]]; then printf '%s\n' "${java%/bin/javac}"; break; fi
  done
  return 0
}
HOTOVO_DEX=0
for V_JDK in 17 21; do
  JH=$(jdk_cesta $V_JDK)
  if [ -z "$JH" ]; then sudo dnf install -y java-$V_JDK-openjdk-devel || true; JH=$(jdk_cesta $V_JDK); fi
  [ -n "$JH" ] || continue
  echo "Prekladam s JDK $V_JDK"
  if prelozit "$JH"; then HOTOVO_DEX=1; break; fi
done
if [ $HOTOVO_DEX = 0 ]; then
  JH=$(dirname $(dirname $(readlink -f $(command -v javac)))); echo "Zkousim systemove JDK"
  prelozit "$JH" || { echo "Preklad Javy selhal."; exit 1; }
fi
$BT/aapt package -f -M app/AndroidManifest.xml -S app/res -A app/assets -I $JAR --min-sdk-version 24 --target-sdk-version 34 --version-code $KOD --version-name $V -0 mp3 -0 woff2 -F tmp/a.apk
(cd tmp && $BT/aapt add a.apk classes.dex >/dev/null)
$BT/zipalign -f 4 tmp/a.apk tmp/b.apk
$BT/apksigner sign --ks $KLIC_DIR/tiskanek.jks --ks-pass file:$KLIC_DIR/heslo.txt --out vystup/Tiskanek-$V.apk tmp/b.apk
rm -rf tmp vystup/*.idsig
echo
echo "HOTOVO: $ROOT/vystup/Tiskanek-$V.apk"

if [ "${1:-}" = "instaluj" ]; then
  dnf_kdyz_chybi adb android-tools
  adb install -r vystup/Tiskanek-$V.apk
else
  echo "Do telefonu: prekopiruj soubor (USB, Bluetooth, Quick Share) a otevri ho, nebo spust: bash sestav-lokalne.sh instaluj"
fi
