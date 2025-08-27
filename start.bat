@echo off
echo ========================================
echo   Application Promotrices - Demarrage
echo ========================================
echo.

REM Vérifier si Python est installé
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Python detecte - Demarrage du serveur HTTP...
    echo.
    echo Ouvrez votre navigateur et allez sur:
    echo http://localhost:8000
    echo.
    echo Appuyez sur Ctrl+C pour arreter le serveur
    echo.
    python -m http.server 8000
    goto :end
)

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo Node.js detecte - Demarrage du serveur HTTP...
    echo.
    echo Ouvrez votre navigateur et allez sur:
    echo http://localhost:8080
    echo.
    echo Appuyez sur Ctrl+C pour arreter le serveur
    echo.
    npx http-server . -p 8080 -c-1
    goto :end
)

REM Vérifier si PHP est installé
php --version >nul 2>&1
if %errorlevel% == 0 (
    echo PHP detecte - Demarrage du serveur HTTP...
    echo.
    echo Ouvrez votre navigateur et allez sur:
    echo http://localhost:8000
    echo.
    echo Appuyez sur Ctrl+C pour arreter le serveur
    echo.
    php -S localhost:8000
    goto :end
)

echo Aucun serveur HTTP detecte.
echo.
echo Veuillez installer l'un des serveurs suivants:
echo - Python: https://www.python.org/downloads/
echo - Node.js: https://nodejs.org/
echo - PHP: https://php.net/downloads.php
echo.
echo Ou ouvrez simplement index.html dans votre navigateur
echo.
pause

:end
