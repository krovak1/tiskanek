#!/usr/bin/env bash
set -euo pipefail
gh release download v4.0-rc1 --repo "$GITHUB_REPOSITORY" --pattern Tiskanek-4.0-RC1.apk --dir "$RUNNER_TEMP"
python3 nastroje/hlas-4.py "$RUNNER_TEMP/Tiskanek-4.0-RC1.apk"
W="$RUNNER_TEMP/tiskanek"; mkdir -p "$W"; cp -r app "$W/app"; V=$(tr -d '[:space:]' < VERSION); IFS=. read -r a b c <<< "$V"
sed -i 's/ package="cz.krovak.tiskanek"//' "$W/app/AndroidManifest.xml"
cat > "$W/settings.gradle" <<'X'
pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement { repositories { google(); mavenCentral() } }
rootProject.name = 'tiskanek'
X
cat > "$W/build.gradle" <<X
plugins { id 'com.android.application' version '8.9.3' }
android {
    namespace 'cz.krovak.tiskanek'
    compileSdk 36
    defaultConfig { applicationId 'cz.krovak.tiskanek'; minSdk 24; targetSdk 36; versionCode $((a*10000+b*100+c)); versionName '${V%.0}' }
    compileOptions { sourceCompatibility JavaVersion.VERSION_1_8; targetCompatibility JavaVersion.VERSION_1_8 }
    sourceSets { main { manifest.srcFile 'app/AndroidManifest.xml'; java.srcDirs = ['app/java']; res.srcDirs = ['app/res']; assets.srcDirs = ['app/assets'] } }
    androidResources { noCompress += ['mp3', 'woff2'] }
    lint { checkReleaseBuilds false; abortOnError false }
}
X
gradle --no-daemon -p "$W" bundleRelease
cp "$W"/build/outputs/bundle/release/*.aab vystup-play/app.aab
