@echo off
cd /d "%~dp0"
set /p V=<VERSION
where adb >nul 2>nul || (echo Chybi adb: winget install Google.PlatformTools & pause & exit /b 1)
adb install -r "vystup\Tiskanek-%V%.apk"
pause
