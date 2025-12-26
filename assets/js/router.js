// Router module for BookSwap
// Handles route protection and redirection

const Router = {
  // Determine page type from path
  getPageType(path) {
    if (!path) path = window.location.pathname;

    if (path.includes('/admin/')) return 'admin';
    if (path.includes('/student/')) return 'student';
    if (path.includes('/auth/')) return 'auth';
    if (path.includes('/frontend/') || path === '/' || path.endsWith('index.html')) return 'public';
    return 'public';
  },

  // Check if page requires authentication
  requiresAuth(path) {
    const pageType = this.getPageType(path);
    return pageType === 'admin' || pageType === 'student';
  },

  // Check if page requires admin role
  requiresAdmin(path) {
    return this.getPageType(path) === 'admin';
  },

  // Protect route - check auth and role
  protectRoute() {
    const currentPath = window.location.pathname;
    const pageType = this.getPageType(currentPath);

    // Public and auth pages don't need protection
    if (pageType === 'public' || pageType === 'auth') {
      return true;
    }

    // Check if logged in
    if (!Auth.isLoggedIn()) {
      // Store return URL
      Auth.setReturnTo(currentPath);
      // Redirect to login
      window.location.href = this.getBasePath() + 'auth/login.html';
      return false;
    }

    // Check role for admin pages
    if (pageType === 'admin') {
      const role = Auth.getUserRole();
      if (role !== 'admin') {
        // Redirect student to their dashboard
        window.location.href = this.getBasePath() + 'student/dashboard.html';
        return false;
      }
    }

    // Check role for student pages (optional - allow admins to view student pages)
    // if (pageType === 'student') {
    //   const role = Auth.getUserRole();
    //   if (role === 'admin') {
    //     // Optionally redirect admin away, or allow them to view
    //   }
    // }

    return true;
  },

  // Get base path (handles different folder structures)
  getBasePath() {
    const path = window.location.pathname;
    
    // Determine depth
    if (path.includes('/admin/')) return '../../';
    if (path.includes('/student/')) return '../';
    if (path.includes('/auth/')) return '../';
    if (path.includes('/frontend/')) return '../';
    return './';
  },

  // Redirect after login
  redirectAfterLogin() {
    const returnTo = Auth.getReturnTo();
    
    if (returnTo) {
      window.location.href = returnTo;
      return;
    }

    // Default redirect by role
    const role = Auth.getUserRole();
    const basePath = this.getBasePath();
    
    if (role === 'admin') {
      window.location.href = basePath + 'admin/admin-dashboard.html';
    } else {
      window.location.href = basePath + 'student/dashboard.html';
    }
  },

  // Initialize route protection
  init() {
    // Run protection check
    this.protectRoute();
  }
};

// Export to window
window.Router = Router;

