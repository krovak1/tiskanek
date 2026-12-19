#!/usr/bin/env bash
# Sestaví Tiskanek-<verze>.apk do složky vystup/. Funguje na Ubuntu/Debianu (a na GitHubu) bez Android Studia.
# sudo apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk-headless
set -euo pipefail
cd "$(dirname "$0")"
V=$(tr -d '[:space:]' < VERSION); IFS=. read -r a b c <<< "$V"; KOD=$((a*10000+b*100+c))
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
for n in aapt apksigner zipalign dalvik-exchange javac; do command -v $n >/dev/null || { echo "Chybí $n. Na Ubuntu: sudo apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk-headless"; echo "Jinde použijte 'nahraj na git' – APK sestaví GitHub."; exit 1; }; done
[ -f klic/tiskanek.jks ] && [ -f klic/heslo.txt ] || { echo 'Chybí podpisový klíč klic/tiskanek.jks a klic/heslo.txt (není v repozitáři, máte ho v zipu).'; exit 1; }
rm -rf tmp; mkdir -p tmp/tridy vystup
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -d tmp/tridy $(find app/java -name '*.java') 2>&1 | grep -v -E 'warning|Picked up|JAVA_TOOL' || true
test -f tmp/tridy/cz/krovak/tiskanek/MainActivity.class
dalvik-exchange --dex --output=tmp/classes.dex tmp/tridy
aapt package -f -M app/AndroidManifest.xml -S app/res -A app/assets -I "$JAR" --min-sdk-version 24 --target-sdk-version 34 --version-code $KOD --version-name "$V" -0 mp3 -0 woff2 -F tmp/a.apk
(cd tmp && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 tmp/a.apk tmp/b.apk
apksigner sign --ks klic/tiskanek.jks --ks-pass file:klic/heslo.txt --out "vystup/Tiskanek-$V.apk" tmp/b.apk
rm -rf tmp vystup/*.idsig
echo "Hotovo: vystup/Tiskanek-$V.apk"
