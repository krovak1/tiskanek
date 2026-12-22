#!/usr/bin/env bash
# Izolovaná testovací aplikace s vlastním ID, bez produkčních klíčů.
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
sed -e 's/package="cz.krovak.tiskanek"/package="cz.krovak.tiskanek.test"/' \
    -e 's/android:name=".MainActivity"/android:name="cz.krovak.tiskanek.MainActivity"/' \
    -e 's|android:label="@string/app_name"|android:label="Tiskánek TEST"|' app/AndroidManifest.xml > "$WORK/AndroidManifest.xml"
grep -q 'package="cz.krovak.tiskanek.test"' "$WORK/AndroidManifest.xml"
javac -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -d "$WORK/classes" $(find app/java -name '*.java')
"$BT/d8" --min-api 24 --lib "$JAR" --output "$WORK" $(find "$WORK/classes" -name '*.class')
"$BT/aapt" package -f -M "$WORK/AndroidManifest.xml" -S app/res -A app/assets -I "$JAR" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "${GITHUB_RUN_NUMBER:-1}" \
  --version-name "$(cat VERSION)-test" -0 mp3 -0 woff2 -F "$WORK/test.apk"
(cd "$WORK" && "$BT/aapt" add test.apk classes.dex)
"$BT/zipalign" -f 4 "$WORK/test.apk" "$WORK/aligned.apk"
KEY="$RUNNER_TEMP/tiskanek-preview.p12"
if [[ ! -f "$KEY" ]]; then
  keytool -genkeypair -keystore "$KEY" -alias androiddebugkey -keyalg RSA -keysize 2048 \
    -validity 3650 -storepass android -keypass android -dname 'CN=Tiskanek Test'
fi
APK="vystup/Tiskanek-TEST-${1:-nahled}.apk"
"$BT/apksigner" sign --ks "$KEY" --ks-pass pass:android --out "$APK" "$WORK/aligned.apk"
"$BT/apksigner" verify --verbose "$APK"
"$BT/aapt" dump badging "$APK" > "$WORK/info"
grep -F "package: name='cz.krovak.tiskanek.test'" "$WORK/info"
grep -F "launchable-activity: name='cz.krovak.tiskanek.MainActivity'" "$WORK/info"
unzip -tq "$APK"
