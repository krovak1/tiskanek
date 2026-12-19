@echo off
chcp 65001 >nul
cd /d "%~dp0"
set REPO=krovak1/tiskanek
where git >nul 2>nul || (echo Chybi git: winget install Git.Git GitHub.cli & pause & exit /b 1)
if not exist .git git init -b main
git add -A
git commit -m "Tiskanek"
git branch -M main
where gh >nul 2>nul && (gh repo view %REPO% >nul 2>nul || gh repo create %REPO% --private)
git remote get-url origin >nul 2>nul || git remote add origin https://github.com/%REPO%.git
git ls-remote --exit-code origin main >nul 2>nul && (git pull --rebase origin main || (git rebase --abort & echo Zmeny se nepodarilo spojit, nic se nenahralo. & pause & exit /b 1))
git push -u origin main && echo Hotovo. APK bude za par minut na https://github.com/%REPO%/releases
pause
