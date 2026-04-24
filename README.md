# Boutique Style - Site Web E-commerce

Site web moderne et stylé pour une boutique de mode et lifestyle avec système de commande en ligne.

## 🎨 Caractéristiques

- **Design moderne et fun** : Interface élégante et tendance
- **Responsive mobile-first** : Optimisé pour tous les appareils
- **Système de panier** : Gestion du panier avec LocalStorage
- **Intégration Google Sheets** : Commandes enregistrées automatiquement
- **Animations fluides** : Animations au scroll avec AOS.js
- **Aucun backend complexe** : Solution simple et efficace

## 📁 Structure du projet

```
shop/
├── index.html          # Page d'accueil
├── boutique.html       # Catalogue produits
├── produit.html        # Détail produit
├── panier.html         # Panier d'achat
├── commande.html       # Formulaire de commande
├── about.html          # À propos
├── contact.html        # Contact
├── js/
│   ├── app.js         # Logique panier et commandes
│   └── products.js    # Gestion des produits
├── google-apps-script.js  # Script Google Sheets
└── README.md          # Documentation
```

## 🚀 Installation

### 1. Télécharger les fichiers

Tous les fichiers sont déjà prêts à l'emploi. Aucune installation de dépendances n'est nécessaire.

### 2. Configurer Google Sheets

#### Étape 1 : Créer un Google Sheet

1. Allez sur [Google Sheets](https://sheets.google.com)
2. Créez un nouveau tableur
3. Nommez-le "Commandes Boutique"
4. Copiez l'ID du tableur depuis l'URL :
   ```
   https://docs.google.com/spreadsheets/d/VOTRE_ID_ICI/edit
   ```

#### Étape 2 : Créer le Google Apps Script

1. Allez sur [Google Apps Script](https://script.google.com)
2. Créez un nouveau projet
3. Collez le contenu du fichier `google-apps-script.js`
4. Remplacez `YOUR_SPREADSHEET_ID` par l'ID de votre tableur
5. Enregistrez le projet (nommez-le "Boutique Orders")

#### Étape 3 : Déployer l'application web

1. Cliquez sur "Déployer" > "Nouvelle version"
2. Choisissez "Application web"
3. Configurez :
   - **Description** : Version 1
   - **Exécuter en tant que** : Moi
   - **Accès** : Tous les utilisateurs
4. Cliquez sur "Déployer"
5. **Copiez l'URL de déploiement**

#### Étape 4 : Intégrer l'URL dans le site

1. Ouvrez `js/app.js`
2. Trouvez la ligne :
   ```javascript
   const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Remplacez par votre URL de déploiement

### 3. Personnaliser les produits

Ouvrez `js/products.js` et modifiez le tableau `products` avec vos propres produits :

```javascript
const products = [
    {
        id: 1,
        name: "Nom du produit",
        category: "habillements", // ou chaussures, accessoires, tissus, corporels
        price: 15000, // Prix en FCFA
        image: "URL_DE_L_IMAGE",
        description: "Description du produit",
        popular: true // ou false
    },
    // ... autres produits
];
```

### 4. Personnaliser les informations de contact

Modifiez les informations dans `contact.html` :
- Numéro de téléphone
- WhatsApp
- Email
- Réseaux sociaux

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans les fichiers HTML dans la section `<style>` :

```css
:root {
    --color-primary: #2d5016;    /* Vert foncé */
    --color-accent: #ff6b35;     /* Orange */
    --color-nude: #f5e6d3;       /* Beige */
    --color-beige: #e8dcc6;      /* Beige clair */
    --color-dark: #1a1a1a;       /* Noir */
}
```

### Typographie

Les polices sont chargées depuis Google Fonts :
- **Titres** : Poppins / Montserrat
- **Texte** : Inter / Roboto

## 📱 Fonctionnalités

### Pages

- **Accueil** : Hero section, catégories, produits populaires
- **Boutique** : Catalogue complet avec filtres et recherche
- **Détail produit** : Fiche produit complète
- **Panier** : Gestion du panier (ajout, suppression, quantité)
- **Commande** : Formulaire de commande avec envoi vers Google Sheets
- **À propos** : Présentation de la boutique
- **Contact** : Informations de contact et formulaire

### Panier

- Ajout de produits
- Modification des quantités
- Suppression de produits
- Calcul automatique du total
- Stockage local (LocalStorage)

### Commandes

- Formulaire client (nom, téléphone, adresse)
- Envoi automatique vers Google Sheets
- Confirmation visuelle avec SweetAlert2

## 🔧 Technologies utilisées

- **HTML5** : Structure
- **CSS3** : Styles
- **Tailwind CSS** : Framework CSS (CDN)
- **JavaScript** : Logique métier
- **AOS.js** : Animations au scroll
- **Swiper.js** : Sliders (préparé pour usage futur)
- **Font Awesome** : Icônes
- **SweetAlert2** : Alertes stylées
- **Google Apps Script** : Backend pour Google Sheets

## 📦 Déploiement

### Option 1 : Netlify (Recommandé)

1. Créez un compte sur [Netlify](https://netlify.com)
2. Glissez-déposez le dossier du projet
3. Votre site est en ligne !

### Option 2 : Vercel

1. Créez un compte sur [Vercel](https://vercel.com)
2. Importez le projet
3. Déployez

### Option 3 : GitHub Pages

1. Créez un repository GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans les paramètres

## 🛠️ Maintenance

### Ajouter des produits

Modifiez le tableau `products` dans `js/products.js`

### Modifier les catégories

Les catégories disponibles sont :
- `habillements`
- `chaussures`
- `accessoires`
- `tissus`
- `corporels`

### Voir les commandes

Les commandes sont automatiquement enregistrées dans votre Google Sheet avec les colonnes :
- Date
- Nom
- Téléphone
- Adresse
- Produits
- Quantité
- Total (FCFA)
- Détails

## 🔒 Sécurité

- Validation des formulaires côté client
- Protection basique du script Google (limitation du spam)
- Pas de données sensibles stockées

## 📝 Notes importantes

- **Pas de paiement en ligne** : Les clients sont contactés pour le paiement
- **Images** : Utilisez des URLs d'images (Unsplash, votre CDN, etc.)
- **Google Sheets** : Limitez l'accès à votre tableur
- **Mobile-first** : Le site est optimisé pour mobile

## 🎯 Évolutions futures possibles

- Intégration WhatsApp automatique
- Paiement mobile (Wave, Orange Money)
- Dashboard admin
- Migration vers Next.js
- Authentification client
- Système de notifications

## 📞 Support

Pour toute question ou problème :
- Vérifiez la configuration Google Apps Script
- Vérifiez que l'URL du script est correcte
- Vérifiez la console du navigateur pour les erreurs

## 📄 Licence

Ce projet est libre d'utilisation pour votre boutique.

---

**Bon courage avec votre boutique ! 🛍️✨**

