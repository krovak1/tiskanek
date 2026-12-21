#!/usr/bin/env bash
# NAHRAJE Tiskanka na GitHub, ktery sestavi APK (stahnes ho v Releases).
# Pouziti:  bash nahraj-na-github.sh            (namluvi chybejici zvuky, nahraje)
#           bash nahraj-na-github.sh bez-dabingu (nahraje bez namluvani)
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd)
source "$ROOT/nastroje/spolecne.sh"
zkontroluj_slozku
cd "$ROOT"

echo "== Nastroje"
dnf_kdyz_chybi git git
dnf_kdyz_chybi gh gh

echo "== Prihlaseni k GitHubu"
gh auth status >/dev/null 2>&1 || gh auth login
gh auth setup-git

[ "${1:-}" = "bez-dabingu" ] || dabing
klic

echo "== GitHub Secrets (klic pro podpis aplikace)"
if ! gh secret list --repo $GH_REPO 2>/dev/null | grep -q TISKANEK_KLIC; then
  base64 -w0 $KLIC_DIR/tiskanek.jks | gh secret set TISKANEK_KLIC --repo $GH_REPO
  gh secret set TISKANEK_HESLO --repo $GH_REPO < $KLIC_DIR/heslo.txt
  echo "Secrets nastaveny."
else
  echo "Secrets uz na GitHubu jsou."
fi

echo "== Nahrani na GitHub"
if [ "$(git rev-parse --show-toplevel 2>/dev/null)" != "$ROOT" ]; then git init -q -b main; fi
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/$GH_REPO
git fetch -q origin
git reset -q origin/main 2>/dev/null || true
git branch -M main
git config user.name >/dev/null 2>&1 || git config user.name "Marek"
git config user.email >/dev/null 2>&1 || git config user.email "marek@localhost"
git add -A
if git diff --cached --quiet; then
  echo "Neni co nahravat."
  gh workflow run apk.yml --repo $GH_REPO --ref main || true
else
  git commit -q -m "Tiskánek $(tr -d '[:space:]' < VERSION)"
  git push -u origin main
fi

echo
echo "HOTOVO. GitHub ted sestavi aplikaci (1-3 minuty). Stahni ji tady:"
echo "https://github.com/$GH_REPO/releases"
