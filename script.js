// Animation au défilement
function revealOnScroll() {
    const elements = document.querySelectorAll('.anim-gauche, .anim-droite, .anim-haut, .anim-gauche-delay, .anim-gauche-delay-2, .anim-gauche-delay-3');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
}

// Gestion du menu hamburger
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Fermer le menu lorsqu'on clique sur un lien
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Gestion du formulaire de contact
const contactForm = document.getElementById('form-contact');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupération des valeurs
        const nom = document.getElementById('nom').value;
        const email = document.getElementById('email').value;
        const sujet = document.getElementById('sujet').value;
        const message = document.getElementById('message').value;
        
        // Validation simple
        if (!nom || !email || !sujet || !message) {
            alert('Veuillez remplir tous les champs du formulaire.');
            return;
        }
        
        // Simulation d'envoi
        alert(`Merci ${nom} ! Votre message a été envoyé. Je vous répondrai à ${email} dès que possible.`);
        
        // Réinitialisation du formulaire
        contactForm.reset();
    });
}

// Génération des projets TP avec images
function genererProjetsTP() {
    const tpContainer = document.getElementById('liste-tp');
    if (!tpContainer) return;
    
    const projetsTP = [
        { 
            nom: "RapportAdminWS2K19-2024.pdf", 
            description: "Gestion des services et rôles sous Windows Server",
            image: "systemes.png",
            alt: "Administration Windows Server",
            categorie: "systeme"
        },
        { 
            nom: "Rapport-services-reseaux-DNS.pdf", 
            description: "Configuration et sécurisation du service DNS",
            image: "reseaux.png",
            alt: "Configuration DNS",
            categorie: "reseaux"
        },
        { 
            nom: "ADCS-TP-Securite-2024.pdf", 
            description: "Déploiement et gestion des certificats avec ADCS",
            image: "securite.png",
            alt: "Certificats ADCS",
            categorie: "securite"
        },
        { 
            nom: "Rapport-TP-SEC-Pfsense-2025-SRT3.pdf", 
            description: "Filtrage et protection réseau via pare-feu pfSense",
            image: "securite.png",
            alt: "Pare-feu pfSense",
            categorie: "securite"
        },
        { 
            nom: "Rpport TP3Securite-Crypto-2024.pdf", 
            description: "Bases de la cryptographie appliquée à la sécurité",
            image: "securite.png",
            alt: "Cryptographie",
            categorie: "securite"
        },
        { 
            nom: "Securite_ACL.pdf", 
            description: "Contrôle du trafic réseau avec ACL",
            image: "reseaux.png",
            alt: "ACL Réseau",
            categorie: "reseaux"
        },
        { 
            nom: "Serveur-Apache-SSL-2024.pdf", 
            description: "Déploiement d'un serveur web sécurisé avec SSL/TLS",
            image: "systemes.png",
            alt: "Apache SSL",
            categorie: "systeme"
        }
    ];
    
    let html = '';
    projetsTP.forEach((projet) => {
        // Construire le chemin correct de l'image
        const imagePath = `assets/img/tp/${projet.image}`;
        
        html += `
            <div class="projet-item" data-categorie="${projet.categorie}">
                <div class="projet-image">
                    <img src="${imagePath}" alt="${projet.alt}" onerror="this.onerror=null; this.src='assets/img/default-tp.jpg';">
                </div>
                <div class="projet-content">
                    <h4>${projet.nom.replace('.pdf', '')}</h4>
                    <p>${projet.description}</p>
                    <div class="projet-actions">
                        <button class="btn-preview" data-pdf="assets/pdf/tp/${projet.nom}">
                            <i class="fas fa-eye"></i> Visualiser
                        </button>
                        <a href="assets/pdf/tp/${projet.nom}" class="btn-projet" download>
                            <i class="fas fa-file-pdf"></i> Télécharger
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
    
    tpContainer.innerHTML = html;
    
    // Ajouter les événements de visualisation
    document.querySelectorAll('.btn-preview').forEach(button => {
        button.addEventListener('click', function() {
            const pdfPath = this.getAttribute('data-pdf');
            ouvrirPDFModal(pdfPath);
        });
    });
}

// Gestion du modal PDF
const pdfModal = document.getElementById('pdf-modal');
const closeModal = document.querySelector('.close-modal');
const pdfViewer = document.getElementById('pdf-viewer');
const downloadPdf = document.getElementById('download-pdf');

function ouvrirPDFModal(pdfPath) {
    // Afficher le modal
    pdfModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Attendre un peu pour l'animation
    setTimeout(() => {
        pdfModal.classList.add('active');
        pdfViewer.src = pdfPath;
        downloadPdf.href = pdfPath;
        downloadPdf.download = pdfPath.split('/').pop();
    }, 10);
}

function fermerPDFModal() {
    pdfModal.classList.remove('active');
    setTimeout(() => {
        pdfModal.style.display = 'none';
        pdfViewer.src = '';
        document.body.style.overflow = 'auto';
    }, 300);
}

if (closeModal) {
    closeModal.addEventListener('click', fermerPDFModal);
}

if (pdfModal) {
    pdfModal.addEventListener('click', function(e) {
        if (e.target === pdfModal) {
            fermerPDFModal();
        }
    });
}

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Ne pas appliquer aux liens avec download
        if (this.hasAttribute('download')) return;
        
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Changement de style de la navbar au défilement
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('back-to-top');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        if (backToTop) {
            backToTop.classList.add('visible');
        }
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        if (backToTop) {
            backToTop.classList.remove('visible');
        }
    }
});

// Gestion du thème sombre/clair
const themeToggle = document.getElementById('theme-toggle');

function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-mode');
    
    if (isDark) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.title = 'Passer en mode sombre';
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.title = 'Passer en mode clair';
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Bouton retour en haut
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Générer les projets TP
    genererProjetsTP();
    
    // Activer les animations au chargement
    revealOnScroll();
    
    // Activer les animations au défilement
    window.addEventListener('scroll', revealOnScroll);
    
    // Charger le thème sauvegardé
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.title = 'Passer en mode clair';
        }
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.title = 'Passer en mode sombre';
        }
    }
    
    // Vérifier si les images TP existent
    verifierImagesTP();
    
    // Afficher un message de bienvenue dans la console
    console.log('Portfolio de Seckou DIAO chargé avec succès !');
    console.log('Bienvenue sur mon portfolio professionnel.');
});

// Vérifier si les images TP existent
function verifierImagesTP() {
    const imagesManquantes = [];
    const imagesNeeded = ['reseaux.png', 'securite.png', 'systemes.png'];
    
    imagesNeeded.forEach(img => {
        const imgTest = new Image();
        imgTest.onerror = function() {
            console.warn(`Image manquante: assets/img/tp/${img}`);
            imagesManquantes.push(img);
        };
        imgTest.src = `assets/img/tp/${img}`;
    });
    
    if (imagesManquantes.length > 0) {
        console.log('Images manquantes détectées. Création d\'images par défaut...');
        creerImagesParDefaut();
    }
}

// Créer des images par défaut si elles manquent
function creerImagesParDefaut() {
    // Cette fonction pourrait créer des images de remplacement
    // Pour l'instant, on se contente d'un message
    console.log('Pour de meilleurs résultats, assurez-vous d\'avoir:');
    console.log('1. reseaux.png dans assets/img/tp/');
    console.log('2. securite.png dans assets/img/tp/');
    console.log('3. systeme.png dans assets/img/tp/');
}

// Fermer le modal avec la touche Échap
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && pdfModal && pdfModal.classList.contains('active')) {
        fermerPDFModal();
    }
});

// Amélioration: Filtre par catégorie pour les projets
function creerFiltresProjets() {
    const container = document.querySelector('.liste-projets');
    if (!container) return;
    
    const filtresHTML = `
        <div class="filtres-projets">
            <button class="filtre-btn active" data-categorie="tous">Tous</button>
            <button class="filtre-btn" data-categorie="reseaux">Réseaux</button>
            <button class="filtre-btn" data-categorie="securite">Sécurité</button>
            <button class="filtre-btn" data-categorie="systeme">Systèmes</button>
        </div>
    `;
    
    container.insertAdjacentHTML('beforebegin', filtresHTML);
    
    // Ajouter les événements aux boutons de filtre
    document.querySelectorAll('.filtre-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const categorie = this.getAttribute('data-categorie');
            
            // Mettre à jour les boutons actifs
            document.querySelectorAll('.filtre-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrer les projets
            document.querySelectorAll('.projet-item').forEach(projet => {
                if (categorie === 'tous' || projet.getAttribute('data-categorie') === categorie) {
                    projet.style.display = 'block';
                } else {
                    projet.style.display = 'none';
                }
            });
        });
    });
}
// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Générer les projets TP
    genererProjetsTP();
    
    // Activer les animations au chargement
    revealOnScroll();
    
    // Activer les animations au défilement
    window.addEventListener('scroll', revealOnScroll);
    
    // Charger le thème sauvegardé
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.title = 'Passer en mode clair';
        }
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.title = 'Passer en mode sombre';
        }
    }
    
    // Vérifier si les images TP existent
    verifierImagesTP();
    
    // Afficher un message de bienvenue dans la console
    console.log('Portfolio de Seckou DIAO chargé avec succès !');
    console.log('Certification NVIDIA: Fundamentals of Deep Learning (novembre 2025)');
});

// Ajouter le CSS pour les filtres
function ajouterCSSFiltres() {
    const style = document.createElement('style');
    style.textContent = `
        .filtres-projets {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }
        
        .filtre-btn {
            padding: 0.5rem 1.5rem;
            background-color: var(--couleur-fond);
            color: var(--couleur-texte);
            border: 1px solid var(--couleur-border);
            border-radius: 20px;
            cursor: pointer;
            transition: var(--transition-rapide);
            font-weight: 500;
        }
        
        .filtre-btn:hover {
            background-color: var(--couleur-secondaire);
            color: var(--couleur-blanche);
            transform: translateY(-2px);
        }
        
        .filtre-btn.active {
            background-color: var(--couleur-secondaire);
            color: var(--couleur-blanche);
            border-color: var(--couleur-secondaire);
        }
    `;
    document.head.appendChild(style);
}

// Ajouter les filtres après le chargement
setTimeout(() => {
    creerFiltresProjets();
    ajouterCSSFiltres();
}, 100);