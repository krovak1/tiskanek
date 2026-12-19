#!/usr/bin/env bash
# Jednorázově uloží podpisový klíč do GitHub Secrets. Potřebuje přihlášené gh (gh auth login).
cd "$(dirname "$0")" || exit 1
base64 -w0 klic/tiskanek.jks | gh secret set TISKANEK_KLIC -R krovak1/tiskanek && gh secret set TISKANEK_HESLO -R krovak1/tiskanek < klic/heslo.txt && echo "Hotovo."
read -rp "Enter pro zavření…"
