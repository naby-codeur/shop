# 🚀 Guide de Démarrage Rapide

## Étapes pour mettre en ligne votre boutique

### 1️⃣ Configuration Google Sheets (5 minutes)

1. **Créer le Google Sheet**
   - Allez sur https://sheets.google.com
   - Créez un nouveau tableur nommé "Commandes Boutique"
   - Copiez l'ID depuis l'URL (la partie entre `/d/` et `/edit`)

2. **Créer le Google Apps Script**
   - Allez sur https://script.google.com
   - Nouveau projet → Collez le code de `google-apps-script.js`
   - Remplacez `YOUR_SPREADSHEET_ID` par votre ID
   - Enregistrez le projet

3. **Déployer l'application web**
   - Cliquez sur "Déployer" > "Nouvelle version"
   - Type : Application web
   - Exécuter en tant que : Moi
   - Accès : Tous les utilisateurs
   - Cliquez "Déployer"
   - **Copiez l'URL de déploiement**

4. **Intégrer l'URL dans le site**
   - Ouvrez `js/app.js`
   - Ligne ~150 : Remplacez `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` par votre URL

### 2️⃣ Personnaliser les produits (10 minutes)

Ouvrez `js/products.js` et modifiez le tableau `products` :

```javascript
{
    id: 1,
    name: "Votre produit",
    category: "habillements", // ou chaussures, accessoires, tissus, corporels
    price: 15000, // Prix en FCFA
    image: "https://votre-image.jpg",
    description: "Description du produit",
    popular: true // Produit mis en avant
}
```

### 3️⃣ Personnaliser les informations (5 minutes)

- **Contact** : Modifiez `contact.html` (téléphone, email, WhatsApp)
- **Réseaux sociaux** : Modifiez les liens dans tous les fichiers HTML
- **Nom de la boutique** : Remplacez "Boutique Style" dans les fichiers HTML

### 4️⃣ Ajouter vos images

Remplacez les URLs d'images dans `js/products.js` par :
- Vos propres images (hébergées sur votre serveur/CDN)
- Ou utilisez des services comme Unsplash, Imgur, etc.

### 5️⃣ Tester localement

1. Ouvrez `index.html` dans votre navigateur
2. Testez toutes les fonctionnalités :
   - Navigation
   - Ajout au panier
   - Passage de commande
   - Vérifiez que la commande arrive dans Google Sheets

### 6️⃣ Déployer en ligne

**Option Netlify (Recommandé) :**
1. Allez sur https://netlify.com
2. Créez un compte
3. Glissez-déposez votre dossier
4. C'est en ligne ! 🎉

**Option Vercel :**
1. Allez sur https://vercel.com
2. Importez votre projet
3. Déployez

**Option GitHub Pages :**
1. Créez un repository GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans les paramètres

## ✅ Checklist de vérification

- [ ] Google Sheets créé et configuré
- [ ] Google Apps Script déployé
- [ ] URL du script intégrée dans `js/app.js`
- [ ] Produits personnalisés dans `js/products.js`
- [ ] Informations de contact mises à jour
- [ ] Images des produits ajoutées
- [ ] Test local effectué
- [ ] Site déployé en ligne

## 🆘 Problèmes courants

### Les commandes ne s'enregistrent pas
- Vérifiez que l'URL Google Apps Script est correcte
- Vérifiez que le script est bien déployé
- Ouvrez la console du navigateur (F12) pour voir les erreurs

### Les images ne s'affichent pas
- Vérifiez que les URLs d'images sont correctes
- Assurez-vous que les images sont accessibles publiquement

### Le panier ne fonctionne pas
- Vérifiez que les fichiers JavaScript sont bien chargés
- Ouvrez la console du navigateur pour voir les erreurs

## 📞 Besoin d'aide ?

Consultez le `README.md` pour plus de détails.

---

**Bon courage ! 🛍️✨**

