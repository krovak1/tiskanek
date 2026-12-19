#!/usr/bin/env bash
# Mobil připojte kabelem a zapněte Ladění USB. Potřebuje adb (Fedora: sudo dnf install android-tools).
cd "$(dirname "$0")" || exit 1
command -v adb >/dev/null && adb install -r "vystup/Tiskanek-$(cat VERSION).apk" || echo "Nepovedlo se. Nejjednodušší je poslat si APK do mobilu a otevřít ho."
read -rp "Enter pro zavření…"
