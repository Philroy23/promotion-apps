# Script PowerShell pour démarrer l'Application Promotrices
# Exécutez ce script en tant qu'administrateur si nécessaire

param(
    [int]$Port = 8000,
    [switch]$OpenBrowser,
    [switch]$Help
)

if ($Help) {
    Write-Host @"
Script de démarrage pour l'Application Promotrices

Usage: .\start.ps1 [Options]

Options:
    -Port <numéro>     Port du serveur (défaut: 8000)
    -OpenBrowser       Ouvrir automatiquement le navigateur
    -Help              Afficher cette aide

Exemples:
    .\start.ps1                    # Démarrer sur le port 8000
    .\start.ps1 -Port 3000        # Démarrer sur le port 3000
    .\start.ps1 -OpenBrowser      # Démarrer et ouvrir le navigateur
"@
    exit 0
}

# Fonction pour afficher un message formaté
function Write-Header {
    param([string]$Message)
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "  $Message" -ForegroundColor White
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
}

# Fonction pour vérifier si une commande existe
function Test-Command {
    param([string]$Command)
    try {
        Get-Command $Command -ErrorAction Stop | Out-Null
        return $true
    }
    catch {
        return $false
    }
}

# Fonction pour démarrer le serveur
function Start-Server {
    param(
        [string]$Command,
        [string]$Args,
        [string]$Url,
        [string]$Name
    )
    
    Write-Host "Démarrage du serveur $Name..." -ForegroundColor Green
    Write-Host "URL: $Url" -ForegroundColor Yellow
    Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Red
    Write-Host ""
    
    if ($OpenBrowser) {
        Start-Sleep -Seconds 2
        Start-Process $Url
    }
    
    try {
        Invoke-Expression "$Command $Args"
    }
    catch {
        Write-Host "Erreur lors du démarrage du serveur: $_" -ForegroundColor Red
    }
}

# Vérifier la politique d'exécution
$ExecutionPolicy = Get-ExecutionPolicy
if ($ExecutionPolicy -eq "Restricted") {
    Write-Host "Attention: La politique d'exécution est restrictive." -ForegroundColor Yellow
    Write-Host "Exécutez: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser" -ForegroundColor Yellow
    Write-Host "Puis relancez ce script." -ForegroundColor Yellow
    exit 1
}

Write-Header "Application Promotrices - Démarrage"

# Vérifier et démarrer avec Python
if (Test-Command "python") {
    $pythonVersion = python --version 2>&1
    Write-Host "Python détecté: $pythonVersion" -ForegroundColor Green
    Start-Server -Command "python" -Args "-m http.server $Port" -Url "http://localhost:$Port" -Name "Python"
    exit 0
}

# Vérifier et démarrer avec Python3
if (Test-Command "python3") {
    $pythonVersion = python3 --version 2>&1
    Write-Host "Python3 détecté: $pythonVersion" -ForegroundColor Green
    Start-Server -Command "python3" -Args "-m http.server $Port" -Url "http://localhost:$Port" -Name "Python3"
    exit 0
}

# Vérifier et démarrer avec Node.js
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "Node.js détecté: $nodeVersion" -ForegroundColor Green
    
    # Vérifier si http-server est installé
    if (Test-Command "npx") {
        Start-Server -Command "npx" -Args "http-server . -p $Port -c-1" -Url "http://localhost:$Port" -Name "Node.js (http-server)"
        exit 0
    }
    else {
        Write-Host "npx non disponible. Installation de http-server..." -ForegroundColor Yellow
        npm install -g http-server
        Start-Server -Command "http-server" -Args ". -p $Port -c-1" -Url "http://localhost:$Port" -Name "Node.js (http-server)"
        exit 0
    }
}

# Vérifier et démarrer avec PHP
if (Test-Command "php") {
    $phpVersion = php --version | Select-Object -First 1
    Write-Host "PHP détecté: $phpVersion" -ForegroundColor Green
    Start-Server -Command "php" -Args "-S localhost:$Port" -Url "http://localhost:$Port" -Name "PHP"
    exit 0
}

# Aucun serveur détecté
Write-Host "Aucun serveur HTTP détecté." -ForegroundColor Red
Write-Host ""
Write-Host "Veuillez installer l'un des serveurs suivants:" -ForegroundColor Yellow
Write-Host "- Python: https://www.python.org/downloads/" -ForegroundColor Blue
Write-Host "- Node.js: https://nodejs.org/" -ForegroundColor Blue
Write-Host "- PHP: https://php.net/downloads.php" -ForegroundColor Blue
Write-Host ""
Write-Host "Ou ouvrez simplement index.html dans votre navigateur" -ForegroundColor Green
Write-Host ""

# Demander confirmation pour ouvrir index.html
$openFile = Read-Host "Voulez-vous ouvrir index.html dans le navigateur par défaut? (O/N)"
if ($openFile -eq "O" -or $openFile -eq "o" -or $openFile -eq "Y" -or $openFile -eq "y") {
    $indexPath = Join-Path $PSScriptRoot "index.html"
    if (Test-Path $indexPath) {
        Start-Process $indexPath
        Write-Host "index.html ouvert dans le navigateur par défaut." -ForegroundColor Green
    }
    else {
        Write-Host "Erreur: index.html non trouvé dans le répertoire courant." -ForegroundColor Red
    }
}

Write-Host "`nAppuyez sur une touche pour continuer..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
