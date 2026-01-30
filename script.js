// Product Data
const products = [
    {
        id: 1,
        name: "Men's Cotton Round Neck T-Shirt",
        brand: "Nike",
        category: "tshirt",
        price: 1299,
        originalPrice: 1999,
        discount: 35,
        image: "https://i.pinimg.com/originals/05/3f/b0/053fb0a811c0e6d04c44d5640ee095cb.jpg",
        gender: "men"
    },
    {
        id: 2,
        name: "Women's Floral Print Summer Dress",
        brand: "Zara",
        category: "dress",
        price: 2499,
        originalPrice: 3999,
        discount: 38,
        image: "https://i.etsystatic.com/50346522/r/il/bda81c/6094734605/il_1588xN.6094734605_cqso.jpg",
        gender: "women"
    },
    {
        id: 3,
        name: "Men's Slim Fit Blue Jeans",
        brand: "Levi's",
        category: "jeans",
        price: 3299,
        originalPrice: 4499,
        discount: 27,
        image: "https://www.thefashionisto.com/wp-content/uploads/2019/02/Mens-Levis-511TM-Slim-Fit-Jeans-Size-31-x-32-Blue.jpg",
        gender: "men"
    },
    {
        id: 4,
        name: "Women's Running Shoes",
        brand: "Adidas",
        category: "shoes",
        price: 4599,
        originalPrice: 5999,
        discount: 23,
        image: "https://picsum.photos/seed/shoes1/400/500",
        gender: "women"
    },
    {
        id: 5,
        name: "Men's Casual Cotton Shirt",
        brand: "H&M",
        category: "shirt",
        price: 1899,
        originalPrice: 2799,
        discount: 32,
        image: "https://picsum.photos/seed/shirt1/400/500",
        gender: "men"
    },
    {
        id: 6,
        name: "Kids' Printed T-Shirt",
        brand: "Puma",
        category: "tshirt",
        price: 799,
        originalPrice: 1299,
        discount: 38,
        image: "https://picsum.photos/seed/kidstshirt1/400/500",
        gender: "kids"
    },
    {
        id: 7,
        name: "Women's Handbag",
        brand: "Zara",
        category: "accessories",
        price: 2999,
        originalPrice: 4499,
        discount: 33,
        image: "https://picsum.photos/seed/bag1/400/500",
        gender: "women"
    },
    {
        id: 8,
        name: "Men's Sports Shoes",
        brand: "Nike",
        category: "shoes",
        price: 5499,
        originalPrice: 7999,
        discount: 31,
        image: "https://picsum.photos/seed/sportshoes1/400/500",
        gender: "men"
    },
    {
        id: 9,
        name: "Women's Denim Jacket",
        brand: "H&M",
        category: "jacket",
        price: 3499,
        originalPrice: 4999,
        discount: 30,
        image: "https://picsum.photos/seed/jacket1/400/500",
        gender: "women"
    },
    {
        id: 10,
        name: "Men's Polo T-Shirt",
        brand: "Puma",
        category: "tshirt",
        price: 1599,
        originalPrice: 2299,
        discount: 30,
        image: "https://picsum.photos/seed/polo1/400/500",
        gender: "men"
    },
    {
        id: 11,
        name: "Women's Ethnic Kurti",
        brand: "Biba",
        category: "dress",
        price: 1299,
        originalPrice: 1999,
        discount: 35,
        image: "https://picsum.photos/seed/kurti1/400/500",
        gender: "women"
    },
    {
        id: 12,
        name: "Kids' Sneakers",
        brand: "Adidas",
        category: "shoes",
        price: 1999,
        originalPrice: 2999,
        discount: 33,
        image: "https://picsum.photos/seed/kidsshoes1/400/500",
        gender: "kids"
    },
    {
        id: 13,
        name: "Men's Formal Shirt",
        brand: "Arrow",
        category: "shirt",
        price: 2299,
        originalPrice: 3299,
        discount: 30,
        image: "https://picsum.photos/seed/formal1/400/500",
        gender: "men"
    },
    {
        id: 14,
        name: "Women's Sandals",
        brand: "Bata",
        category: "shoes",
        price: 999,
        originalPrice: 1499,
        discount: 33,
        image: "https://picsum.photos/seed/sandals1/400/500",
        gender: "women"
    },
    {
        id: 15,
        name: "Home Decor Cushion Set",
        brand: "Home Centre",
        category: "home",
        price: 1499,
        originalPrice: 2199,
        discount: 32,
        image: "https://picsum.photos/seed/cushion1/400/500",
        gender: "home"
    },
    {
        id: 16,
        name: "Men's Cargo Shorts",
        brand: "United Colors of Benetton",
        category: "jeans",
        price: 1799,
        originalPrice: 2599,
        discount: 31,
        image: "https://picsum.photos/seed/shorts1/400/500",
        gender: "men"
    },
    {
        id: 17,
        name: "Women's Makeup Kit",
        brand: "Lakme",
        category: "beauty",
        price: 2499,
        originalPrice: 3499,
        discount: 29,
        image: "https://picsum.photos/seed/makeup1/400/500",
        gender: "beauty"
    },
    {
        id: 18,
        name: "Kids' School Bag",
        brand: "Wildcraft",
        category: "accessories",
        price: 1299,
        originalPrice: 1899,
        discount: 32,
        image: "https://picsum.photos/seed/schoolbag1/400/500",
        gender: "kids"
    }
];

