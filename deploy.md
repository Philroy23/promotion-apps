# Guide de Déploiement - Application Promotrices PWA

## 🚀 Vue d'ensemble

Ce guide vous accompagne dans le déploiement de votre application PWA de suivi des promotrices sur différents types de serveurs et environnements.

## 📋 Prérequis

### Généraux
- Application PWA complète (tous les fichiers créés)
- Serveur web avec support HTTPS (obligatoire pour les PWA)
- Accès administrateur au serveur
- Connaissances de base en administration système

### Fichiers requis
```
promotrice-app/
├── index.html          ✅ Créé
├── styles.css          ✅ Créé
├── app.js             ✅ Créé
├── sw.js              ✅ Créé
├── manifest.json      ✅ Créé
├── .htaccess          ✅ Créé (Apache)
├── nginx.conf         ✅ Créé (Nginx)
├── package.json       ✅ Créé
└── README.md          ✅ Créé
```

## 🌐 Déploiement sur Serveur Web

### Option 1: Hébergement Partagé (cPanel, Plesk, etc.)

#### Étapes
1. **Préparer les fichiers**
   ```bash
   # Créer un fichier ZIP de l'application
   zip -r promotrice-app.zip . -x "*.git*" "node_modules/*" "*.log"
   ```

2. **Upload via cPanel**
   - Se connecter à cPanel
   - Aller dans "Gestionnaire de fichiers"
   - Naviguer vers `public_html/`
   - Uploader et extraire le ZIP
   - Ou uploader fichier par fichier

3. **Configuration HTTPS**
   - Activer SSL dans cPanel
   - Vérifier que HTTPS est actif
   - Tester l'installation PWA

4. **Test de l'application**
   - Ouvrir l'URL de votre site
   - Vérifier que l'application se charge
   - Tester l'installation PWA

#### Configuration cPanel
```apache
# Dans .htaccess (déjà créé)
# Vérifier que mod_rewrite est activé
# Vérifier que les modules nécessaires sont actifs
```

### Option 2: Serveur VPS/Dédié

#### Préparation du serveur
```bash
# Mise à jour du système
sudo apt update && sudo apt upgrade -y

# Installation des services web
sudo apt install nginx apache2-utils -y

# Installation de Certbot pour SSL
sudo apt install certbot python3-certbot-nginx -y
```

#### Déploiement avec Nginx
1. **Copier les fichiers**
   ```bash
   sudo mkdir -p /var/www/promotrice-app
   sudo cp -r * /var/www/promotrice-app/
   sudo chown -R www-data:www-data /var/www/promotrice-app
   sudo chmod -R 755 /var/www/promotrice-app
   ```

2. **Configuration Nginx**
   ```bash
   # Copier la configuration
   sudo cp nginx.conf /etc/nginx/sites-available/promotrice-app
   
   # Modifier le nom de domaine
   sudo nano /etc/nginx/sites-available/promotrice-app
   
   # Activer le site
   sudo ln -s /etc/nginx/sites-available/promotrice-app /etc/nginx/sites-enabled/
   
   # Tester la configuration
   sudo nginx -t
   
   # Redémarrer Nginx
   sudo systemctl restart nginx
   ```

3. **Configuration SSL avec Let's Encrypt**
   ```bash
   # Obtenir le certificat SSL
   sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
   
   # Vérifier le renouvellement automatique
   sudo certbot renew --dry-run
   ```

#### Déploiement avec Apache
1. **Copier les fichiers**
   ```bash
   sudo mkdir -p /var/www/promotrice-app
   sudo cp -r * /var/www/promotrice-app/
   sudo chown -R www-data:www-data /var/www/promotrice-app
   sudo chmod -R 755 /var/www/promotrice-app
   ```

2. **Configuration Apache**
   ```bash
   # Copier la configuration
   sudo cp .htaccess /var/www/promotrice-app/
   
   # Créer un VirtualHost
   sudo nano /etc/apache2/sites-available/promotrice-app.conf
   ```

   Contenu du VirtualHost :
   ```apache
   <VirtualHost *:80>
       ServerName votre-domaine.com
       ServerAlias www.votre-domaine.com
       DocumentRoot /var/www/promotrice-app
       
       <Directory /var/www/promotrice-app>
           AllowOverride All
           Require all granted
       </Directory>
       
       ErrorLog ${APACHE_LOG_DIR}/promotrices_error.log
       CustomLog ${APACHE_LOG_DIR}/promotrices_access.log combined
   </VirtualHost>
   ```

3. **Activer le site**
   ```bash
   sudo a2ensite promotrice-app
   sudo a2enmod rewrite headers expires
   sudo systemctl restart apache2
   ```

### Option 3: Services Cloud

#### Netlify
1. **Préparer le déploiement**
   ```bash
   # Créer un fichier netlify.toml
   echo '[[redirects]]
   from = "/*"
   to = "/index.html"
   status = 200' > netlify.toml
   ```

