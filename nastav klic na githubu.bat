@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "[Convert]::ToBase64String([IO.File]::ReadAllBytes('klic\tiskanek.jks')) | gh secret set TISKANEK_KLIC -R krovak1/tiskanek"
gh secret set TISKANEK_HESLO -R krovak1/tiskanek < klic\heslo.txt
pause
