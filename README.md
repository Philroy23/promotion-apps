# Application de Suivi Quotidien pour Promotrices (PWA)

## 📱 Description

Cette application web progressive (PWA) est conçue pour simplifier et optimiser le suivi quotidien des activités de vos promotrices sur le terrain. Elle permet une saisie rapide et intuitive des données essentielles, même sans connexion internet, garantissant ainsi une continuité de travail et une fiabilité des informations.

## ✨ Fonctionnalités Clés

### 🎯 Saisie Quotidienne Intuitive
- Enregistrement des informations personnelles des promotrices
- Détails des magasins visités (nom, adresse)
- Suivi des heures d'arrivée et de départ
- Gestion automatique des stocks (départ, ventes, restant)
- Distribution de gadgets (stylos, porte-clés, magnets, etc.)
- Observations et notes personnalisées

### 📊 Gestion des Stocks Intégrée
- Calcul automatique du stock restant
- Validation des ventes par rapport au stock de départ
- Suivi précis des mouvements de stock

### 🎁 Suivi des Gadgets Distribués
- Enregistrement de la distribution de gadgets
- Gestion personnalisable des types de gadgets
- Suivi des quantités distribuées

### 🔄 Mode Hors Ligne (PWA)
- Fonctionnement parfait sans connexion internet
- Sauvegarde locale des données
- Synchronisation automatique lors du retour de connexion
- Collecte de données ininterrompue

### 👨‍💼 Interface Administrateur Robuste
- Tableau de bord complet des performances
- Visualisation des ventes totales
- Suivi des promotrices actives
- Gestion des gadgets disponibles
- Performance individuelle de chaque promotrice

### 📤 Export/Import de Données
- Sauvegarde et restauration des données
- Format JSON standard
- Gestion flexible et sécurisée

### 📱 Design Responsive
- Interface adaptée à tous les appareils
- Optimisation mobile, tablette et ordinateur
- Expérience utilisateur optimale

## 🚀 Installation et Déploiement

### Prérequis
- Serveur web (Apache, Nginx, ou serveur local)
- Navigateur moderne supportant les PWA
- Aucune base de données requise (stockage local)

### Installation Simple

1. **Télécharger les fichiers**
   ```bash
   # Cloner ou télécharger le projet
   git clone [URL_DU_PROJET]
   cd promotrice-app
   ```

2. **Déployer sur un serveur web**
   - Copier tous les fichiers dans le répertoire web de votre serveur
   - Ou utiliser un serveur local pour le développement

3. **Accéder à l'application**
   - Ouvrir `index.html` dans un navigateur
   - Ou accéder via l'URL de votre serveur

### Installation comme Application Native

1. **Ouvrir l'application dans Chrome/Edge**
2. **Cliquer sur l'icône d'installation** dans la barre d'adresse
3. **Choisir "Installer"**
4. **L'application apparaîtra dans le menu Démarrer/Applications**

## 📖 Guide d'Utilisation

### Pour les Promotrices

#### 1. Saisie d'une Nouvelle Visite
- Remplir le nom de la promotrice
- Saisir la date de visite (pré-remplie avec la date du jour)
- Entrer les informations du magasin
- Définir les heures d'arrivée et de départ
- Saisir le stock de départ et les ventes
- Enregistrer la distribution de gadgets
- Ajouter des observations si nécessaire
- Cliquer sur "Enregistrer"

#### 2. Calculs Automatiques
- Le stock restant se calcule automatiquement
- La durée de visite est calculée automatiquement
- Validation des données en temps réel

### Pour les Administrateurs

#### 1. Accès au Tableau de Bord
- Cliquer sur l'icône ⚙️ (Administration)
- Naviguer entre les onglets : Gestion, Export/Import, Paramètres

#### 2. Gestion des Gadgets
- Ajouter de nouveaux types de gadgets
- Supprimer des gadgets obsolètes
- Personnaliser l'inventaire

#### 3. Export/Import des Données
- Exporter toutes les données en format JSON
- Importer des données depuis un fichier JSON
- Sauvegarde et restauration complètes

#### 4. Paramètres
- Activer/désactiver la synchronisation automatique
- Gérer les notifications
- Configuration des préférences

## 🔧 Configuration Avancée

### Personnalisation des Gadgets
```javascript
// Dans app.js, modifier la liste des gadgets par défaut
this.gadgets = ['Stylos', 'Porte-clés', 'Magnets', 'Autres', 'Votre Gadget'];
```

### Synchronisation avec un Serveur
```javascript
// Dans la méthode syncData() de app.js
syncData() {
    // Remplacer la simulation par votre logique de synchronisation
    fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify(this.visites)
    })
    .then(response => response.json())
    .then(data => {
        this.showToast('Synchronisation réussie', 'success');
    })
    .catch(error => {
        this.showToast('Erreur de synchronisation', 'error');
    });
}
```

### Personnalisation des Couleurs
```css
/* Dans styles.css, modifier les variables CSS */
:root {
    --primary-color: #VOTRE_COULEUR;
    --primary-dark: #VOTRE_COULEUR_FONCEE;
    --secondary-color: #VOTRE_COULEUR_SECONDAIRE;
}
```

