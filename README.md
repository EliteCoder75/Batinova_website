# BATINOVA - Site Web Vitrine Professionnel

Site web moderne et responsive pour **Batinova**, entreprise spécialisée en rénovation complète (peinture, électricité, plomberie, sols).

## 📋 Table des matières

- [Caractéristiques](#caractéristiques)
- [Structure du projet](#structure-du-projet)
- [Installation locale](#installation-locale)
- [Configuration](#configuration)
- [Déploiement](#déploiement)
- [Personnalisation](#personnalisation)
- [Support navigateurs](#support-navigateurs)

---

## ✨ Caractéristiques

### Design & UX
- ✅ Design moderne et professionnel
- ✅ **Mobile-first** et 100% responsive
- ✅ Animations fluides et transitions
- ✅ Navigation fixe avec menu hamburger mobile
- ✅ Bouton CTA sticky "Devis Gratuit"
- ✅ Palette de couleurs professionnelle

### Pages
- **Accueil** : Hero section, services, réalisations, témoignages
- **Services** : Détail complet de chaque prestation
- **Réalisations** : Galerie photos avec filtres dynamiques
- **À Propos** : Histoire, valeurs, expertise, certifications
- **Contact** : Formulaire de devis complet + informations
- **Pages légales** : Mentions légales, CGV, Politique de confidentialité

### Formulaire de Devis
- Validation en temps réel (JavaScript)
- Champs optimisés pour conversion :
  - Informations contact (nom, téléphone, email)
  - Localisation (code postal, ville)
  - Type de projet (menu déroulant)
  - Surface, budget, délais
  - Description détaillée (500 caractères max)
  - Upload photos (optionnel, max 3)
  - Acceptation RGPD
- Protection anti-spam (honeypot)
- Intégration **EmailJS** pour envoi automatique
- Email de confirmation au client
- Messages de validation clairs

### Performance & SEO
- ⚡ Code léger et optimisé
- 🔍 Balises meta SEO
- 📱 Core Web Vitals optimisés
- 🏷️ Schema.org markup (entreprise locale)
- 🔗 URLs sémantiques
- 📄 Structure HTML5 sémantique

---

## 📁 Structure du projet

```
batinova-website/
├── index.html                  # Page d'accueil
├── services.html               # Page Services
├── realisations.html           # Page Réalisations (galerie)
├── about.html                  # Page À Propos
├── contact.html                # Page Contact + Formulaire devis
├── mentions-legales.html       # Mentions légales
├── cgv.html                    # Conditions générales de vente
├── politique-confidentialite.html  # RGPD
├── css/
│   └── style.css              # Styles complets (responsive)
├── js/
│   ├── main.js                # Navigation, interactions
│   └── form.js                # Validation et envoi formulaire
├── images/                    # Vos images (à ajouter)
├── assets/
│   └── favicon.ico            # Favicon (à ajouter)
└── README.md                  # Ce fichier
```

---

## 🚀 Installation locale

### Prérequis
- Aucun ! Site 100% statique (HTML/CSS/JS)
- Navigateur web moderne
- (Optionnel) Serveur local pour tester

### Méthode 1 : Ouverture directe
```bash
# Ouvrez simplement index.html dans votre navigateur
```

### Méthode 2 : Serveur local (recommandé)

**Avec Python :**
```bash
cd batinova-website
python -m http.server 8000
# Ouvrir http://localhost:8000
```

**Avec Node.js (http-server) :**
```bash
npx http-server batinova-website -p 8000
# Ouvrir http://localhost:8000
```

**Avec l'extension VS Code "Live Server" :**
- Clic droit sur `index.html` > "Open with Live Server"

---

## ⚙️ Configuration

### 1. Informations de contact

Remplacez dans **tous les fichiers HTML** :
- `01 23 45 67 89` → Votre numéro de téléphone
- `contact@batinovaservice.fr` → Votre email
- Ajoutez votre adresse dans les pages légales

### 2. Configuration EmailJS (formulaire de contact)

#### Étape 1 : Créer un compte EmailJS
1. Inscrivez-vous sur [https://www.emailjs.com/](https://www.emailjs.com/) (gratuit jusqu'à 200 emails/mois)
2. Créez un nouveau **Email Service** (Gmail, Outlook, etc.)
3. Créez deux **Email Templates** :

**Template 1 : Notification Batinova (réception devis)**
```
Objet: Nouvelle demande de devis - {{type_projet}}

Bonjour,

Vous avez reçu une nouvelle demande de devis :

👤 Client : {{from_name}}
📧 Email : {{from_email}}
📞 Téléphone : {{from_phone}}
📍 Localisation : {{code_postal}} - {{ville}}

🔨 Type de projet : {{type_projet}}
📐 Surface : {{surface}} m²
💰 Budget estimé : {{budget}}
⏱️ Délais : {{delais}}

📝 Description :
{{description}}

---
Répondez rapidement au client pour maximiser vos chances de conversion !
```

**Template 2 : Confirmation client**
```
Objet: Votre demande de devis Batinova

Bonjour {{to_name}},

Merci pour votre demande de devis concernant : {{type_projet}}.

L'équipe Batinova reviendra vers vous sous 24-48h pour étudier votre projet et vous proposer une solution adaptée.

Besoin urgent ? Contactez-nous au 01 23 45 67 89

Cordialement,
L'équipe Batinova
```

#### Étape 2 : Configurer le site

1. Récupérez votre **Public Key** dans le dashboard EmailJS
2. Dans `contact.html`, ligne 17-19 :
```javascript
emailjs.init("VOTRE_PUBLIC_KEY"); // Remplacez ici
```

3. Dans `js/form.js`, ligne 106 et 109 :
```javascript
const serviceID = 'VOTRE_SERVICE_ID';        // Ex: 'service_abc123'
const templateID = 'VOTRE_TEMPLATE_ID';      // Ex: 'template_xyz789'
```

4. Ligne 128 (template confirmation) :
```javascript
const confirmationTemplateID = 'VOTRE_CONFIRMATION_TEMPLATE_ID';
```

### 3. Alternative : Formspree (plus simple)

Si vous préférez **Formspree** :

1. Créez un compte sur [https://formspree.io/](https://formspree.io/)
2. Créez un nouveau formulaire
3. Dans `js/form.js`, commentez la section EmailJS et décommentez la section Formspree (lignes 149-163)
4. Remplacez `YOUR_FORM_ID` par votre ID Formspree

### 4. Personnalisation du contenu

#### Modifier les textes
- **Slogan** : Fichier `index.html`, lignes 66-70 (hero section)
- **Services** : Fichier `services.html`, descriptions détaillées
- **À propos** : Fichier `about.html`, histoire de l'entreprise
- **Témoignages** : `index.html`, section testimonials

#### Modifier les couleurs
Dans `css/style.css`, lignes 11-19 :
```css
:root {
    --primary-color: #2563eb;      /* Bleu principal */
    --secondary-color: #10b981;    /* Vert secondaire */
    --accent-color: #f59e0b;       /* Orange accent */
    /* ... */
}
```

#### Ajouter vos images
1. Ajoutez vos photos dans le dossier `images/`
2. Remplacez les gradients CSS par vos vraies images :

**Exemple dans `index.html` (ligne 185) :**
```html
<!-- Avant (gradient temporaire) -->
<div class="realisation-image" style="background: linear-gradient(...);">

<!-- Après (votre image) -->
<div class="realisation-image" style="background-image: url('images/projet-1.jpg'); background-size: cover;">
```

---

## 🌐 Déploiement

### Option 1 : Netlify (Recommandé - Gratuit)

#### Méthode A : Drag & Drop
1. Allez sur [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Glissez-déposez le dossier `batinova-website`
3. Votre site est en ligne ! (URL : `nom-aleatoire.netlify.app`)
4. Configurez votre nom de domaine personnalisé (optionnel)

#### Méthode B : Depuis Git (recommandé pour mises à jour)
1. Créez un compte GitHub et uploadez votre code
2. Connectez votre dépôt à Netlify
3. Déploiement automatique à chaque modification

**Configuration Netlify :**
```toml
# netlify.toml (créer à la racine)
[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

### Option 2 : Vercel (Alternative gratuite)

1. Installez Vercel CLI :
```bash
npm i -g vercel
```

2. Déployez :
```bash
cd batinova-website
vercel
```

3. Suivez les instructions (compte gratuit)

### Option 3 : GitHub Pages (Gratuit)

1. Créez un dépôt GitHub `batinova-website`
2. Uploadez tous les fichiers
3. Settings > Pages > Source : "main branch"
4. Votre site sera sur `https://votre-username.github.io/batinova-website`

### Nom de domaine personnalisé

#### Acheter un domaine
- **OVH** : ~10€/an pour un `.fr`
- **Namecheap** : ~10€/an pour un `.com`
- **Google Domains** : ~12€/an

#### Configuration DNS (exemple : `batinova.fr`)

**Pour Netlify :**
```
Type: A      Nom: @      Valeur: 75.2.60.5
Type: CNAME  Nom: www    Valeur: votresite.netlify.app
```

**Pour Vercel :**
```
Type: A      Nom: @      Valeur: 76.76.21.21
Type: CNAME  Nom: www    Valeur: cname.vercel-dns.com
```

---

## 🎨 Personnalisation

### Ajouter une nouvelle page

1. Dupliquez `services.html`
2. Modifiez le contenu
3. Ajoutez le lien dans la navigation (tous les headers)
4. Mettez à jour le footer

### Modifier le formulaire

Dans `contact.html` et `js/form.js` :
- Ajoutez de nouveaux champs dans le HTML
- Ajoutez la validation correspondante dans `validators` (form.js ligne 10)
- Mettez à jour le template EmailJS

### Changer les polices

Dans le `<head>` de vos HTML :
```html
<!-- Exemple : Utiliser Montserrat au lieu de Poppins -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap" rel="stylesheet">
```

Puis dans `css/style.css` :
```css
--font-heading: 'Montserrat', sans-serif;
```

---

## 📱 Support navigateurs

| Navigateur | Version minimale |
|-----------|------------------|
| Chrome    | 90+             |
| Firefox   | 88+             |
| Safari    | 14+             |
| Edge      | 90+             |
| Opera     | 76+             |

Compatibilité mobile : iOS 13+, Android 9+

---

## 📊 SEO & Analytics

### Google Analytics (optionnel)

Ajoutez avant `</head>` dans tous les fichiers HTML :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Google Search Console

1. Déployez votre site
2. Ajoutez-le à [Google Search Console](https://search.google.com/search-console)
3. Soumettez votre sitemap (créez `sitemap.xml` ou utilisez un générateur en ligne)

### Optimisation SEO

- ✅ Balises meta déjà configurées
- ✅ Structure H1-H6 respectée
- ✅ Alt sur les images (à compléter quand vous ajoutez vos photos)
- ✅ Schema.org markup (entreprise locale)
- ⚠️ **À faire** : Ajoutez vos mots-clés locaux (ville, région)

**Exemple dans `index.html` ligne 6 :**
```html
<meta name="keywords" content="rénovation Paris, peintre Paris 15, électricien Paris, plombier Paris">
```

---

## 🛠️ Maintenance

### Modifier les coordonnées

Fichiers à mettre à jour :
- Tous les fichiers HTML (header + footer)
- `mentions-legales.html`
- `politique-confidentialite.html`

### Ajouter des réalisations

1. Ajoutez vos photos dans `images/realisations/`
2. Modifiez `realisations.html` (ligne 65+)
3. Exemple de structure :
```html
<div class="gallery-item" data-category="peinture">
    <div class="gallery-image" style="background-image: url('images/realisations/projet-1.jpg'); background-size: cover;">
        <div class="gallery-overlay">
            <span class="gallery-tag">Peinture</span>
        </div>
    </div>
    <div class="gallery-content">
        <h3 class="gallery-title">Titre du projet</h3>
        <p class="gallery-description">Description</p>
        <div class="gallery-meta">
            <span>75m²</span>
            <span>Paris 15e</span>
            <span>2 semaines</span>
        </div>
    </div>
</div>
```

---

## 🆘 Support & Contact

### Problèmes courants

**Le formulaire ne s'envoie pas :**
- Vérifiez que vous avez bien configuré EmailJS (clés API)
- Ouvrez la console du navigateur (F12) pour voir les erreurs
- Vérifiez que vous êtes bien en HTTPS (requis par EmailJS)

**Le menu mobile ne fonctionne pas :**
- Vérifiez que `js/main.js` est bien chargé
- Vérifiez qu'il n'y a pas d'erreur JavaScript (console F12)

**Les images ne s'affichent pas :**
- Vérifiez les chemins d'accès (relatifs vs absolus)
- Sur Netlify/Vercel, utilisez des chemins relatifs : `images/photo.jpg`

---

## 📝 Checklist avant mise en ligne

- [ ] Remplacer toutes les coordonnées (téléphone, email, adresse)
- [ ] Configurer EmailJS ou Formspree
- [ ] Ajouter vos vraies images (réalisations, logo)
- [ ] Compléter les pages légales (SIRET, RCS, adresse)
- [ ] Tester le formulaire de contact
- [ ] Vérifier la responsive sur mobile
- [ ] Tester tous les liens de navigation
- [ ] Ajouter un favicon.ico
- [ ] Configurer Google Analytics (optionnel)
- [ ] Soumettre à Google Search Console
- [ ] Configurer le nom de domaine personnalisé

---

## 📜 Licence

© 2024 Batinova. Tous droits réservés.

Ce site a été développé pour un usage commercial par Batinova.

---

## 🎯 Prochaines étapes (améliorations possibles)

- [ ] Ajouter un blog pour le référencement local
- [ ] Intégrer Google Maps avec zone d'intervention
- [ ] Ajouter des avis Google automatiques (API)
- [ ] Mettre en place un chatbot simple (Tawk.to gratuit)
- [ ] Optimiser les images (WebP, lazy loading)
- [ ] Créer un espace client sécurisé
- [ ] Ajouter des vidéos de réalisations

---

**Besoin d'aide ?**
Consultez la documentation en ligne ou contactez votre développeur web.

**Bon déploiement ! 🚀**
