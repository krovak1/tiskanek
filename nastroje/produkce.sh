#!/usr/bin/env bash
# Produkční sestavení. Podepisování probíhá odděleně.
set -euo pipefail
cd "$(dirname "$0")/.."
SDK=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-"$HOME/android-sdk"}}
BT="$SDK/build-tools/35.0.0"
JAR="$SDK/platforms/android-35/android.jar"
: "${RUNNER_TEMP:=$HOME/.cache/tiskanek-test}"
mkdir -p "$RUNNER_TEMP" vystup
WORK=$(mktemp -d "$RUNNER_TEMP/tiskanek.XXXXXXXX")
trap 'rm -rf "$WORK"' EXIT
mkdir "$WORK/classes"
V=$(tr -d '[:space:]' < VERSION)
IFS=. read -r major minor patch <<< "$V"
KOD=$((major*10000+minor*100+patch))
V=${V%.0}
printf '%s' "$V" > vystup/verze
cp app/AndroidManifest.xml "$WORK/AndroidManifest.xml"
javac -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -d "$WORK/classes" $(find app/java -name '*.java')
"$BT/d8" --min-api 24 --lib "$JAR" --output "$WORK" $(find "$WORK/classes" -name '*.class')
"$BT/aapt" package -f -M "$WORK/AndroidManifest.xml" -S app/res -A app/assets -I "$JAR" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "$KOD" \
  --version-name "$V" -0 mp3 -0 woff2 -F "$WORK/test.apk"
(cd "$WORK" && "$BT/aapt" add test.apk classes.dex)
"$BT/zipalign" -f 4 "$WORK/test.apk" "$RUNNER_TEMP/aligned.apk"
