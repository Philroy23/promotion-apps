// Application de Suivi Quotidien pour Promotrices
class PromotriceApp {
    constructor() {
        this.visites = [];
        this.gadgets = ['Stylos', 'Porte-clés', 'Magnets', 'Autres'];
        this.currentTab = 'saisie';
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.setupNavigation();
        this.updateStats();
        this.setDateDefaults();
        this.setupStockCalculation();
    }

    setupEventListeners() {
        // Navigation des onglets
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Formulaire de saisie
        const form = document.getElementById('saisieForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveVisite();
        });

        // Bouton de réinitialisation
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetForm();
        });

        // Bouton d'administration
        document.getElementById('adminBtn').addEventListener('click', () => {
            this.openAdminModal();
        });

        // Bouton de synchronisation
        document.getElementById('syncBtn').addEventListener('click', () => {
            this.syncData();
        });

        // Modal d'administration
        this.setupAdminModal();

        // Filtres de l'historique
        document.getElementById('appliquerFiltres').addEventListener('click', () => {
            this.applyFilters();
        });

        // Gestion des gadgets
        document.getElementById('ajouterGadget').addEventListener('click', () => {
            this.addGadget();
        });

        // Export/Import
        document.getElementById('exporterDonnees').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importerDonnees').addEventListener('click', () => {
            document.getElementById('fichierImport').click();
        });

        document.getElementById('fichierImport').addEventListener('change', (e) => {
            this.importData(e);
        });
    }

    setupNavigation() {
        // Navigation par onglets
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const targetTab = e.target.dataset.tab;
                this.switchTab(targetTab);
            });
        });

        // Navigation admin
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const targetTab = e.target.dataset.tab;
                this.switchAdminTab(targetTab);
            });
        });
    }

    switchTab(tabName) {
        // Masquer tous les onglets
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Désactiver tous les onglets
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Activer l'onglet sélectionné
        document.getElementById(tabName).classList.add('active');
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        this.currentTab = tabName;

        // Charger les données spécifiques à l'onglet
        if (tabName === 'historique') {
            this.loadHistorique();
        } else if (tabName === 'statistiques') {
            this.updateStats();
        }
    }

    switchAdminTab(tabName) {
        // Masquer tous les contenus admin
        document.querySelectorAll('.admin-tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Désactiver tous les onglets admin
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Activer l'onglet admin sélectionné
        document.getElementById(tabName).classList.add('active');
        document.querySelector(`[data-admin-tab="${tabName}"]`).classList.add('active');
    }

    setupStockCalculation() {
        const stockDepart = document.getElementById('stockDepart');
        const ventes = document.getElementById('ventes');
        const stockRestant = document.getElementById('stockRestant');

        const calculateStock = () => {
            const depart = parseInt(stockDepart.value) || 0;
            const vente = parseInt(ventes.value) || 0;
            stockRestant.value = Math.max(0, depart - vente);
        };

        stockDepart.addEventListener('input', calculateStock);
        ventes.addEventListener('input', calculateStock);
    }

    setDateDefaults() {
        const dateInput = document.getElementById('dateVisite');
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }

    saveVisite() {
        const formData = new FormData(document.getElementById('saisieForm'));
        const visite = {
            id: Date.now(),
            nomPromotrice: formData.get('nomPromotrice'),
            dateVisite: formData.get('dateVisite'),
            nomMagasin: formData.get('nomMagasin'),
            adresseMagasin: formData.get('adresseMagasin'),
            heureArrivee: formData.get('heureArrivee'),
            heureDepart: formData.get('heureDepart'),
            stockDepart: parseInt(formData.get('stockDepart')),
            ventes: parseInt(formData.get('ventes')),
            stockRestant: parseInt(formData.get('stockRestant')),
            stylos: parseInt(formData.get('stylos')),
            porteCles: parseInt(formData.get('porteCles')),
            magnets: parseInt(formData.get('magnets')),
            autres: parseInt(formData.get('autres')),
            observations: formData.get('observations'),
            timestamp: new Date().toISOString()
        };

        // Validation
        if (!visite.nomPromotrice || !visite.nomMagasin || !visite.dateVisite) {
            this.showToast('Veuillez remplir tous les champs obligatoires', 'error');
            return;
        }

        if (visite.stockDepart < visite.ventes) {
            this.showToast('Les ventes ne peuvent pas dépasser le stock de départ', 'error');
            return;
        }

        // Ajouter la visite
        this.visites.unshift(visite);
        this.saveData();
        this.updateStats();
        this.resetForm();
        this.showToast('Visite enregistrée avec succès !', 'success');

        // Basculer vers l'historique
        this.switchTab('historique');
    }

    resetForm() {
        document.getElementById('saisieForm').reset();
        this.setDateDefaults();
        document.getElementById('stockRestant').value = '';
    }

    loadHistorique() {
        const container = document.getElementById('historiqueListe');
        const filtres = this.getFiltres();
        
        let visitesFiltrees = this.visites;

        // Appliquer les filtres
        if (filtres.date) {
            visitesFiltrees = visitesFiltrees.filter(v => v.dateVisite === filtres.date);
        }
        if (filtres.promotrice) {
            visitesFiltrees = visitesFiltrees.filter(v => v.nomPromotrice === filtres.promotrice);
        }

        if (visitesFiltrees.length === 0) {
            container.innerHTML = '<p class="no-data">Aucune visite trouvée</p>';
            return;
        }

        container.innerHTML = visitesFiltrees.map(visite => this.createVisiteHTML(visite)).join('');
        this.updateFiltrePromotrices();
    }

    createVisiteHTML(visite) {
        const date = new Date(visite.dateVisite).toLocaleDateString('fr-FR');
        const duree = this.calculateDuree(visite.heureArrivee, visite.heureDepart);
        
        return `
            <div class="visite-item">
                <div class="visite-header">
                    <span class="visite-date">${date}</span>
                    <span class="visite-promotrice">${visite.nomPromotrice}</span>
                </div>
                <div class="visite-details">
                    <div class="visite-detail">
                        <span class="visite-detail-label">Magasin</span>
                        <span class="visite-detail-value">${visite.nomMagasin}</span>
                    </div>
                    <div class="visite-detail">
                        <span class="visite-detail-label">Durée</span>
                        <span class="visite-detail-value">${duree}</span>
                    </div>
                    <div class="visite-detail">
                        <span class="visite-detail-label">Ventes</span>
                        <span class="visite-detail-value">${visite.ventes}</span>
                    </div>
                    <div class="visite-detail">
                        <span class="visite-detail-label">Stock Restant</span>
                        <span class="visite-detail-value">${visite.stockRestant}</span>
                    </div>
                </div>
                ${visite.observations ? `<p><strong>Observations:</strong> ${visite.observations}</p>` : ''}
                <div class="visite-actions">
                    <button class="btn btn-secondary btn-sm" onclick="app.deleteVisite(${visite.id})">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        `;
    }

    calculateDuree(heureArrivee, heureDepart) {
        if (!heureArrivee || !heureDepart) return 'N/A';
        
        const arrivee = new Date(`2000-01-01T${heureArrivee}`);
        const depart = new Date(`2000-01-01T${heureDepart}`);
        const diff = depart - arrivee;
        
        if (diff < 0) return 'N/A';
        
        const heures = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        return `${heures}h${minutes.toString().padStart(2, '0')}`;
    }

    getFiltres() {
        return {
            date: document.getElementById('filtreDate').value,
            promotrice: document.getElementById('filtrePromotrice').value
        };
    }

    updateFiltrePromotrices() {
        const select = document.getElementById('filtrePromotrice');
        const promotrices = [...new Set(this.visites.map(v => v.nomPromotrice))];
        
        // Garder l'option "Toutes"
        const currentValue = select.value;
        select.innerHTML = '<option value="">Toutes</option>';
        
        promotrices.forEach(promotrice => {
            const option = document.createElement('option');
            option.value = promotrice;
            option.textContent = promotrice;
            select.appendChild(option);
        });
        
        select.value = currentValue;
    }

    applyFilters() {
        this.loadHistorique();
    }

    updateStats() {
        if (this.visites.length === 0) return;

        const promotricesUniques = new Set(this.visites.map(v => v.nomPromotrice));
        const magasinsUniques = new Set(this.visites.map(v => v.nomMagasin));
        const ventesTotales = this.visites.reduce((sum, v) => sum + v.ventes, 0);
        const gadgetsTotaux = this.visites.reduce((sum, v) => 
            sum + v.stylos + v.porteCles + v.magnets + v.autres, 0);

        document.getElementById('promotricesActives').textContent = promotricesUniques.size;
        document.getElementById('magasinsVisites').textContent = magasinsUniques.size;
        document.getElementById('ventesTotales').textContent = ventesTotales;
        document.getElementById('gadgetsDistribues').textContent = gadgetsTotaux;

        this.updateChart();
    }

    updateChart() {
        const canvas = document.getElementById('ventesChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Données des 7 derniers jours
        const last7Days = Array.from({length: 7}, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - i);
            return date.toISOString().split('T')[0];
        }).reverse();

        const ventesParJour = last7Days.map(date => {
            const visitesDuJour = this.visites.filter(v => v.dateVisite === date);
            return visitesDuJour.reduce((sum, v) => sum + v.ventes, 0);
        });

        // Créer un graphique simple avec Canvas
        this.drawSimpleChart(ctx, last7Days, ventesParJour);
    }

    drawSimpleChart(ctx, labels, data) {
        const width = ctx.canvas.width;
        const height = ctx.canvas.height;
        const padding = 40;

        // Effacer le canvas
        ctx.clearRect(0, 0, width, height);

        // Dessiner les axes
        ctx.strokeStyle = '#E0E0E0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();

        // Dessiner les barres
        const barWidth = (width - 2 * padding) / labels.length;
        const maxValue = Math.max(...data, 1);

        ctx.fillStyle = '#2196F3';
        data.forEach((value, index) => {
            const barHeight = ((value / maxValue) * (height - 2 * padding));
            const x = padding + index * barWidth + barWidth * 0.1;
            const y = height - padding - barHeight;
            
            ctx.fillRect(x, y, barWidth * 0.8, barHeight);
        });

        // Dessiner les labels
        ctx.fillStyle = '#757575';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        labels.forEach((label, index) => {
            const x = padding + index * barWidth + barWidth / 2;
            const y = height - padding + 20;
            
            const date = new Date(label);
            const shortLabel = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
            
            ctx.fillText(shortLabel, x, y);
        });
    }

    setupAdminModal() {
        const modal = document.getElementById('adminModal');
        const closeBtn = modal.querySelector('.close');
        const adminBtn = document.getElementById('adminBtn');

        adminBtn.addEventListener('click', () => {
            modal.style.display = 'block';
            this.loadAdminData();
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    loadAdminData() {
        this.loadGadgetsList();
        this.loadParametres();
    }

    loadGadgetsList() {
        const container = document.getElementById('listeGadgets');
        container.innerHTML = this.gadgets.map(gadget => `
            <div class="gadget-liste-item">
                <span>${gadget}</span>
                <button class="btn btn-secondary btn-sm" onclick="app.removeGadget('${gadget}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    addGadget() {
        const input = document.getElementById('nouveauGadget');
        const nom = input.value.trim();
        
        if (!nom) {
            this.showToast('Veuillez saisir un nom de gadget', 'warning');
            return;
        }
        
        if (this.gadgets.includes(nom)) {
            this.showToast('Ce gadget existe déjà', 'warning');
            return;
        }
        
        this.gadgets.push(nom);
        this.saveData();
        this.loadGadgetsList();
        input.value = '';
        this.showToast('Gadget ajouté avec succès', 'success');
    }

    removeGadget(nom) {
        const index = this.gadgets.indexOf(nom);
        if (index > -1) {
            this.gadgets.splice(index, 1);
            this.saveData();
            this.loadGadgetsList();
            this.showToast('Gadget supprimé', 'success');
        }
    }

    loadParametres() {
        const autoSync = localStorage.getItem('autoSync') === 'true';
        const notifications = localStorage.getItem('notifications') === 'true';
        
        document.getElementById('autoSync').checked = autoSync;
        document.getElementById('notifications').checked = notifications;
    }

    saveParametres() {
        const autoSync = document.getElementById('autoSync').checked;
        const notifications = document.getElementById('notifications').checked;
        
        localStorage.setItem('autoSync', autoSync);
        localStorage.setItem('notifications', notifications);
    }

    exportData() {
        const data = {
            visites: this.visites,
            gadgets: this.gadgets,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `promotrices-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('Données exportées avec succès', 'success');
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.visites && Array.isArray(data.visites)) {
                    this.visites = data.visites;
                }
                
                if (data.gadgets && Array.isArray(data.gadgets)) {
                    this.gadgets = data.gadgets;
                }
                
                this.saveData();
                this.updateStats();
                this.loadHistorique();
                this.loadGadgetsList();
                
                this.showToast('Données importées avec succès', 'success');
            } catch (error) {
                this.showToast('Erreur lors de l\'import des données', 'error');
                console.error('Import error:', error);
            }
        };
        
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    }

    deleteVisite(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette visite ?')) {
            this.visites = this.visites.filter(v => v.id !== id);
            this.saveData();
            this.updateStats();
            this.loadHistorique();
            this.showToast('Visite supprimée', 'success');
        }
    }

    syncData() {
        // Simulation de synchronisation
        this.showToast('Synchronisation en cours...', 'warning');
        
        setTimeout(() => {
            // Ici vous pourriez ajouter la logique de synchronisation avec un serveur
            this.showToast('Données synchronisées avec succès', 'success');
        }, 2000);
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Gestion des données locales
    saveData() {
        localStorage.setItem('promotrices-visites', JSON.stringify(this.visites));
        localStorage.setItem('promotrices-gadgets', JSON.stringify(this.gadgets));
    }

    loadData() {
        try {
            const visitesData = localStorage.getItem('promotrices-visites');
            const gadgetsData = localStorage.getItem('promotrices-gadgets');
            
            if (visitesData) {
                this.visites = JSON.parse(visitesData);
            }
            
            if (gadgetsData) {
                this.gadgets = JSON.parse(gadgetsData);
            }
        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
            this.showToast('Erreur lors du chargement des données', 'error');
        }
    }
}

// Initialisation de l'application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new PromotriceApp();
});

// Gestion du mode hors ligne
window.addEventListener('online', () => {
    if (app) {
        app.showToast('Connexion rétablie', 'success');
    }
});

window.addEventListener('offline', () => {
    if (app) {
        app.showToast('Mode hors ligne activé', 'warning');
    }
});

// Service Worker pour le cache
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker enregistré:', registration);
            })
            .catch(error => {
                console.log('Erreur Service Worker:', error);
            });
    });
}