## 📱 Fonctionnalités PWA

### Installation
- **Installation automatique** : L'application peut être installée comme une application native
- **Icônes personnalisées** : Icônes adaptées à chaque taille d'écran
- **Écran de démarrage** : Interface de démarrage personnalisée

### Mode Hors Ligne
- **Cache intelligent** : Mise en cache des ressources essentielles
- **Fonctionnement offline** : Toutes les fonctionnalités disponibles sans connexion
- **Synchronisation différée** : Données synchronisées lors du retour de connexion

### Notifications
- **Notifications push** : Alertes et rappels (configurables)
- **Actions de notification** : Actions rapides depuis les notifications

## 🛠️ Structure des Fichiers

```
promotrice-app/
├── index.html          # Page principale de l'application
├── styles.css          # Styles CSS et design responsive
├── app.js             # Logique JavaScript de l'application
├── sw.js              # Service Worker pour la PWA
├── manifest.json      # Configuration PWA
├── README.md          # Ce fichier de documentation
├── icons/             # Icônes de l'application (à créer)
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── screenshots/       # Captures d'écran (optionnel)
    ├── desktop.png
    └── mobile.png
```

## 🎨 Personnalisation

### Création des Icônes
1. Créer une icône de base (512x512 pixels recommandé)
2. Générer toutes les tailles requises
3. Placer dans le dossier `icons/`
4. Vérifier que le `manifest.json` pointe vers les bonnes icônes

### Modification du Design
- **Couleurs** : Modifier les variables CSS dans `styles.css`
- **Typographie** : Changer la police dans `styles.css`
- **Layout** : Ajuster la grille et les composants

### Ajout de Fonctionnalités
- **Nouveaux champs** : Ajouter dans le HTML et JavaScript
- **Nouvelles validations** : Modifier la méthode `saveVisite()`
- **Nouvelles statistiques** : Étendre la méthode `updateStats()`

## 🔒 Sécurité et Données

### Stockage Local
- **localStorage** : Données stockées localement dans le navigateur
- **Chiffrement** : Possibilité d'ajouter un chiffrement des données sensibles
- **Sauvegarde** : Export régulier recommandé

### Synchronisation
- **HTTPS requis** : Pour la synchronisation avec un serveur
- **Authentification** : Ajouter un système de connexion si nécessaire
- **Validation** : Vérification des données côté serveur

## 🚀 Déploiement en Production

### Serveur Web
1. **Apache** : Configuration `.htaccess` pour les PWA
2. **Nginx** : Configuration pour le cache et la compression
3. **Serveur Node.js** : Serveur Express simple

### Configuration HTTPS
- **Certificat SSL** obligatoire pour les PWA
- **Redirection HTTP vers HTTPS**
- **Headers de sécurité** appropriés

### Performance
- **Compression Gzip** des fichiers
- **Cache des navigateurs** optimisé
- **Lazy loading** des ressources

## 🐛 Dépannage

### Problèmes Courants

#### L'application ne s'installe pas
- Vérifier que HTTPS est activé
- S'assurer que le Service Worker est enregistré
- Vérifier la console du navigateur pour les erreurs

#### Mode hors ligne ne fonctionne pas
- Vérifier que le Service Worker est actif
- Vider le cache du navigateur
- Vérifier les permissions de stockage

#### Données perdues
- Vérifier la capacité de localStorage
- Exporter régulièrement les données
- Vérifier les paramètres de confidentialité du navigateur

### Logs et Debug
- **Console du navigateur** : Erreurs JavaScript
- **Service Worker** : Logs dans la console
- **Application** : Onglet Application des outils de développement

## 📞 Support et Maintenance

### Mises à Jour
- **Versioning** : Suivre les versions dans le manifest
- **Mise à jour automatique** : Service Worker gère les mises à jour
- **Compatibilité** : Tester sur différents navigateurs

### Sauvegarde
- **Export régulier** : Recommandé quotidiennement
- **Sauvegarde serveur** : Si synchronisation activée
- **Versioning** : Garder plusieurs versions des données

## 🔮 Évolutions Futures

### Fonctionnalités Planifiées
- **Géolocalisation** : Suivi des positions des promotrices
- **Photos** : Capture d'images des visites
- **Signature électronique** : Validation des visites
- **Rapports PDF** : Génération de rapports imprimables
- **API REST** : Interface de programmation
- **Base de données** : Stockage serveur avancé

### Intégrations
- **CRM** : Connexion avec des systèmes de gestion client
- **ERP** : Intégration avec des systèmes de gestion d'entreprise
- **Analytics** : Suivi avancé des performances
- **Notifications push** : Alertes en temps réel

## 📄 Licence

Cette application est fournie sous licence MIT. Vous êtes libre de l'utiliser, la modifier et la distribuer selon les termes de cette licence.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Soumettre des pull requests
- Partager vos expériences d'utilisation

---

**Développé avec ❤️ pour optimiser le suivi des équipes de promotion**

*Pour toute question ou support, consultez la documentation ou contactez l'équipe de développement.*
