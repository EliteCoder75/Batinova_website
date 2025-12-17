# Guide de Configuration Batinova

Ce document vous guide pas à pas pour configurer votre site web Batinova.

## 🔧 Configuration Rapide (15 minutes)

### 1. Informations de Contact

Remplacez les informations de contact dans **TOUS** les fichiers HTML :

**Rechercher et remplacer globalement :**
- `01 23 45 67 89` → **Votre numéro de téléphone**
- `contact@batinovaservice.fr` → **Votre email**

**Fichiers concernés :**
- index.html
- services.html
- realisations.html
- about.html
- contact.html
- mentions-legales.html
- cgv.html
- politique-confidentialite.html

---

### 2. Configuration EmailJS (Formulaire de Contact)

#### A. Créer votre compte EmailJS

1. **Inscription** : [https://www.emailjs.com/](https://www.emailjs.com/)
   - Plan gratuit : 200 emails/mois (largement suffisant au début)

2. **Ajouter un Email Service** :
   - Cliquez sur "Add New Service"
   - Choisissez votre fournisseur email (Gmail recommandé)
   - Connectez votre compte Gmail
   - Notez le **Service ID** (ex: `service_abc1234`)

3. **Créer le Template "Notification Batinova"** :
   - Cliquez sur "Email Templates" > "Create New Template"
   - **Template ID** : `template_batinova_notification` (notez-le)
   - **Nom** : "Nouvelle demande de devis Batinova"

**Contenu du template :**

**Subject :**
```
Nouvelle demande de devis - {{type_projet}}
```

**Body (HTML ou Text) :**
```html
<h2>Nouvelle demande de devis</h2>

<p><strong>Informations client :</strong></p>
<ul>
  <li>👤 Nom : {{from_name}}</li>
  <li>📧 Email : {{from_email}}</li>
  <li>📞 Téléphone : {{from_phone}}</li>
  <li>📍 Localisation : {{code_postal}} - {{ville}}</li>
</ul>

<p><strong>Détails du projet :</strong></p>
<ul>
  <li>🔨 Type : {{type_projet}}</li>
  <li>📐 Surface : {{surface}} m²</li>
  <li>💰 Budget : {{budget}}</li>
  <li>⏱️ Délais : {{delais}}</li>
</ul>

<p><strong>Description :</strong></p>
<p>{{description}}</p>

<hr>
<p style="color: #666; font-size: 12px;">
  Email envoyé automatiquement depuis batinova-website
</p>
```

**To Email :**
```
{{to_email}}
```

4. **Créer le Template "Confirmation Client"** (optionnel mais recommandé) :
   - **Template ID** : `template_batinova_confirmation` (notez-le)
   - **Nom** : "Confirmation demande de devis"

**Subject :**
```
Votre demande de devis Batinova
```

**Body :**
```html
<h2>Bonjour {{to_name}},</h2>

<p>Merci pour votre demande de devis concernant : <strong>{{type_projet}}</strong>.</p>

<p>L'équipe Batinova reviendra vers vous sous <strong>24-48h</strong> pour étudier votre projet et vous proposer une solution adaptée à vos besoins.</p>

<p><strong>Besoin urgent ?</strong><br>
Contactez-nous directement au <strong>01 23 45 67 89</strong></p>

<p>Cordialement,<br>
<strong>L'équipe Batinova</strong></p>

<hr>
<p style="color: #999; font-size: 11px;">
  Cet email a été envoyé automatiquement, merci de ne pas y répondre.<br>
  Pour toute question : contact@batinovaservice.fr
</p>
```

**To Email :**
```
{{to_email}}
```

5. **Récupérer votre Public Key** :
   - Dans le dashboard EmailJS, allez dans "Account" > "General"
   - Copiez votre **Public Key** (ex: `abcXYZ123456789`)

#### B. Intégrer les clés dans votre site

**Fichier 1 : `contact.html`**

Ligne 17-19, remplacez :
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```

Par :
```javascript
emailjs.init("abcXYZ123456789"); // Votre Public Key
```

**Fichier 2 : `js/form.js`**

Lignes 106-109, remplacez :
```javascript
const serviceID = 'YOUR_SERVICE_ID';
const templateID = 'YOUR_TEMPLATE_ID';
```

Par :
```javascript
const serviceID = 'service_abc1234'; // Votre Service ID
const templateID = 'template_batinova_notification'; // Votre Template ID
```

Ligne 128, remplacez (si vous avez créé le template de confirmation) :
```javascript
const confirmationTemplateID = 'YOUR_CONFIRMATION_TEMPLATE_ID';
```

Par :
```javascript
const confirmationTemplateID = 'template_batinova_confirmation';
```

#### C. Tester le formulaire

1. Ouvrez `contact.html` dans votre navigateur
2. Remplissez le formulaire avec des données de test
3. Cliquez sur "Envoyer ma Demande de Devis"
4. Vérifiez :
   - ✅ Message de succès affiché
   - ✅ Email reçu sur contact@batinovaservice.fr
   - ✅ Email de confirmation reçu par le client (si configuré)

**En cas de problème :**
- Ouvrez la console du navigateur (F12)
- Vérifiez les erreurs JavaScript
- Vérifiez que vous êtes bien en HTTPS (requis par EmailJS)

---

### 3. Pages Légales

Complétez les informations manquantes dans :

**`mentions-legales.html` (ligne 31-38) :**
```html
<p><strong>Forme juridique :</strong> SARL / SAS / Auto-entrepreneur</p>
<p><strong>Capital social :</strong> 10 000€ (si applicable)</p>
<p><strong>Siège social :</strong> 123 Rue Example, 75001 Paris</p>
<p><strong>SIRET :</strong> 123 456 789 00012</p>
<p><strong>RCS :</strong> Paris B 123 456 789</p>
<p><strong>TVA intracommunautaire :</strong> FR12345678901</p>
```

**`mentions-legales.html` (ligne 41) :**
```html
<p>Directeur de la publication : M./Mme [Votre Nom]</p>
```

---

### 4. Ajouter Vos Images

#### Logo / Favicon
1. Créez votre logo
2. Générez un favicon : [https://favicon.io/](https://favicon.io/)
3. Placez `favicon.ico` dans le dossier `assets/`

#### Photos de Réalisations
1. Optimisez vos photos (max 500KB par image)
2. Nommez-les clairement : `renovation-appartement-paris-75.jpg`
3. Placez-les dans `images/realisations/`

**Remplacer les gradients temporaires :**

Dans `index.html` (ligne 185), `realisations.html` (lignes 65+) :
```html
<!-- AVANT -->
<div class="realisation-image" style="background: linear-gradient(...);"></div>

<!-- APRÈS -->
<div class="realisation-image" style="background-image: url('images/realisations/projet-1.jpg'); background-size: cover; background-position: center;"></div>
```

---

### 5. Personnalisation des Couleurs

Dans `css/style.css` (lignes 11-19), modifiez :

```css
:root {
    --primary-color: #2563eb;      /* Bleu principal - Boutons, liens */
    --secondary-color: #10b981;    /* Vert secondaire */
    --accent-color: #f59e0b;       /* Orange accent - Highlights */
}
```

**Exemples de palettes :**

**Palette "Confiance" (Bleu/Gris) :**
```css
--primary-color: #1e40af;
--secondary-color: #64748b;
--accent-color: #fbbf24;
```

**Palette "Éco" (Vert/Bois) :**
```css
--primary-color: #059669;
--secondary-color: #0d9488;
--accent-color: #f59e0b;
```

---

### 6. Zone d'Intervention

Modifiez les textes pour indiquer votre zone géographique :

**`index.html` :**
- Hero subtitle : "Île-de-France et régions limitrophes"
- Section métadonnées SEO

**`contact.html` :**
- Zone d'intervention

**Optimisation SEO local :**

Dans `index.html`, ligne 6 :
```html
<meta name="keywords" content="rénovation Paris, peintre Paris 15, électricien Paris, plombier Paris, carreleur Île-de-France">
```

Remplacez par vos villes/départements cibles.

---

## 📤 Déploiement

### Option 1 : Netlify (Recommandé)

1. **Créez un compte** : [https://app.netlify.com/signup](https://app.netlify.com/signup)

2. **Méthode Drag & Drop** (la plus simple) :
   - Allez sur [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Glissez-déposez le dossier `batinova-website`
   - Votre site est en ligne en 30 secondes !

3. **Configurez votre domaine** :
   - Site settings > Domain management
   - Add custom domain > `batinova.fr`
   - Suivez les instructions DNS

**Certificat SSL gratuit inclus automatiquement (HTTPS) ✅**

### Option 2 : Vercel

1. Installez Vercel CLI :
```bash
npm install -g vercel
```

2. Déployez :
```bash
cd batinova-website
vercel
```

3. Suivez les instructions (login, configuration)

---

## ✅ Checklist Finale

Avant de mettre votre site en ligne, vérifiez :

- [ ] Toutes les coordonnées sont à jour (téléphone, email, adresse)
- [ ] EmailJS est configuré et testé
- [ ] Les pages légales sont complètes (SIRET, RCS, adresse)
- [ ] Les vraies images remplacent les gradients temporaires
- [ ] Le favicon est en place
- [ ] Tous les liens fonctionnent
- [ ] Le formulaire de contact fonctionne
- [ ] Le site est responsive (testez sur mobile)
- [ ] La zone d'intervention est précisée
- [ ] Les mots-clés SEO locaux sont ajoutés

---

## 🆘 Problèmes Courants

### Le formulaire ne fonctionne pas
**Symptôme :** Erreur lors de l'envoi

**Solutions :**
1. Vérifiez que vous êtes en HTTPS (pas `file://`)
2. Ouvrez la console (F12) et regardez les erreurs
3. Vérifiez vos IDs EmailJS (Service ID, Template ID, Public Key)
4. Testez avec un serveur local (voir README)

### Les images ne s'affichent pas
**Symptôme :** Images cassées

**Solutions :**
1. Vérifiez les chemins : `images/photo.jpg` (pas `/images/photo.jpg`)
2. Vérifiez que les fichiers existent bien
3. Vérifiez les noms de fichiers (sensibles à la casse)

### Le menu mobile ne s'ouvre pas
**Symptôme :** Clic sur hamburger sans effet

**Solutions :**
1. Vérifiez que `js/main.js` est bien chargé
2. Ouvrez la console (F12) pour voir les erreurs
3. Videz le cache du navigateur (Ctrl+F5)

---

## 📞 Support

**Documentation complète :** Voir `README.md`

**EmailJS Help :** [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)

**Netlify Docs :** [https://docs.netlify.com/](https://docs.netlify.com/)

---

**Bon déploiement ! 🎉**
