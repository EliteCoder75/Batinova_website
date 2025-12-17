# 🚀 Guide de Démarrage Rapide Batinova

**Votre site web professionnel en 30 minutes !**

---

## ⚡ Configuration Express (10 minutes)

### Étape 1 : Coordonnées (2 min)

Ouvrez **tous** les fichiers .html et remplacez :

```
Rechercher : 01 23 45 67 89
Remplacer par : VOTRE_TELEPHONE

Rechercher : contact@batinovaservice.fr
Remplacer par : VOTRE_EMAIL
```

**Astuce** : Utilisez la fonction "Rechercher et remplacer dans tous les fichiers" de votre éditeur de code (VS Code : Ctrl+Shift+H).

---

### Étape 2 : EmailJS (5 min)

1. **Créez un compte gratuit** : https://www.emailjs.com/

2. **Configurez Gmail** :
   - Add New Service → Gmail
   - Connectez votre compte Gmail
   - Notez le **Service ID** (ex: `service_abc123`)

3. **Créez un template** :
   - Email Templates → Create New
   - Copiez le contenu depuis `CONFIG.md` (section EmailJS)
   - Notez le **Template ID** (ex: `template_xyz789`)

4. **Récupérez votre Public Key** :
   - Account → General → Public Key
   - Copiez-la

5. **Collez dans le code** :

**Fichier `contact.html` (ligne 19) :**
```javascript
emailjs.init("VOTRE_PUBLIC_KEY_ICI");
```

**Fichier `js/form.js` (lignes 106-107) :**
```javascript
const serviceID = 'VOTRE_SERVICE_ID';
const templateID = 'VOTRE_TEMPLATE_ID';
```

---

### Étape 3 : Pages Légales (3 min)

**Fichier `mentions-legales.html` (lignes 32-37) :**
```html
<p><strong>Forme juridique :</strong> [SARL/SAS/Auto-entrepreneur]</p>
<p><strong>Siège social :</strong> [Votre adresse complète]</p>
<p><strong>SIRET :</strong> [Votre numéro SIRET]</p>
<p><strong>RCS :</strong> [Ville + numéro]</p>
```

---

## 🧪 Test Local (5 minutes)

### Méthode 1 : Serveur Python
```bash
cd batinova-website
python -m http.server 8000
```
Ouvrez : http://localhost:8000

### Méthode 2 : VS Code Live Server
1. Installez l'extension "Live Server"
2. Clic droit sur `index.html` → "Open with Live Server"

### ✅ Vérifications
- [ ] Navigation fonctionne
- [ ] Menu mobile s'ouvre
- [ ] Formulaire se remplit
- [ ] Testez l'envoi du formulaire
- [ ] Vérifiez la réception email

---

## 🌐 Déploiement (15 minutes)

### Netlify (Le plus simple)

**Option A : Drag & Drop (30 secondes)**
1. Allez sur : https://app.netlify.com/drop
2. Glissez-déposez le dossier `batinova-website`
3. ✅ Votre site est en ligne !

**Option B : Git (pour mises à jour automatiques)**

1. **Créez un dépôt GitHub** :
```bash
cd batinova-website
git init
git add .
git commit -m "Initial commit - Site Batinova"
```

2. **Uploadez sur GitHub** :
   - Créez un nouveau repository sur github.com
   - Suivez les instructions de connexion

3. **Connectez à Netlify** :
   - New site from Git → GitHub
   - Sélectionnez votre repository
   - Deploy site

**Configuration DNS (si vous avez un domaine) :**
```
Type: A      Nom: @      Valeur: 75.2.60.5
Type: CNAME  Nom: www    Valeur: votresite.netlify.app
```

---

## 📸 Ajouter Vos Images (Optionnel)

### Réalisations

1. **Optimisez vos photos** :
   - Taille recommandée : 1200x800px
   - Poids max : 500KB par image
   - Format : JPG ou WebP

2. **Nommez clairement** :
   ```
   renovation-appartement-paris-75.jpg
   peinture-maison-moderne.jpg
   salle-bain-carrelage.jpg
   ```

3. **Placez dans** : `images/realisations/`

4. **Remplacez dans le code** :

**Fichier `realisations.html` (ligne 66 par exemple) :**

AVANT :
```html
<div class="gallery-image" style="background: linear-gradient(...);"></div>
```

