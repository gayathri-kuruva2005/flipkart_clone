// Sample product data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 134900,
        originalPrice: 149900,
        rating: 4.5,
        image: "iPhone-15-Pro.jpg", // Corrected path
        category: "electronics",
        description: "Latest iPhone with A17 Pro chip",
        detailedDescription: "The iPhone 15 Pro features the revolutionary A17 Pro chip, built on 3-nanometer technology. It delivers incredible performance and efficiency for everything you do.",
        features: ["A17 Pro chip with 6-core GPU", "Pro camera system with 48MP Main", "Titanium design", "Action Button", "USB-C connector", "Up to 29 hours video playback"],
        specifications: {
            "Display": "6.1-inch Super Retina XDR",
            "Storage": "128GB, 256GB, 512GB, 1TB",
            "Camera": "48MP Main, 12MP Ultra Wide, 12MP Telephoto",
            "Battery": "Up to 29 hours video playback",
            "Operating System": "iOS 17"
        }
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        price: 79999,
        originalPrice: 89999,
        rating: 4.3,
        image: "samsung-galaxy-s24.png", // Corrected path
        category: "electronics",
        description: "Flagship Android smartphone",
        detailedDescription: "Experience the power of Galaxy AI with the Samsung Galaxy S24. Built for those who want premium performance and cutting-edge features.",
        features: ["Snapdragon 8 Gen 3 processor", "50MP triple camera system", "6.2-inch Dynamic AMOLED 2X", "Galaxy AI features", "25W fast charging", "IP68 water resistance"],
        specifications: {
            "Display": "6.2-inch Dynamic AMOLED 2X",
            "Storage": "128GB, 256GB",
            "Camera": "50MP Main, 12MP Ultra Wide, 10MP Telephoto",
            "Battery": "4000mAh with 25W charging",
            "Operating System": "Android 14 with One UI 6.1"
        }
    },
    {
        id: 3,
        name: "Nike Air Max",
        price: 8995,
        originalPrice: 12999,
        rating: 4.4,
        image: "Nike-Air-Max.webp", // Corrected path
        category: "fashion",
        description: "Premium running shoes",
        detailedDescription: "Step into comfort with Nike Air Max. Featuring visible Air cushioning and premium materials for all-day comfort and style.",
        features: ["Visible Air Max cushioning", "Breathable mesh upper", "Rubber outsole for traction", "Lightweight design", "Available in multiple colors", "Durable construction"],
        specifications: {
            "Material": "Mesh and synthetic leather",
            "Sole": "Rubber with Air Max technology",
            "Sizes": "UK 6-12 available",
            "Colors": "Black, White, Red, Blue",
            "Weight": "Approximately 300g per shoe"
        }
    },
    {
        id: 4,
        name: "MacBook Air M3",
        price: 114900,
        originalPrice: 124900,
        rating: 4.7,
        image: "MacBook-Air-M3.jpg", // Corrected path
        category: "electronics",
        description: "Ultra-thin laptop with M3 chip",
        detailedDescription: "The MacBook Air with M3 chip delivers exceptional performance in an incredibly thin and light design. Perfect for work, creativity, and everything in between.",
        features: ["Apple M3 chip with 8-core CPU", "13.6-inch Liquid Retina display", "Up to 18 hours battery life", "1080p FaceTime HD camera", "MagSafe 3 charging", "Two Thunderbolt ports"],
        specifications: {
            "Processor": "Apple M3 chip with 8-core CPU",
            "Display": "13.6-inch Liquid Retina (2560x1664)",
            "Memory": "8GB, 16GB, 24GB unified memory",
            "Storage": "256GB, 512GB, 1TB, 2TB SSD",
            "Battery": "Up to 18 hours wireless web browsing"
        }
    },
    {
        id: 5,
        name: "Levi's Jeans",
        price: 2499,
        originalPrice: 3999,
        rating: 4.2,
        image: "levi's-jeans.jpg", // Corrected path
        category: "fashion",
        description: "Classic denim jeans",
        detailedDescription: "Authentic Levi's 501 Original Fit Jeans. The original blue jean since 1873, with a straight fit through the seat and thigh.",
        features: ["100% cotton denim", "Button fly", "Classic 5-pocket styling", "Straight fit", "Machine washable", "Iconic Levi's styling"],
        specifications: {
            "Material": "100% Cotton Denim",
            "Fit": "Straight fit through seat and thigh",
            "Sizes": "28-42 waist, 30-34 length",
            "Colors": "Dark Blue, Light Blue, Black",
            "Care": "Machine wash cold, tumble dry medium"
        }
    },
    {
        id: 6,
        name: "Coffee Maker",
        price: 4999,
        originalPrice: 7999,
        rating: 4.1,
        image: "coffee-maker.jpg", // Corrected path
        category: "home",
        description: "Automatic drip coffee maker",
        detailedDescription: "Start your day right with this programmable coffee maker. Features auto-brew functionality and keeps coffee hot for hours.",
        features: ["12-cup capacity", "Programmable timer", "Auto shut-off", "Pause and serve", "Permanent filter included", "Hot plate keeps coffee warm"],
        specifications: {
            "Capacity": "12 cups (1.8 liters)",
            "Power": "900 watts",
            "Timer": "24-hour programmable",
            "Material": "Stainless steel and plastic",
            "Dimensions": "35cm x 20cm x 30cm"
        }
    },
    {
        id: 7,
        name: "The Alchemist",
        price: 299,
        originalPrice: 399,
        rating: 4.6,
        image: "novels.jpeg", // Corrected path
        category: "books",
        description: "Bestselling novel by Paulo Coelho",
        detailedDescription: "A magical story about Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure as extravagant as any ever found.",
        features: ["International bestseller", "Translated into 80+ languages", "Paperback edition", "163 pages", "Inspirational fiction", "Perfect for book clubs"],
        specifications: {
            "Author": "Paulo Coelho",
            "Pages": "163 pages",
            "Language": "English",
            "Publisher": "HarperOne",
            "ISBN": "978-0062315007",
            "Format": "Paperback"
        }
    },
    {
        id: 8,
        name: "Yoga Mat",
        price: 1299,
        originalPrice: 1999,
        rating: 4.3,
        image: "yoga mats.webp", // Corrected path
        category: "sports",
        description: "Non-slip exercise mat",
        detailedDescription: "Premium yoga mat designed for comfort and stability. Perfect for yoga, pilates, and other floor exercises with superior grip and cushioning.",
        features: ["Non-slip surface", "6mm thick cushioning", "Eco-friendly materials", "Lightweight and portable", "Easy to clean", "Carrying strap included"],
        specifications: {
            "Dimensions": "183cm x 61cm x 6mm",
            "Material": "TPE (Thermoplastic Elastomer)",
            "Weight": "1.2kg",
            "Colors": "Purple, Blue, Green, Pink",
            "Care": "Wipe clean with damp cloth"
        }
    }
];

