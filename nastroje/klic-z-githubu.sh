#!/usr/bin/env bash
# Připraví podpisový klíč z GitHub Secrets (KLIC, HESLO). Obsah nikdy nevypisuje.
set -u
k=$(printf %s "$KLIC" | tr -d '[:space:]"'); h=$(printf %s "$HESLO" | tr -d '[:space:]"')
if [ ${#k} -lt ${#h} ]; then echo "Hodnoty jsou prohozené, beru je obráceně."; t=$k; k=$h; h=$t; fi
chyba() { echo "::error::$1"; exit 1; }
[ ${#k} -gt 200 ] || chyba "TISKANEK_KLIC neobsahuje klíč (je moc krátký). Vložte celý obsah souboru TISKANEK_KLIC.txt."
mkdir -p klic; umask 077
printf %s "$k" | base64 -d > klic/tiskanek.jks 2>/dev/null || chyba "TISKANEK_KLIC je neúplný nebo poškozený. Vložte znovu celý obsah souboru TISKANEK_KLIC.txt."
printf %s "$h" > klic/heslo.txt
keytool -list -keystore klic/tiskanek.jks -storepass:file klic/heslo.txt >/dev/null 2>&1 || chyba "Klíč a heslo k sobě nepatří, nebo klíč není celý."
echo "Klíč je v pořádku."
