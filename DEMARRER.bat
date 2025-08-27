@echo off
title Application Promotrices - Demarrage Rapide
color 0A

echo.
echo ========================================
echo   APPLICATION PROMOTRICES PWA
echo ========================================
echo.
echo Demarrage en cours...
echo.

REM Vérifier si Python est installé
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Python detecte
    echo.
    echo Demarrage du serveur HTTP...
    echo URL: http://localhost:8000
    echo.
    echo Appuyez sur Ctrl+C pour arreter
    echo.
    python -m http.server 8000
    goto :end
)

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Node.js detecte
    echo.
    echo Demarrage du serveur HTTP...
    echo URL: http://localhost:8080
    echo.
    echo Appuyez sur Ctrl+C pour arreter
    echo.
    npx http-server . -p 8080 -c-1
    goto :end
)

REM Vérifier si PHP est installé
php --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] PHP detecte
    echo.
    echo Demarrage du serveur HTTP...
    echo URL: http://localhost:8000
    echo.
    echo Appuyez sur Ctrl+C pour arreter
    echo.
    php -S localhost:8000
    goto :end
)

echo [ERREUR] Aucun serveur HTTP detecte
echo.
echo Veuillez installer l'un des serveurs suivants:
echo - Python: https://www.python.org/downloads/
echo - Node.js: https://nodejs.org/
echo - PHP: https://php.net/downloads.php
echo.
echo Ou ouvrez simplement index.html dans votre navigateur
echo.

REM Demander si l'utilisateur veut ouvrir index.html
set /p choix="Voulez-vous ouvrir index.html dans le navigateur? (O/N): "
if /i "%choix%"=="O" (
    echo Ouverture de index.html...
    start index.html
) else (
    echo.
    echo Pour tester l'application:
    echo 1. Double-cliquez sur index.html
    echo 2. Ou installez un serveur HTTP
    echo.
)

:end
pause