let cart = [];
let wishlist = [];
let currentCategory = 'all';
let currentSearchTerm = '';
let currentPriceRange = 'all';

// Initialize the app
function init() {
    displayProducts(products);
    setupEventListeners();
}

// Display products
function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToShow.forEach(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        
        const productCard = document.createElement('div');
        productCard.className = 'bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 relative cursor-pointer';
        productCard.innerHTML = `
            <button onclick="toggleWishlist(${product.id})" class="absolute top-2 right-2 text-2xl hover:scale-110 transition-transform z-10" id="wishlist-${product.id}">
                ${wishlist.some(item => item.id === product.id) ? '❤️' : '🤍'}
            </button>
            <div onclick="showProductDetails(${product.id})" class="text-center mb-4 hover:scale-105 transition-transform">
                <img src="${product.image}" alt="${product.name}" class="h-48 mx-auto object-contain">
            </div>
            <div onclick="showProductDetails(${product.id})">
                <h4 class="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-blue-600">${product.name}</h4>
                <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                <div class="flex items-center mb-2">
                    <span class="text-yellow-500">⭐</span>
                    <span class="text-sm text-gray-600 ml-1">${product.rating}</span>
                    <span class="text-sm text-gray-500 ml-2">(${Math.floor(Math.random() * 1000) + 100} reviews)</span>
                </div>
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <span class="text-xl font-bold text-gray-800">₹${product.price.toLocaleString()}</span>
                        <span class="text-sm text-gray-500 line-through ml-2">₹${product.originalPrice.toLocaleString()}</span>
                        <span class="text-sm text-green-600 ml-2">${discount}% off</span>
                    </div>
                </div>
            </div>
            <div class="flex space-x-2">
                <button onclick="addToCart(${product.id})" class="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition-colors">
                    Add to Cart
                </button>
                <button onclick="buyNow(${product.id})" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                    Buy Now
                </button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    // Add bounce animation to cart button
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.classList.add('cart-bounce');
    setTimeout(() => cartBtn.classList.remove('cart-bounce'), 300);
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }
}

// Display cart items
function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'flex items-center justify-between border-b pb-4';
        cartItem.innerHTML = `
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain">
                <div>
                    <h5 class="font-medium">${item.name}</h5>
                    <p class="text-gray-600">₹${item.price.toLocaleString()}</p>
                </div>
            </div>
            <div class="flex items-center space-x-3">
                <button onclick="updateQuantity(${item.id}, -1)" class="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded-full flex items-center justify-center">-</button>
                <span class="font-medium">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded-full flex items-center justify-center">+</button>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 ml-4">🗑️</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toLocaleString();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            displayCartItems();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    displayCartItems();
}

