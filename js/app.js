// Cart Management
const CART_STORAGE_KEY = 'boutique_cart';

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem(CART_STORAGE_KEY);
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Add product to cart
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
        Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Produit non trouvé',
            confirmButtonColor: '#2d5016'
        });
        return;
    }
    
    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    updateCartCount();
    
    Swal.fire({
        icon: 'success',
        title: 'Ajouté au panier !',
        text: `${product.name} a été ajouté à votre panier`,
        confirmButtonColor: '#2d5016',
        timer: 2000,
        showConfirmButton: false
    });
}

// Remove product from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
    
    // Reload cart if on cart page
    if (document.getElementById('cartContent')) {
        loadCart();
    }
}

// Update product quantity in cart
function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
        updateCartCount();
        
        // Reload cart if on cart page
        if (document.getElementById('cartContent')) {
            loadCart();
        }
    }
}

// Get cart total
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart count
function getCartCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update cart count in navbar
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount');
    const count = getCartCount();
    cartCountElements.forEach(el => {
        if (el) {
            el.textContent = count;
            if (count === 0) {
                el.style.display = 'none';
            } else {
                el.style.display = 'flex';
            }
        }
    });
}

// Load cart on cart page
function loadCart() {
    const container = document.getElementById('cartContent');
    const emptyCart = document.getElementById('emptyCart');
    const cart = getCart();
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '';
        if (emptyCart) emptyCart.classList.remove('hidden');
        return;
    }
    
    if (emptyCart) emptyCart.classList.add('hidden');
    
    const total = getCartTotal();
    
    container.innerHTML = `
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
            <div class="space-y-4" id="cartItems">
                ${cart.map(item => `
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 border-b border-gray-200 last:border-0">
                        <img src="${item.image}" alt="${item.name}" 
                             class="w-24 h-24 object-cover rounded-lg">
                        <div class="flex-1">
                            <h3 class="font-title font-semibold text-dark mb-1">${item.name}</h3>
                            <p class="text-primary font-semibold">${formatPrice(item.price)}</p>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="flex items-center border border-gray-300 rounded-lg">
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" 
                                        class="px-3 py-2 hover:bg-gray-100">
                                    <i class="fas fa-minus text-sm"></i>
                                </button>
                                <span class="px-4 py-2 font-semibold">${item.quantity}</span>
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" 
                                        class="px-3 py-2 hover:bg-gray-100">
                                    <i class="fas fa-plus text-sm"></i>
                                </button>
                            </div>
                            <p class="font-title font-bold text-primary w-24 text-right">
                                ${formatPrice(item.price * item.quantity)}
                            </p>
                            <button onclick="removeFromCart(${item.id})" 
                                    class="text-red-500 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="mt-6 pt-6 border-t border-gray-300">
                <div class="flex justify-between items-center mb-6">
                    <span class="text-xl font-semibold text-dark">Total:</span>
                    <span class="font-title text-3xl font-bold text-primary">${formatPrice(total)}</span>
                </div>
                <a href="commande.html" class="btn-primary text-white w-full py-4 rounded-lg font-semibold text-lg text-center block">
                    <i class="fas fa-arrow-right mr-2"></i>Passer la commande
                </a>
            </div>
        </div>
    `;
}

// Load order summary on order page
function loadOrderSummary() {
    const container = document.getElementById('orderSummary');
    const totalElement = document.getElementById('orderTotal');
    const cart = getCart();
    
    if (!container) return;
    
    if (cart.length === 0) {
        window.location.href = 'boutique.html';
        return;
    }
    
    const total = getCartTotal();
    
    container.innerHTML = cart.map(item => `
        <div class="flex items-center gap-3 pb-3 border-b border-gray-200">
            <img src="${item.image}" alt="${item.name}" 
                 class="w-16 h-16 object-cover rounded">
            <div class="flex-1">
                <p class="font-semibold text-sm text-dark">${item.name}</p>
                <p class="text-xs text-gray-600">Qté: ${item.quantity} × ${formatPrice(item.price)}</p>
            </div>
        </div>
    `).join('');
    
    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }
}

// Submit order to Google Sheets
async function submitOrder() {
    const cart = getCart();
    
    if (cart.length === 0) {
        Swal.fire({
            icon: 'error',
            title: 'Panier vide',
            text: 'Votre panier est vide',
            confirmButtonColor: '#2d5016'
        });
        return;
    }
    
    const form = document.getElementById('orderForm');
    const formData = new FormData(form);
    
    const orderData = {
        date: new Date().toLocaleString('fr-FR'),
        nom: formData.get('nom'),
        telephone: formData.get('telephone'),
        adresse: formData.get('adresse') || 'Non renseignée',
        details: formData.get('details') || 'Aucun',
        produits: cart.map(item => `${item.name} (x${item.quantity})`).join(', '),
        quantite: cart.reduce((sum, item) => sum + item.quantity, 0),
        total: getCartTotal()
    };
    
    // Validate form
    if (!orderData.nom || !orderData.telephone) {
        Swal.fire({
            icon: 'error',
            title: 'Champs requis',
            text: 'Veuillez remplir tous les champs obligatoires',
            confirmButtonColor: '#2d5016'
        });
        return;
    }
    
    // Show loading
    Swal.fire({
        title: 'Envoi en cours...',
        text: 'Veuillez patienter',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });
    
    try {
        // Google Apps Script Web App URL
        // Utilise la config si disponible, sinon utilise la valeur par défaut
        const scriptURL = (window.CONFIG && window.CONFIG.googleSheets.scriptURL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') 
            ? window.CONFIG.googleSheets.scriptURL 
            : 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
        
        const response = await fetch(scriptURL, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            // Clear cart
            localStorage.removeItem(CART_STORAGE_KEY);
            updateCartCount();
            
            Swal.fire({
                icon: 'success',
                title: 'Commande envoyée !',
                html: `
                    <p>Merci pour votre commande, <strong>${orderData.nom}</strong> !</p>
                    <p class="mt-2">Nous vous contacterons bientôt au <strong>${orderData.telephone}</strong> pour confirmer votre commande.</p>
                `,
                confirmButtonColor: '#2d5016',
                confirmButtonText: 'Retour à l\'accueil'
            }).then(() => {
                window.location.href = 'index.html';
            });
        } else {
            throw new Error('Erreur lors de l\'envoi');
        }
    } catch (error) {
        console.error('Error:', error);
        Swal.fire({
            icon: 'error',
            title: 'Erreur',
            html: `
                <p>Une erreur est survenue lors de l'envoi de votre commande.</p>
                <p class="mt-2 text-sm">Veuillez nous contacter directement :</p>
                <p class="mt-1"><strong>Téléphone:</strong> +221 XX XXX XX XX</p>
                <p><strong>WhatsApp:</strong> +221 XX XXX XX XX</p>
            `,
            confirmButtonColor: '#2d5016'
        });
    }
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.loadCart = loadCart;
window.loadOrderSummary = loadOrderSummary;
window.submitOrder = submitOrder;
window.updateCartCount = updateCartCount;