APRÈS :
```html
<div class="gallery-image" style="background-image: url('images/realisations/projet-1.jpg'); background-size: cover; background-position: center;"></div>
```

**Répétez pour toutes les réalisations.**

---

## ✅ Checklist Avant Mise en Ligne

### Obligatoire
- [ ] Téléphone et email mis à jour partout
- [ ] EmailJS configuré et testé
- [ ] Pages légales complétées (SIRET, RCS, adresse)
- [ ] Formulaire de contact testé et fonctionnel

### Recommandé
- [ ] Images de réalisations ajoutées
- [ ] Favicon créé et ajouté (`assets/favicon.ico`)
- [ ] Sitemap.xml mis à jour avec votre domaine
- [ ] Zone d'intervention précisée
- [ ] Mots-clés SEO locaux ajoutés

### Optionnel
- [ ] Google Analytics configuré
- [ ] Domaine personnalisé connecté
- [ ] Site soumis à Google Search Console
- [ ] Couleurs personnalisées (`css/style.css`)

---

## 🎨 Personnalisations Rapides

### Changer les couleurs

**Fichier `css/style.css` (lignes 11-19) :**
```css
:root {
    --primary-color: #2563eb;    /* Bleu → Modifiez ici */
    --secondary-color: #10b981;  /* Vert → Modifiez ici */
    --accent-color: #f59e0b;     /* Orange → Modifiez ici */
}
```

**Palettes prêtes à l'emploi :**

**Bleu Confiance :**
```css
--primary-color: #1e40af;
--secondary-color: #64748b;
--accent-color: #fbbf24;
```

**Vert Écologique :**
```css
--primary-color: #059669;
--secondary-color: #0d9488;
--accent-color: #f59e0b;
```

### Modifier les textes

**Slogan principal** : `index.html` ligne 68
**Services** : `services.html`
**À propos** : `about.html` lignes 47-60
**Témoignages** : `index.html` section testimonials

---

## 🆘 Problèmes Fréquents

### ❌ Le formulaire ne s'envoie pas

**Causes possibles :**
1. EmailJS pas configuré → Vérifiez `CONFIG.md`
2. Pas en HTTPS → Déployez sur Netlify (HTTPS automatique)
3. IDs incorrects → Vérifiez Service ID, Template ID, Public Key

**Solution :**
- Ouvrez la console (F12)
- Regardez les erreurs rouges
- Vérifiez vos IDs EmailJS

### ❌ Images ne s'affichent pas

**Causes :**
- Chemins incorrects → Utilisez `images/photo.jpg` (pas `/images/`)
- Fichiers manquants → Vérifiez que les images existent

### ❌ Menu mobile ne fonctionne pas

**Solution :**
- Vérifiez que `js/main.js` est chargé
- Videz le cache (Ctrl+F5)
- Ouvrez la console (F12) pour voir les erreurs

---

## 📞 Ressources

**Documentation :**
- Guide complet → `README.md`
- Configuration détaillée → `CONFIG.md`
- Structure projet → `STRUCTURE.md`

**Liens utiles :**
- EmailJS : https://www.emailjs.com/docs/
- Netlify : https://docs.netlify.com/
- Optimiser images : https://tinypng.com/
- Générer favicon : https://favicon.io/
- Vérifier SEO : https://www.google.com/search?q=site:votredomaine.fr

---

## 🎯 Prochaines Étapes

Une fois le site en ligne :

1. **Soumettez à Google** :
   - Google Search Console : https://search.google.com/search-console
   - Soumettez votre sitemap.xml

2. **Configurez Google My Business** :
   - Créez votre fiche entreprise locale
   - Ajoutez photos et horaires
   - Lien vers votre site

3. **Testez la vitesse** :
   - PageSpeed Insights : https://pagespeed.web.dev/
   - Objectif : Score > 90

4. **Partagez votre site** :
   - Ajoutez-le sur vos cartes de visite
   - Partagez sur réseaux sociaux
   - Ajoutez-le dans votre signature email

---

## ⏱️ Résumé Timing

- **Configuration** : 10 minutes
- **Test local** : 5 minutes
- **Déploiement** : 15 minutes
- **Images (optionnel)** : 30 minutes

**Total : 30-60 minutes pour un site professionnel en ligne !**

---

✅ **Vous êtes prêt ! Lancez-vous !**

**Questions ?** Consultez `README.md` ou `CONFIG.md` pour plus de détails.

**Bon lancement ! 🚀**