// Wishlist functions
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
    } else {
        wishlist.push(product);
    }
    
    updateWishlistUI();
    displayProducts(getFilteredProducts());
}

function updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlistCount');
    
    if (wishlist.length > 0) {
        wishlistCount.textContent = wishlist.length;
        wishlistCount.classList.remove('hidden');
    } else {
        wishlistCount.classList.add('hidden');
    }
}

function displayWishlistItems() {
    const wishlistItems = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="text-gray-500 text-center py-8">Your wishlist is empty</p>';
        return;
    }

    wishlistItems.innerHTML = '';

    wishlist.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'flex items-center justify-between border-b pb-4';
        wishlistItem.innerHTML = `
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain">
                <div>
                    <h5 class="font-medium">${item.name}</h5>
                    <p class="text-gray-600">₹${item.price.toLocaleString()}</p>
                </div>
            </div>
            <div class="flex items-center space-x-3">
                <button onclick="addToCart(${item.id})" class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm">Add to Cart</button>
                <button onclick="toggleWishlist(${item.id})" class="text-red-500 hover:text-red-700">❌</button>
            </div>
        `;
        wishlistItems.appendChild(wishlistItem);
    });
}

// Buy now function
function buyNow(productId) {
    addToCart(productId);
    document.getElementById('cartModal').classList.remove('hidden');
    displayCartItems();
}

