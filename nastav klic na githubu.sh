#!/usr/bin/env bash
# Jednorázově uloží podpisový klíč do GitHub Secrets a spustí sestavení APK.
cd "$(dirname "$0")" || exit 1
REPO=krovak1/tiskanek
konec() { echo "$1"; read -rp "Enter pro zavření…"; exit "${2:-0}"; }
[ -f klic/tiskanek.jks ] && [ -f klic/heslo.txt ] || konec "Chybí složka klic/ (je v zipu Tiskanek-1.1.1.zip)." 1
command -v gh >/dev/null || konec "Chybí gh. Nainstalujte: sudo dnf install gh" 1
gh auth status >/dev/null 2>&1 || gh auth login --web --git-protocol https || konec "Přihlášení se nepovedlo." 1
base64 -w0 klic/tiskanek.jks | gh secret set TISKANEK_KLIC -R "$REPO" || konec "Klíč se nepodařilo uložit." 1
gh secret set TISKANEK_HESLO -R "$REPO" < klic/heslo.txt || konec "Heslo se nepodařilo uložit." 1
gh workflow run apk.yml -R "$REPO" || konec "Klíč je uložený, ale sestavení se nespustilo. Spusťte ho na GitHubu v záložce Actions." 1
konec "Hotovo. APK bude za pár minut na https://github.com/$REPO/releases"
