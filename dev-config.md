# Configuration de Développement Local - Application Promotrices

## 🛠️ Environnement de Développement

Ce guide vous accompagne dans la configuration de votre environnement de développement local pour l'application PWA de suivi des promotrices.

## 📋 Prérequis

### Logiciels Requis
- **Navigateur moderne** : Chrome 67+, Edge 79+, Firefox 67+, Safari 11.1+
- **Éditeur de code** : VS Code, Sublime Text, ou autre
- **Terminal** : PowerShell, CMD, ou Git Bash
- **Git** (optionnel, pour le versioning)

### Extensions Navigateur Recommandées
- **Chrome/Edge** : Lighthouse, PWA Builder
- **Firefox** : PWA Builder, Web Developer
- **Safari** : Web Inspector (intégré)

## 🚀 Démarrage Rapide

### Option 1: Double-clic sur index.html
1. Naviguer vers le dossier `promotrice-app`
2. Double-cliquer sur `index.html`
3. L'application s'ouvre dans le navigateur par défaut

**⚠️ Limitation** : Certaines fonctionnalités PWA peuvent ne pas fonctionner en mode `file://`

### Option 2: Serveur Local Simple

#### Avec Python (Recommandé)
```bash
# Vérifier Python
python --version

# Démarrer le serveur
cd promotrice-app
python -m http.server 8000

# Ouvrir http://localhost:8000
```

#### Avec Node.js
```bash
# Vérifier Node.js
node --version

# Installer http-server globalement
npm install -g http-server

# Démarrer le serveur
cd promotrice-app
http-server -p 8000 -c-1

# Ouvrir http://localhost:8000
```

#### Avec PHP
```bash
# Vérifier PHP
php --version

# Démarrer le serveur
cd promotrice-app
php -S localhost:8000

# Ouvrir http://localhost:8000
```

### Option 3: Scripts Automatiques

#### Windows (PowerShell)
```powershell
# Exécuter le script PowerShell
.\start.ps1

# Ou avec options
.\start.ps1 -Port 3000 -OpenBrowser
```

#### Windows (CMD)
```cmd
# Exécuter le script batch
start.bat
```

## 🔧 Configuration Avancée

### Structure des Fichiers de Développement
```
promotrice-app/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── app.js             # Logique JavaScript
├── sw.js              # Service Worker
├── manifest.json      # Configuration PWA
├── package.json       # Configuration Node.js
├── start.bat          # Script de démarrage Windows
├── start.ps1          # Script PowerShell
├── .htaccess          # Configuration Apache
├── nginx.conf         # Configuration Nginx
├── README.md          # Documentation principale
├── deploy.md          # Guide de déploiement
└── dev-config.md      # Ce fichier
```

### Configuration VS Code

#### Extensions Recommandées
```json
{
    "recommendations": [
        "ms-vscode.vscode-json",
        "bradlc.vscode-tailwindcss",
        "esbenp.prettier-vscode",
        "ms-vscode.vscode-typescript-next",
        "ritwickdey.LiveServer"
    ]
}
```

#### Configuration Workspace
```json
{
    "files.associations": {
        "*.html": "html",
        "*.css": "css",
        "*.js": "javascript"
    },
    "emmet.includeLanguages": {
        "javascript": "html"
    },
    "liveServer.settings.root": "/",
    "liveServer.settings.port": 8000
}
```

### Configuration Live Server (VS Code)
1. Installer l'extension "Live Server"
2. Clic droit sur `index.html`
3. Sélectionner "Open with Live Server"
4. L'application s'ouvre automatiquement

## 🧪 Tests et Débogage

### Outils de Développement Navigateur

#### Chrome DevTools
- **F12** ou **Ctrl+Shift+I**
- Onglet **Application** > **Service Workers**
- Onglet **Application** > **Manifest**
- Onglet **Lighthouse** pour audit PWA

#### Firefox Developer Tools
- **F12** ou **Ctrl+Shift+I**
- Onglet **Application** > **Service Workers**
- Onglet **Manifest**

#### Safari Web Inspector
- **Cmd+Option+I**
- Onglet **Application** > **Service Workers**

### Tests PWA

#### Installation
1. Ouvrir l'application dans Chrome/Edge
2. Vérifier l'apparition du bouton d'installation
3. Tester l'installation comme application native

#### Mode Hors Ligne
1. Ouvrir les outils de développement
2. Onglet **Application** > **Service Workers**
3. Vérifier que le SW est actif
4. Désactiver le réseau (DevTools > Network > Offline)
5. Tester le fonctionnement hors ligne

#### Manifest
1. Onglet **Application** > **Manifest**
2. Vérifier toutes les informations
3. Tester les raccourcis si configurés