// Show product details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const reviewCount = Math.floor(Math.random() * 1000) + 100;

    const productDetails = document.getElementById('productDetails');
    productDetails.innerHTML = `
        <div class="space-y-6">
            <div class="text-center">
                <img src="${product.image}" alt="${product.name}" class="h-64 mx-auto object-contain">
                <div class="flex justify-center space-x-4 mt-4">
                    <button onclick="toggleWishlist(${product.id})" class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <span>${wishlist.some(item => item.id === product.id) ? '❤️' : '🤍'}</span>
                        <span>Wishlist</span>
                    </button>
                    <button class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <span>📤</span>
                        <span>Share</span>
                    </button>
                </div>
            </div>

            <div class="bg-gray-100 p-4 rounded-lg">
                <h4 class="font-bold text-gray-800 mb-2">Key Features</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="space-y-6">
            <h1 class="text-3xl font-bold text-gray-900">${product.name}</h1>
            <div class="flex items-center space-x-2">
                <span class="bg-green-600 text-white text-sm font-semibold px-2 py-1 rounded-md flex items-center">
                    ${product.rating} <span class="text-xs ml-1">⭐</span>
                </span>
                <span class="text-gray-500 text-sm">(${reviewCount} ratings)</span>
            </div>

            <div class="space-y-2">
                <p class="text-3xl font-bold text-gray-800">
                    ₹${product.price.toLocaleString()}
                    <span class="text-base text-gray-500 line-through font-normal ml-2">₹${product.originalPrice.toLocaleString()}</span>
                </p>
                <span class="text-lg text-green-600 font-semibold">${discount}% off</span>
            </div>

            <p class="text-gray-700 leading-relaxed">${product.detailedDescription}</p>

            <div class="border-t pt-4">
                <h4 class="font-bold text-gray-800 mb-2">Specifications</h4>
                <table class="w-full text-left text-gray-700">
                    <tbody class="divide-y divide-gray-200">
                        ${Object.entries(product.specifications).map(([key, value]) => `
                            <tr>
                                <td class="py-2 pr-4 font-medium">${key}</td>
                                <td class="py-2">${value}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="flex space-x-4 pt-4">
                <button onclick="addToCart(${product.id}); closeProductModal();" class="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                    <span>🛒</span>
                    <span>Add to Cart</span>
                </button>
                <button onclick="buyNow(${product.id}); closeProductModal();" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                    <span>⚡</span>
                    <span>Buy Now</span>
                </button>
            </div>
        </div>
    `;
    document.getElementById('productModal').classList.remove('hidden');
}

// Function to close product modal
function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

// Filtering and sorting logic
function getFilteredProducts() {
    let filtered = products;

    // Filter by search term
    if (currentSearchTerm) {
        const searchTermLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTermLower) ||
            p.description.toLowerCase().includes(searchTermLower) ||
            p.category.toLowerCase().includes(searchTermLower)
        );
    }

    // Filter by category
    if (currentCategory && currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Filter by price range
    if (currentPriceRange && currentPriceRange !== 'all') {
        const [min, max] = currentPriceRange.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    // Sort products
    const sortValue = document.getElementById('sortSelect').value;
    if (sortValue === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
}

// Setup all event listeners
function setupEventListeners() {
    document.getElementById('cartBtn').addEventListener('click', () => {
        document.getElementById('cartModal').classList.remove('hidden');
        displayCartItems();
    });

    document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartModal').classList.add('hidden');
    });

    document.getElementById('wishlistBtn').addEventListener('click', () => {
        document.getElementById('wishlistModal').classList.remove('hidden');
        displayWishlistItems();
    });

    document.getElementById('closeWishlist').addEventListener('click', () => {
        document.getElementById('wishlistModal').classList.add('hidden');
    });

    document.getElementById('loginBtn').addEventListener('click', () => {
        document.getElementById('loginModal').classList.remove('hidden');
    });

    document.getElementById('closeLogin').addEventListener('click', () => {
        document.getElementById('loginModal').classList.add('hidden');
    });

    document.getElementById('closeProduct').addEventListener('click', closeProductModal);

    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('font-medium'));
            e.target.classList.add('font-medium');
            currentCategory = e.target.dataset.category;
            displayProducts(getFilteredProducts());
        });
    });

    document.getElementById('sortSelect').addEventListener('change', () => {
        displayProducts(getFilteredProducts());
    });

    document.getElementById('priceFilter').addEventListener('change', (e) => {
        currentPriceRange = e.target.value;
        displayProducts(getFilteredProducts());
    });

    document.getElementById('searchBtn').addEventListener('click', () => {
        currentSearchTerm = document.getElementById('searchInput').value;
        displayProducts(getFilteredProducts());
    });
}

// Initial call to start the app
init();