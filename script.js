// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Add to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Product added to cart!');
}

// Calculate total price
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// Product data
const products = {
    'laptop-bag': {
        id: 1,
        name: 'Laptop Bag',
        basePrice: 1200,
        image: 'https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Laptop+Bag',
        category: 'laptop'
    },
    'travel-bag': {
        id: 2,
        name: 'Travel Bag',
        basePrice: 2500,
        image: 'https://via.placeholder.com/400x300/50C878/FFFFFF?text=Travel+Bag',
        category: 'travel'
    },
    'tote-bag': {
        id: 3,
        name: 'Tote Bag',
        basePrice: 1500,
        image: 'https://via.placeholder.com/400x300/F4C430/FFFFFF?text=Tote+Bag',
        category: 'tote'
    },
    'suitcase': {
        id: 4,
        name: 'Suitcase',
        basePrice: 4000,
        image: 'https://via.placeholder.com/400x300/E34234/FFFFFF?text=Suitcase',
        category: 'suitcase'
    }
};

// Customization prices
const customizationPrices = {
    printing: { min: 100, max: 500 },
    embroidery: { min: 200, max: 800 },
    extraZips: { min: 50, max: 300 },
    sizeCapacity: { min: 150, max: 600 },
    namePrinting: { min: 100, max: 400 },
    extraCushioning: { min: 200, max: 700 },
    handleType: { min: 100, max: 500 }
};

// Checkout steps navigation
function goToNextStep(current, next) {
    document.querySelector(`.step-${current}`).classList.remove('active');
    document.querySelector(`.step-${next}`).classList.add('active');
    
    if (next === 'payment') {
        document.getElementById('total-amount').textContent = calculateTotal().toFixed(2);
    }
}

// Simulate payment processing
function processPayment() {
    const orderData = {
        cart: cart,
        total: calculateTotal(),
        date: new Date().toISOString(),
        status: 'completed'
    };
    
    // Save to database
    saveOrder(orderData);
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Redirect to confirmation
    window.location.href = 'confirmation.html';
}

// Save order to database (JSON file simulation)
function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // In a real app, you would send this to a server
    console.log('Order saved:', order);
}

// Initialize on page load
if (document.querySelector('.checkout-form')) {
    document.querySelector('.checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        processPayment();
    });
}
// Add this to script.js after the cart functionality

// User management
function updateUserSection() {
    const userSection = document.getElementById('userSection');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn && currentUser) {
        const firstLetter = currentUser.username.charAt(0).toUpperCase();
        userSection.innerHTML = `
            <div class="user-profile" onclick="toggleUserDropdown()">
                <div class="user-avatar">${firstLetter}</div>
                <span>${currentUser.username}</span>
                <i class="fas fa-caret-down"></i>
                <div class="user-dropdown" id="userDropdown">
                    <a href="profile.html">My Profile</a>
                    <a href="orders.html">My Orders</a>
                    <a href="#" onclick="logout()">Logout</a>
                </div>
            </div>
        `;
    } else {
        userSection.innerHTML = '<a href="login.html" class="login-btn">Login/Sign Up</a>';
    }
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

function logout() {
    const auth = new Auth();
    auth.logout();
    updateUserSection();
    alert('Logged out successfully!');
    window.location.reload();
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('userDropdown');
    const userProfile = document.querySelector('.user-profile');
    
    if (dropdown && dropdown.classList.contains('show') && 
        !userProfile.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Initialize user section on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateUserSection();
});