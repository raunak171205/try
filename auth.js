// auth.js
class Auth {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    }

    // Sign up new user
    signup(username, email, password) {
        // Check if user already exists
        const existingUser = this.users.find(user => 
            user.email === email || user.username === username
        );
        
        if (existingUser) {
            return {
                success: false,
                message: 'User already exists with this email or username'
            };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            username,
            email,
            password, // In real app, hash this password
            createdAt: new Date().toISOString()
        };

        // Add to users array
        this.users.push(newUser);
        
        // Save to localStorage
        localStorage.setItem('users', JSON.stringify(this.users));
        
        // Auto login after signup
        this.login(email, password);
        
        return {
            success: true,
            user: newUser
        };
    }

    // Login user
    login(email, password) {
        const user = this.users.find(user => 
            user.email === email && user.password === password
        );

        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Set login flag
            localStorage.setItem('isLoggedIn', 'true');
            
            return {
                success: true,
                user
            };
        }

        return {
            success: false,
            message: 'Invalid email or password'
        };
    }

    // Logout user
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        localStorage.setItem('isLoggedIn', 'false');
        
        return {
            success: true,
            message: 'Logged out successfully'
        };
    }

    // Check if user is logged in
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }
}

// Export singleton instance
const auth = new Auth();