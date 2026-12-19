#!/usr/bin/env bash
# Nahraje projekt na GitHub; APK pak sestaví GitHub a vydá ho v Releases.
cd "$(dirname "$0")" || exit 1
REPO=krovak1/tiskanek
command -v git >/dev/null || { echo "Chybí git: sudo dnf install git gh"; read -rp "Enter…"; exit 1; }
[ -d .git ] || git init -b main
git add -A; git commit -m "Tiskánek $(cat VERSION)" || echo "Nic nového k uložení."
git branch -M main
if command -v gh >/dev/null && ! gh repo view "$REPO" >/dev/null 2>&1; then gh repo create "$REPO" --private || true; fi
git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$REPO.git"
# nejdřív stáhnout změny, které na GitHubu přibyly
if git ls-remote --exit-code origin main >/dev/null 2>&1; then
  git pull --rebase origin main || { git rebase --abort 2>/dev/null; echo "Změny se nepodařilo spojit, nic se nenahrálo."; read -rp "Enter…"; exit 1; }
fi
git push -u origin main && echo "Hotovo. APK bude za pár minut na https://github.com/$REPO/releases"
read -rp "Enter pro zavření…"
