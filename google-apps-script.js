/**
 * GOOGLE APPS SCRIPT - À COPIER DANS GOOGLE APPS SCRIPT
 * 
 * Instructions:
 * 1. Allez sur https://script.google.com
 * 2. Créez un nouveau projet
 * 3. Collez ce code
 * 4. Remplacez 'YOUR_SPREADSHEET_ID' par l'ID de votre Google Sheet
 * 5. Déployez comme application web
 * 6. Copiez l'URL de déploiement dans js/app.js (variable scriptURL)
 */

function doPost(e) {
  try {
    // ID de votre Google Sheet (trouvable dans l'URL)
    const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
    
    // Parse les données reçues
    const data = JSON.parse(e.postData.contents);
    
    // Préparer les données pour la feuille
    const row = [
      data.date || new Date().toLocaleString('fr-FR'),
      data.nom || '',
      data.telephone || '',
      data.adresse || '',
      data.produits || '',
      data.quantite || 0,
      data.total || 0,
      data.details || ''
    ];
    
    // Ajouter l'en-tête si la feuille est vide
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Date',
        'Nom',
        'Téléphone',
        'Adresse',
        'Produits',
        'Quantité',
        'Total (FCFA)',
        'Détails'
      ]);
    }
    
    // Ajouter la commande
    sheet.appendRow(row);
    
    // Retourner une réponse de succès
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Commande enregistrée avec succès'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retourner une erreur
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Fonction de test (optionnelle)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'status': 'ok',
      'message': 'Service actif'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

