// ==================== BAGGYPRO AUTHENTICATION SYSTEM ====================
// Include this file in ALL pages to share login state

// User Storage Functions
const BaggyProAuth = {
    // Get current user
    getCurrentUser() {
        const user = localStorage.getItem('baggypro_current_user');
        return user ? JSON.parse(user) : null;
    },

    // Check if logged in
    isLoggedIn() {
        const user = this.getCurrentUser();
        return user ? user.isLoggedIn : false;
    },

    // Get user full name
    getUserName() {
        const user = this.getCurrentUser();
        return user ? `${user.firstName} ${user.lastName}` : 'Guest';
    },

    // Get user first name
    getFirstName() {
        const user = this.getCurrentUser();
        return user ? user.firstName : 'Guest';
    },

    // Get user email
    getUserEmail() {
        const user = this.getCurrentUser();
        return user ? user.email : null;
    },

    // Logout
    logout() {
        localStorage.removeItem('baggypro_current_user');
        window.location.reload();
    },

    // Update UI for all pages
    updateNavigation() {
        const userSection = document.getElementById('userSection');
        if (!userSection) return;

        const currentUser = this.getCurrentUser();
        
        if (currentUser && currentUser.isLoggedIn) {
            userSection.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="background: #f1ebe6; padding: 0.4rem 1.2rem; border-radius: 30px; font-weight: 500;">
                        <i class="fas fa-user" style="color: #b76e4b;"></i> 
                        ${currentUser.firstName} ${currentUser.lastName}
                    </span>
                    <a href="#" onclick="BaggyProAuth.logout()" style="color: #b76e4b; font-weight: 600;">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            `;
        } else {
            userSection.innerHTML = `
                <a href="login.html" class="btn-login"><i class="fas fa-user"></i> Log in</a>
                <a href="login.html" class="btn-signup">Sign up</a>
            `;
        }
    },

    // Update cart count
    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const cart = JSON.parse(localStorage.getItem('baggypro_cart')) || [];
            cartCount.innerText = cart.length;
        }
    },

    // Initialize auth on page load
    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.updateNavigation();
            this.updateCartCount();
        });
    }
};

// Initialize when script loads
BaggyProAuth.init();

// Make globally available
window.BaggyProAuth = BaggyProAuth;
window.logout = () => BaggyProAuth.logout();