// Products Data
const products = [
    {
        id: 1,
        name: "T-shirt Premium",
        category: "habillements",
        price: 15000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        description: "T-shirt en coton premium, confortable et stylé. Disponible en plusieurs couleurs.",
        popular: true
    },
    {
        id: 2,
        name: "Jeans Slim Fit",
        category: "habillements",
        price: 25000,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
        description: "Jeans slim fit de qualité supérieure, coupe moderne et élégante.",
        popular: true
    },
    {
        id: 3,
        name: "Baskets Sport",
        category: "chaussures",
        price: 35000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Baskets confortables pour le sport et le quotidien. Design moderne.",
        popular: true
    },
    {
        id: 4,
        name: "Sac à Main Cuir",
        category: "accessoires",
        price: 45000,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500",
        description: "Sac à main en cuir véritable, élégant et spacieux.",
        popular: false
    },
    {
        id: 5,
        name: "Tissu Wax Premium",
        category: "tissus",
        price: 8000,
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
        description: "Tissu wax de qualité, motifs authentiques et colorés.",
        popular: false
    },
    {
        id: 6,
        name: "Crème Corporelle",
        category: "corporels",
        price: 12000,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
        description: "Crème corporelle hydratante et nourrissante, parfum délicat.",
        popular: true
    },
    {
        id: 7,
        name: "Robe Élégante",
        category: "habillements",
        price: 30000,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
        description: "Robe élégante pour toutes occasions, coupe moderne.",
        popular: false
    },
    {
        id: 8,
        name: "Sandales Cuir",
        category: "chaussures",
        price: 20000,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
        description: "Sandales en cuir véritable, confortables et stylées.",
        popular: false
    },
    {
        id: 9,
        name: "Montre Classique",
        category: "accessoires",
        price: 40000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Montre classique élégante, parfaite pour toutes occasions.",
        popular: true
    },
    {
        id: 10,
        name: "Tissu Coton",
        category: "tissus",
        price: 6000,
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
        description: "Tissu coton de qualité, doux et respirant.",
        popular: false
    },
    {
        id: 11,
        name: "Huile Corporelle",
        category: "corporels",
        price: 15000,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
        description: "Huile corporelle nourrissante, parfum naturel.",
        popular: false
    },
    {
        id: 12,
        name: "Veste Denim",
        category: "habillements",
        price: 28000,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        description: "Veste denim intemporelle, style casual et tendance.",
        popular: false
    }
];

// Get all products
function getAllProducts() {
    return products;
}

// Get product by ID
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

// Get popular products
function getPopularProducts() {
    return products.filter(p => p.popular).slice(0, 4);
}

// Search products
function searchProducts(query) {
    if (!query) return products;
    const lowerQuery = query.toLowerCase();
    return products.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    );
}

// Filter products
function filterProducts(category, searchTerm = '') {
    let filtered = category === 'all' ? products : getProductsByCategory(category);
    
    if (searchTerm) {
        filtered = searchProducts(searchTerm);
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
    }
    
    return filtered;
}

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0
    }).format(price).replace('XOF', 'FCFA');
}

// Load all products on boutique page
function loadAllProducts() {
    const container = document.getElementById('productsContainer');
    const noResults = document.getElementById('noResults');
    
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('categorie');
    const category = categoryParam || 'all';
    
    let filteredProducts = filterProducts(category);
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    container.innerHTML = filteredProducts.map(product => `
        <div class="card-hover bg-white rounded-lg shadow-md overflow-hidden" data-aos="fade-up">
            <a href="produit.html?id=${product.id}">
                <div class="relative h-64 bg-gray-200 overflow-hidden">
                    <img src="${product.image}" alt="${product.name}" 
                         class="w-full h-full object-cover hover:scale-110 transition duration-300">
                    ${product.popular ? '<span class="absolute top-2 right-2 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">Populaire</span>' : ''}
                </div>
            </a>
            <div class="p-4">
                <a href="produit.html?id=${product.id}">
                    <h3 class="font-title text-lg font-semibold text-dark mb-2 hover:text-primary">${product.name}</h3>
                </a>
                <p class="text-gray-600 text-sm mb-3 line-clamp-2">${product.description}</p>
                <div class="flex items-center justify-between">
                    <span class="font-title text-xl font-bold text-primary">${formatPrice(product.price)}</span>
                    <button onclick="addToCart(${product.id})" 
                            class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition">
                        <i class="fas fa-cart-plus mr-2"></i>Ajouter
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load popular products on home page
function loadPopularProducts() {
    const container = document.getElementById('popularProducts');
    if (!container) return;
    
    const popularProducts = getPopularProducts();
    container.innerHTML = popularProducts.map(product => `
        <div class="card-hover bg-white rounded-lg shadow-md overflow-hidden" data-aos="fade-up">
            <a href="produit.html?id=${product.id}">
                <div class="relative h-64 bg-gray-200 overflow-hidden">
                    <img src="${product.image}" alt="${product.name}" 
                         class="w-full h-full object-cover hover:scale-110 transition duration-300">
                </div>
            </a>
            <div class="p-4">
                <a href="produit.html?id=${product.id}">
                    <h3 class="font-title text-lg font-semibold text-dark mb-2 hover:text-primary">${product.name}</h3>
                </a>
                <p class="text-gray-600 text-sm mb-3">${product.description.substring(0, 80)}...</p>
                <div class="flex items-center justify-between">
                    <span class="font-title text-xl font-bold text-primary">${formatPrice(product.price)}</span>
                    <button onclick="addToCart(${product.id})" 
                            class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load product detail
function loadProductDetail() {
    const container = document.getElementById('productDetail');
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        container.innerHTML = '<div class="text-center py-12"><p class="text-red-500">Produit non trouvé</p></div>';
        return;
    }
    
    const product = getProductById(productId);
    
    if (!product) {
        container.innerHTML = '<div class="text-center py-12"><p class="text-red-500">Produit non trouvé</p></div>';
        return;
    }
    
    container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <div class="bg-gray-200 rounded-lg overflow-hidden mb-4">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-96 object-cover">
                </div>
            </div>
            <div>
                <h1 class="font-title text-4xl font-bold text-dark mb-4">${product.name}</h1>
                <div class="mb-4">
                    <span class="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                    </span>
                </div>
                <p class="text-3xl font-title font-bold text-primary mb-6">${formatPrice(product.price)}</p>
                <p class="text-gray-700 mb-6 leading-relaxed">${product.description}</p>
                <div class="flex gap-4 mb-6">
                    <input type="number" id="productQuantity" value="1" min="1" 
                           class="w-20 px-4 py-3 border border-gray-300 rounded-lg text-center">
                    <button onclick="addToCart(${product.id}, parseInt(document.getElementById('productQuantity').value))" 
                            class="btn-primary text-white px-8 py-3 rounded-lg font-semibold flex-1">
                        <i class="fas fa-cart-plus mr-2"></i>Ajouter au panier
                    </button>
                </div>
                <div class="bg-nude p-4 rounded-lg">
                    <p class="text-sm text-gray-700">
                        <i class="fas fa-info-circle mr-2"></i>
                        Livraison disponible. Contactez-nous pour plus d'informations.
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Make functions globally available
window.getAllProducts = getAllProducts;
window.getProductById = getProductById;
window.getProductsByCategory = getProductsByCategory;
window.getPopularProducts = getPopularProducts;
window.searchProducts = searchProducts;
window.filterProducts = filterProducts;
window.formatPrice = formatPrice;

