/**
 * CONFIGURATION DE LA BOUTIQUE
 * 
 * Modifiez ces valeurs pour personnaliser votre boutique
 */

const CONFIG = {
    // Informations de la boutique
    shop: {
        name: "Boutique Style",
        description: "Votre destination pour la mode et le lifestyle"
    },
    
    // Contact
    contact: {
        phone: "+221 XX XXX XX XX",
        whatsapp: "+221 XX XXX XX XX",
        email: "contact@boutiquestyle.com",
        address: "Votre adresse ici"
    },
    
    // Réseaux sociaux
    social: {
        facebook: "#",
        instagram: "#",
        whatsapp: "https://wa.me/221XXXXXXXXX"
    },
    
    // Google Sheets
    googleSheets: {
        scriptURL: "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE"
    },
    
    // Devise
    currency: {
        code: "FCFA",
        symbol: "FCFA"
    },
    
    // Messages
    messages: {
        cartAdded: "Ajouté au panier !",
        orderSuccess: "Commande envoyée !",
        orderError: "Une erreur est survenue",
        emptyCart: "Votre panier est vide"
    }
};

// Rendre la config globale
window.CONFIG = CONFIG;

