// Authentication module for BookSwap
// Simulates client-side authentication using localStorage

const Auth = {
  // Storage keys
  USER_KEY: 'bookswap_user',
  SESSION_KEY: 'bookswap_session',
  RETURN_TO_KEY: 'bookswap_returnTo',

  // Mock users database (in a real app, this would be on the server)
  users: [],

  // Initialize: load existing users from localStorage
  init() {
    const storedUsers = localStorage.getItem('bookswap_users');
    if (storedUsers) {
      try {
        this.users = JSON.parse(storedUsers);
      } catch (e) {
        this.users = [];
      }
    } else {
      // Initialize with a default admin user for testing
      this.users = [
        {
          id: 1,
          username: 'admin',
          email: 'admin@university.edu',
          name: 'Admin User',
          role: 'admin',
          password: 'admin123', // In production, never store plain passwords
          createdAt: new Date().toISOString()
        }
      ];
      this.saveUsers();
    }
  },

  // Save users to localStorage
  saveUsers() {
    localStorage.setItem('bookswap_users', JSON.stringify(this.users));
  },

  // Register a new user
  register(userData) {
    // Check if user already exists
    const existingUser = this.users.find(
      u => u.email === userData.email || u.username === userData.username
    );

    if (existingUser) {
      return { success: false, error: 'User with this email or username already exists' };
    }

    // Create new user
    const newUser = {
      id: this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1,
      username: userData.username,
      email: userData.email,
      name: `${userData.firstName} ${userData.lastName}`,
      role: userData.role || 'student',
      password: userData.password, // In production, hash this
      createdAt: new Date().toISOString()
    };

    this.users.push(newUser);
    this.saveUsers();

    // Create session
    this.createSession(newUser);

    // Store user data (without password)
    const userToStore = { ...newUser };
    delete userToStore.password;
    localStorage.setItem(this.USER_KEY, JSON.stringify(userToStore));

    return { success: true, user: userToStore };
  },

  // Login
  login(email, password) {
    const user = this.users.find(u => 
      (u.email === email || u.username === email) && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Invalid email/username or password' };
    }

    // Create session
    this.createSession(user);

    // Store user data (without password)
    const userToStore = { ...user };
    delete userToStore.password;
    localStorage.setItem(this.USER_KEY, JSON.stringify(userToStore));

    return { success: true, user: userToStore };
  },

  // Create session
  createSession(user) {
    const session = {
      isLoggedIn: true,
      userId: user.id,
      role: user.role,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
  },

  // Logout
  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    localStorage.removeItem(this.USER_KEY);
    // Don't remove users database
  },

  // Check if user is logged in
  isLoggedIn() {
    const session = localStorage.getItem(this.SESSION_KEY);
    if (!session) return false;

    try {
      const sessionData = JSON.parse(session);
      return sessionData.isLoggedIn === true;
    } catch (e) {
      return false;
    }
  },

  // Get current user
  getCurrentUser() {
    const userJson = localStorage.getItem(this.USER_KEY);
    if (!userJson) return null;

    try {
      return JSON.parse(userJson);
    } catch (e) {
      return null;
    }
  },

  // Get current session
  getSession() {
    const sessionJson = localStorage.getItem(this.SESSION_KEY);
    if (!sessionJson) return null;

    try {
      return JSON.parse(sessionJson);
    } catch (e) {
      return null;
    }
  },

  // Get user role
  getUserRole() {
    const session = this.getSession();
    return session ? session.role : null;
  },

  // Set return URL
  setReturnTo(url) {
    localStorage.setItem(this.RETURN_TO_KEY, url);
  },

  // Get and clear return URL
  getReturnTo() {
    const returnTo = localStorage.getItem(this.RETURN_TO_KEY);
    if (returnTo) {
      localStorage.removeItem(this.RETURN_TO_KEY);
    }
    return returnTo;
  }
};

// Initialize on load
Auth.init();

// Export to window
window.Auth = Auth;