2. **Déployer**
   - Connecter votre repository GitHub
   - Configurer le build (pas de build nécessaire)
   - Déployer automatiquement

#### Vercel
1. **Installation Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Déploiement**
   ```bash
   vercel
   # Suivre les instructions
   ```

#### GitHub Pages
1. **Configuration**
   ```bash
   # Créer une branche gh-pages
   git checkout -b gh-pages
   
   # Ajouter un fichier .nojekyll
   touch .nojekyll
   ```

2. **Déployer**
   - Pousser vers GitHub
   - Activer GitHub Pages dans les paramètres
   - Configurer le domaine personnalisé si nécessaire

## 🔧 Configuration Post-Déploiement

### Vérification des Fonctionnalités PWA
1. **Test de l'installation**
   - Ouvrir l'application dans Chrome/Edge
   - Vérifier l'apparition du bouton d'installation
   - Tester l'installation comme application native

2. **Test du mode hors ligne**
   - Ouvrir les outils de développement
   - Aller dans l'onglet Application > Service Workers
   - Vérifier que le SW est actif
   - Tester le fonctionnement hors ligne

3. **Vérification du manifest**
   - Onglet Application > Manifest
   - Vérifier que toutes les informations sont correctes
   - Tester les raccourcis si configurés

### Optimisation des Performances
1. **Compression des fichiers**
   ```bash
   # Installation de gzip
   sudo apt install gzip
   
   # Compression des fichiers statiques
   gzip -9 styles.css
   gzip -9 app.js
   ```

2. **Cache des navigateurs**
   - Vérifier les headers de cache dans .htaccess/nginx.conf
   - Tester avec les outils de développement

3. **Lighthouse Audit**
   - Ouvrir Chrome DevTools
   - Onglet Lighthouse
   - Lancer l'audit PWA
   - Corriger les problèmes identifiés

## 🔒 Sécurité

### Headers de Sécurité
- Vérifier que tous les headers sont bien configurés
- Tester avec securityheaders.com
- Vérifier la politique CSP

### Protection des Fichiers
- Vérifier que les fichiers sensibles sont protégés
- Tester l'accès direct aux fichiers .htaccess, package.json, etc.

### SSL/TLS
- Vérifier la configuration SSL
- Tester avec sslabs.com
- Vérifier le renouvellement automatique des certificats

## 📱 Test Multi-Plateformes

### Navigateurs
- Chrome (Desktop + Mobile)
- Edge (Desktop + Mobile)
- Firefox (Desktop + Mobile)
- Safari (Desktop + Mobile)

### Appareils
- Ordinateurs de bureau
- Tablettes
- Smartphones
- Test de l'installation PWA sur chaque plateforme

### Fonctionnalités
- Mode hors ligne
- Installation PWA
- Synchronisation des données
- Responsive design

## 🚨 Dépannage

### Problèmes Courants

#### L'application ne s'installe pas
```bash
# Vérifier HTTPS
curl -I https://votre-domaine.com

# Vérifier le manifest
curl https://votre-domaine.com/manifest.json

# Vérifier le Service Worker
curl https://votre-domaine.com/sw.js
```

#### Erreurs 404
```bash
# Vérifier la configuration de réécriture
sudo nginx -t
sudo apache2ctl configtest

# Vérifier les permissions
ls -la /var/www/promotrice-app/
```

#### Problèmes de cache
```bash
# Vider le cache du navigateur
# Vérifier les headers de cache
curl -I https://votre-domaine.com/styles.css
```

### Logs et Monitoring
```bash
# Nginx
sudo tail -f /var/log/nginx/promotrices_error.log
sudo tail -f /var/log/nginx/promotrices_access.log

# Apache
sudo tail -f /var/log/apache2/promotrices_error.log
sudo tail -f /var/log/apache2/promotrices_access.log
```

## 📊 Monitoring et Maintenance

### Surveillance Continue
- Vérifier les logs d'erreur
- Monitorer les performances
- Vérifier la disponibilité HTTPS
- Tester régulièrement les fonctionnalités PWA

### Mises à Jour
- Maintenir les certificats SSL
- Mettre à jour les dépendances
- Vérifier la compatibilité des navigateurs
- Tester après chaque mise à jour

### Sauvegarde
- Sauvegarder régulièrement les fichiers
- Sauvegarder les configurations serveur
- Documenter les modifications
- Planifier la récupération en cas de problème

## 🎯 Prochaines Étapes

### Améliorations Possibles
- Ajout d'une base de données
- API REST pour la synchronisation
- Authentification des utilisateurs
- Notifications push
- Géolocalisation
- Rapports avancés

### Intégrations
- CRM/ERP existants
- Systèmes de facturation
- Outils de reporting
- Applications mobiles natives

---

**Votre application PWA est maintenant prête pour la production ! 🎉**

*Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.*