// Application State
let cart = [];
let wishlist = [];
let filteredProducts = [...products];
let currentCategory = 'all';
let searchTerm = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartModal = document.getElementById('cartModal');
const wishlistModal = document.getElementById('wishlistModal');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const clearFiltersBtn = document.getElementById('clearFilters');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    loadFromLocalStorage();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart and Wishlist buttons
    document.getElementById('cartBtn').addEventListener('click', openCartModal);
    document.getElementById('wishlistBtn').addEventListener('click', openWishlistModal);
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    searchBtn.addEventListener('click', handleSearch);
    
    // Sort functionality
    sortSelect.addEventListener('change', handleSort);
    
    // Category navigation
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.category;
            handleCategoryFilter(category);
        });
    });
    
    // Filter checkboxes
    document.querySelectorAll('.filter-options input').forEach(checkbox => {
        checkbox.addEventListener('change', handleFilters);
    });
    
    // Clear filters
    clearFiltersBtn.addEventListener('click', clearAllFilters);
    
    // Load more
    loadMoreBtn.addEventListener('click', loadMoreProducts);
}

// Render Products
function renderProducts(productsToRender = filteredProducts) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found</div>';
    }
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.discount > 0 ? `<span class="discount-badge">${product.discount}% OFF</span>` : ''}
            <button class="wishlist-btn ${wishlist.some(item => item.id === product.id) ? 'active' : ''}" 
                    onclick="toggleWishlist(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">
                <span class="current-price">₹${product.price}</span>
                ${product.originalPrice > product.price ? 
                    `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                ${product.discount > 0 ? 
                    `<span class="discount-text">${product.discount}% OFF</span>` : ''}
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Add to Bag
            </button>
        </div>
    `;
    return card;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    saveToLocalStorage();
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartDisplay();
    saveToLocalStorage();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
            saveToLocalStorage();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function openCartModal() {
    cartModal.style.display = 'block';
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('subtotal').textContent = '₹0';
        document.getElementById('discount').textContent = '₹0';
        document.getElementById('total').textContent = '₹0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-brand">${item.brand}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price}</div>
                <div class="item-actions">
                    <div class="quantity-control">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalDiscount = cart.reduce((sum, item) => {
        const discount = item.originalPrice - item.price;
        return sum + (discount * item.quantity);
    }, 0);
    const total = subtotal;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('discount').textContent = `₹${totalDiscount}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// Wishlist Functions
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Product removed from wishlist');
    } else {
        wishlist.push(product);
        showNotification('Product added to wishlist!');
    }
    
    updateWishlistCount();
    renderProducts();
    saveToLocalStorage();
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlistCount();
    updateWishlistDisplay();
    renderProducts();
    saveToLocalStorage();
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}

function openWishlistModal() {
    wishlistModal.style.display = 'block';
    updateWishlistDisplay();
}

function updateWishlistDisplay() {
    const wishlistItems = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p>Your wishlist is empty</p>';
        return;
    }
    
    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-brand">${item.brand}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price}</div>
                <div class="item-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id}); removeFromWishlist(${item.id});">
                        Move to Bag
                    </button>
                    <button class="remove-btn" onclick="removeFromWishlist(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Search Functionality
function handleSearch() {
    searchTerm = searchInput.value.toLowerCase();
    applyFilters();
}

// Sort Functionality
function handleSort() {
    const sortValue = sortSelect.value;
    let sorted = [...filteredProducts];
    
    switch(sortValue) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'discount':
            sorted.sort((a, b) => b.discount - a.discount);
            break;
        default:
            sorted.sort((a, b) => a.id - b.id);
    }
    
    renderProducts(sorted);
}

// Category Filter
function handleCategoryFilter(category) {
    currentCategory = category;
    applyFilters();
}

// Filter Functionality
function handleFilters() {
    applyFilters();
}

function applyFilters() {
    filteredProducts = products.filter(product => {
        // Search filter
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm) && 
            !product.brand.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Category filter
        if (currentCategory !== 'all' && product.gender !== currentCategory) {
            return false;
        }
        
        // Checkbox filters
        const selectedCategories = Array.from(document.querySelectorAll('.filter-group:nth-child(1) input:checked'))
            .map(cb => cb.value);
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        const selectedPriceRanges = Array.from(document.querySelectorAll('.filter-group:nth-child(2) input:checked'))
            .map(cb => cb.value);
        if (selectedPriceRanges.length > 0) {
            const inPriceRange = selectedPriceRanges.some(range => {
                if (range === '0-500') return product.price <= 500;
                if (range === '500-1000') return product.price > 500 && product.price <= 1000;
                if (range === '1000-2000') return product.price > 1000 && product.price <= 2000;
                if (range === '2000+') return product.price > 2000;
                return false;
            });
            if (!inPriceRange) return false;
        }
        
        const selectedBrands = Array.from(document.querySelectorAll('.filter-group:nth-child(3) input:checked'))
            .map(cb => cb.value);
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand.toLowerCase())) {
            return false;
        }
        
        return true;
    });
    
    renderProducts();
}

function clearAllFilters() {
    document.querySelectorAll('.filter-options input').forEach(cb => cb.checked = false);
    searchInput.value = '';
    searchTerm = '';
    currentCategory = 'all';
    sortSelect.value = 'recommended';
    filteredProducts = [...products];
    renderProducts();
}

// Load More Products (simulated)
function loadMoreProducts() {
    showNotification('Loading more products...');
    setTimeout(() => {
        const newProducts = products.slice(0, 6).map(p => ({
            ...p,
            id: p.id + 100,
            name: p.name + ' (New)'
        }));
        products.push(...newProducts);
        filteredProducts = [...products];
        renderProducts();
        showNotification('New products loaded!');
    }, 1000);
}

// Local Storage
function saveToLocalStorage() {
    localStorage.setItem('myntraCart', JSON.stringify(cart));
    localStorage.setItem('myntraWishlist', JSON.stringify(wishlist));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('myntraCart');
    const savedWishlist = localStorage.getItem('myntraWishlist');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
    }
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #ff3f6c;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Checkout Functions
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    cartModal.style.display = 'none';
    document.getElementById('checkoutModal').style.display = 'block';
    updateCheckoutSummary();
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function updateCheckoutSummary() {
    const checkoutSummary = document.getElementById('checkoutSummary');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalDiscount = cart.reduce((sum, item) => {
        const discount = item.originalPrice - item.price;
        return sum + (discount * item.quantity);
    }, 0);
    const total = subtotal;
    
    checkoutSummary.innerHTML = `
        <div class="summary-row">
            <span>Items (${cart.reduce((sum, item) => sum + item.quantity, 0)}):</span>
            <span>₹${subtotal}</span>
        </div>
        <div class="summary-row">
            <span>Discount:</span>
            <span>₹${totalDiscount}</span>
        </div>
        <div class="summary-row">
            <span>Delivery:</span>
            <span>FREE</span>
        </div>
        <div class="summary-row total">
            <span>Total:</span>
            <span>₹${total}</span>
        </div>
    `;
}

function processPayment() {
    // Validate form
    const fullName = document.getElementById('fullName').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const pinCode = document.getElementById('pinCode').value;
    const phone = document.getElementById('phone').value;
    
    if (!fullName || !address || !city || !pinCode || !phone) {
        showNotification('Please fill in all required fields');
        return;
    }
    
    // Validate phone number
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
        showNotification('Please enter a valid 10-digit phone number');
        return;
    }
    
    // Validate pin code
    if (pinCode.length !== 6 || !/^\d+$/.test(pinCode)) {
        showNotification('Please enter a valid 6-digit pin code');
        return;
    }
    
    // Simulate payment processing
    showNotification('Processing your order...');
    
    setTimeout(() => {
        // Generate order ID
        const orderId = 'ECOM' + Date.now();
        
        // Clear cart
        cart = [];
        updateCartCount();
        saveToLocalStorage();
        
        // Close checkout modal
        document.getElementById('checkoutModal').style.display = 'none';
        
        // Show success modal
        document.getElementById('orderId').textContent = orderId;
        document.getElementById('successModal').style.display = 'block';
        
        // Reset form
        document.getElementById('shippingForm').reset();
        document.querySelector('input[name="payment"][value="cod"]').checked = true;
    }, 2000);
}

function continueShopping() {
    document.getElementById('successModal').style.display = 'none';
    // Clear any active filters and show all products
    clearAllFilters();
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .no-products {
        grid-column: 1 / -1;
        text-align: center;
        padding: 40px;
        font-size: 18px;
        color: #666;
    }
`;
document.head.appendChild(style);