### Tests Responsive
1. **DevTools** > **Toggle device toolbar** (Ctrl+Shift+M)
2. Tester différentes tailles d'écran
3. Vérifier la navigation tactile
4. Tester l'orientation portrait/paysage

## 🔍 Débogage

### Console JavaScript
```javascript
// Dans app.js, ajouter des logs de débogage
console.log('Données chargées:', this.visites);
console.log('Gadgets disponibles:', this.gadgets);

// Vérifier le stockage local
console.log('localStorage:', localStorage);
```

### Service Worker
```javascript
// Dans sw.js, ajouter des logs
self.addEventListener('install', (event) => {
    console.log('Service Worker installé');
});

self.addEventListener('activate', (event) => {
    console.log('Service Worker activé');
});
```

### Erreurs Courantes

#### CORS (Cross-Origin Resource Sharing)
```bash
# Solution : Utiliser un serveur local
python -m http.server 8000
# Au lieu de file://
```

#### Service Worker non enregistré
```javascript
// Vérifier dans la console
if ('serviceWorker' in navigator) {
    console.log('Service Worker supporté');
} else {
    console.log('Service Worker non supporté');
}
```

#### Manifest non chargé
```html
<!-- Vérifier le lien dans index.html -->
<link rel="manifest" href="manifest.json">
```

## 📱 Tests Multi-Plateformes

### Émulation Mobile
1. **DevTools** > **Toggle device toolbar**
2. Sélectionner un appareil (iPhone, Android, etc.)
3. Tester la navigation et les interactions

### Tests Réels
- **Smartphone Android** : Chrome, Firefox
- **iPhone** : Safari
- **Tablette** : Navigation tactile
- **Ordinateur** : Toutes les fonctionnalités

### Outils de Test
- **BrowserStack** : Tests sur vrais appareils
- **Lighthouse** : Audit des performances
- **WebPageTest** : Tests de vitesse

## 🔄 Workflow de Développement

### 1. Développement
```bash
# Démarrer le serveur local
python -m http.server 8000

# Modifier les fichiers
# index.html, styles.css, app.js

# Rafraîchir le navigateur
# Ctrl+R ou F5
```

### 2. Test
```bash
# Tester les fonctionnalités
# Vérifier la console pour les erreurs
# Tester le mode hors ligne
# Vérifier l'installation PWA
```

### 3. Débogage
```bash
# Utiliser les outils de développement
# Vérifier les logs
# Tester sur différents appareils
# Corriger les problèmes
```

### 4. Validation
```bash
# Audit Lighthouse
# Tests de performance
# Validation des standards PWA
# Tests de compatibilité
```

## 🚨 Problèmes Courants

### L'application ne se charge pas
```bash
# Vérifier la console du navigateur
# Vérifier que tous les fichiers sont présents
# Vérifier les permissions du dossier
```

### Service Worker non fonctionnel
```bash
# Vérifier que HTTPS est utilisé (ou localhost)
# Vérifier la console pour les erreurs
# Vider le cache du navigateur
# Vérifier les permissions
```

### Styles non appliqués
```bash
# Vérifier le lien vers styles.css
# Vérifier la console pour les erreurs CSS
# Vérifier que le fichier CSS est accessible
```

### JavaScript non fonctionnel
```bash
# Vérifier le lien vers app.js
# Vérifier la console pour les erreurs JS
# Vérifier la syntaxe du code
# Vérifier les dépendances
```

## 📚 Ressources Utiles

### Documentation Officielle
- [MDN Web Docs - PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)

### Outils de Développement
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [PWA Builder](https://www.pwabuilder.com/)
- [WebPageTest](https://www.webpagetest.org/)

### Communautés
- [Stack Overflow](https://stackoverflow.com/questions/tagged/pwa)
- [Reddit - PWA](https://www.reddit.com/r/PWA/)
- [Discord - PWA](https://discord.gg/pwa)

## 🎯 Prochaines Étapes

### Améliorations de Développement
- Ajouter des tests automatisés
- Configurer un linter (ESLint, Prettier)
- Mettre en place un bundler (Webpack, Vite)
- Ajouter TypeScript

### Outils de Build
- **Webpack** : Bundling et optimisation
- **Vite** : Build rapide et moderne
- **Rollup** : Bundling pour bibliothèques
- **Parcel** : Build sans configuration

### Intégration Continue
- **GitHub Actions** : Tests automatiques
- **Netlify** : Déploiement automatique
- **Vercel** : Déploiement et preview
- **CircleCI** : Tests et déploiement

---

**Votre environnement de développement est maintenant configuré ! 🎉**

*Commencez par démarrer le serveur local et tester l'application dans votre navigateur.*
