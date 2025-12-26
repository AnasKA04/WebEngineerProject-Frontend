// Navigation module for BookSwap
// Handles navigation setup, active links, and logout

const Nav = {
  // Initialize navigation
  init() {
    this.updateNavigation();
    this.setupLogout();
    this.setupActiveLinks();
  },

  // Update navigation based on auth state
  updateNavigation() {
    const isLoggedIn = Auth.isLoggedIn();
    const user = Auth.getCurrentUser();
    const role = Auth.getUserRole();

    // Update profile dropdown name
    const profileNameElements = document.querySelectorAll('[data-profile-name]');
    profileNameElements.forEach(el => {
      if (user) {
        el.textContent = user.name || 'User';
      } else {
        el.textContent = 'Guest';
      }
    });

    // Show/hide admin link
    const adminLinks = document.querySelectorAll('[data-admin-link]');
    adminLinks.forEach(link => {
      if (role === 'admin') {
        link.style.display = '';
      } else {
        link.style.display = 'none';
      }
    });

    // Show/hide auth links
    const authLinks = document.querySelectorAll('[data-auth-link]');
    authLinks.forEach(link => {
      link.style.display = isLoggedIn ? 'none' : '';
    });

    // Show/hide protected links
    const protectedLinks = document.querySelectorAll('[data-protected-link]');
    protectedLinks.forEach(link => {
      link.style.display = isLoggedIn ? '' : 'none';
    });

    // Update message and proposal badges
    if (isLoggedIn && typeof updateBadges === 'function') {
      updateBadges();
    }
  },

  // Setup logout functionality
  setupLogout() {
    const logoutButtons = document.querySelectorAll('[data-logout]');
    logoutButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
          Auth.logout();
          window.location.href = this.getBasePath() + 'auth/login.html';
        }
      });
    });

    // Also handle logout links
    const logoutLinks = document.querySelectorAll('a[href*="logout"], a[href*="login.html"]');
    logoutLinks.forEach(link => {
      if (link.getAttribute('data-logout') || link.textContent.toLowerCase().includes('logout')) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          if (confirm('Are you sure you want to logout?')) {
            Auth.logout();
            window.location.href = this.getBasePath() + 'auth/login.html';
          }
        });
      }
    });
  },

  // Set active navigation link
  setupActiveLinks() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      // Normalize paths for comparison
      const linkPath = this.normalizePath(href);
      const current = this.normalizePath(currentPath);

      // Remove active class from all
      link.classList.remove('active');

      // Check if this link matches current page
      if (linkPath && current) {
        if (current.includes(linkPath) || this.pathsMatch(current, linkPath)) {
          link.classList.add('active');
        }
      }
    });
  },

  // Normalize path for comparison
  normalizePath(path) {
    if (!path) return '';
    // Remove query strings and hashes
    path = path.split('?')[0].split('#')[0];
    // Remove leading/trailing slashes
    path = path.replace(/^\/+|\/+$/g, '');
    // Handle relative paths
    if (path.startsWith('../')) {
      path = path.replace(/^\.\.\//g, '');
    }
    if (path.startsWith('./')) {
      path = path.replace(/^\.\//g, '');
    }
    return path.toLowerCase();
  },

  // Check if paths match
  pathsMatch(current, link) {
    // Exact match
    if (current === link) return true;
    
    // Check if current path contains link path or vice versa
    const currentParts = current.split('/');
    const linkParts = link.split('/');
    
    // Match last significant part
    if (currentParts.length > 0 && linkParts.length > 0) {
      const currentLast = currentParts[currentParts.length - 1];
      const linkLast = linkParts[linkParts.length - 1];
      if (currentLast && linkLast && currentLast === linkLast) {
        return true;
      }
    }
    
    return false;
  },

  // Get base path
  getBasePath() {
    const path = window.location.pathname;
    
    if (path.includes('/admin/')) return '../../';
    if (path.includes('/student/')) return '../';
    if (path.includes('/auth/')) return '../';
    if (path.includes('/frontend/')) return '../';
    return './';
  }
};

// Export to window
window.Nav = Nav;

