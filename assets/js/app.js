// Shared application functionality for BookSwap

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  // Initialize navigation (using Nav module if available, otherwise fallback)
  if (typeof Nav !== 'undefined') {
    Nav.init();
  } else {
    initNavigation();
  }
  
  initModals();
  initDropdowns();
  initTabs();
  updateBadges();
});

// ============================================
// Navigation (Fallback - used if Nav module not loaded)
// ============================================

function initNavigation() {
  // Set active nav link based on current page
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace(/^\//, '').replace('.html', ''))) {
      link.classList.add('active');
    }
  });
  
  // Hide admin link if user is not admin (check Auth if available)
  let userRole = null;
  if (typeof Auth !== 'undefined') {
    userRole = Auth.getUserRole();
  } else if (typeof currentUser !== 'undefined') {
    userRole = currentUser.role;
  }
  
  if (userRole !== 'admin') {
    const adminLink = document.querySelector('[data-admin-link]');
    if (adminLink) {
      adminLink.style.display = 'none';
    }
  }
}

// ============================================
// Modals
// ============================================

function initModals() {
  // Open modal
  document.querySelectorAll('[data-modal-open]').forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.getAttribute('data-modal-open');
      openModal(modalId);
    });
  });
  
  // Close modal
  document.querySelectorAll('[data-modal-close]').forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.getAttribute('data-modal-close');
      closeModal(modalId);
    });
  });
  
  // Close on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        const modal = this.querySelector('.modal');
        if (modal) {
          const modalId = modal.id;
          closeModal(modalId);
        }
      }
    });
  });
  
  // Close on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal-overlay.show');
      if (openModal) {
        const modal = openModal.querySelector('.modal');
        if (modal) {
          closeModal(modal.id);
        }
      }
    }
  });
}

function openModal(modalId) {
  const overlay = document.querySelector(`[data-modal="${modalId}"]`);
  if (overlay) {
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus first input or close button
    const firstInput = overlay.querySelector('input, textarea, select, button');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  }
}

function closeModal(modalId) {
  const overlay = document.querySelector(`[data-modal="${modalId}"]`);
  if (overlay) {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// ============================================
// Dropdowns
// ============================================

function initDropdowns() {
  document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.stopPropagation();
      const menu = this.nextElementSibling;
      if (menu && menu.classList.contains('dropdown-menu')) {
        // Close all other dropdowns
        document.querySelectorAll('.dropdown-menu.show').forEach(openMenu => {
          if (openMenu !== menu) {
            openMenu.classList.remove('show');
          }
        });
        menu.classList.toggle('show');
      }
    });
  });
  
  // Close dropdowns on outside click
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.profile-dropdown')) {
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
      });
    }
  });
}

// ============================================
// Tabs
// ============================================

function initTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const tabGroup = this.closest('.tabs-container') || document;
      const targetId = this.getAttribute('data-tab');
      
      // Remove active from all tabs in group
      tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tabGroup.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      
      // Add active to clicked tab and corresponding content
      this.classList.add('active');
      const content = tabGroup.querySelector(`#${targetId}`);
      if (content) {
        content.classList.add('active');
      }
    });
  });
}

// ============================================
// Badges
// ============================================

function updateBadges() {
  // Get current user - try Auth module first, then fallback to currentUser
  let userId = null;
  if (typeof Auth !== 'undefined' && Auth.isLoggedIn()) {
    const user = Auth.getCurrentUser();
    if (user) userId = user.id;
  } else if (typeof currentUser !== 'undefined') {
    userId = currentUser.id;
  }
  
  if (!userId) return;
  
  const unreadCount = getUnreadMessageCount(userId);
  const pendingCount = getPendingProposalCount(userId);
  
  // Update message badge
  const messageBadge = document.querySelector('[data-message-badge]');
  if (messageBadge) {
    if (unreadCount > 0) {
      messageBadge.textContent = unreadCount;
      messageBadge.style.display = 'inline-flex';
    } else {
      messageBadge.style.display = 'none';
    }
  }
  
  // Update proposal badge
  const proposalBadge = document.querySelector('[data-proposal-badge]');
  if (proposalBadge) {
    if (pendingCount > 0) {
      proposalBadge.textContent = pendingCount;
      proposalBadge.style.display = 'inline-flex';
    } else {
      proposalBadge.style.display = 'none';
    }
  }
}

// ============================================
// Form Validation
// ============================================

function validateForm(form) {
  let isValid = true;
  const errors = {};
  
  // Get all required fields
  form.querySelectorAll('[required]').forEach(field => {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    
    if (!value) {
      isValid = false;
      errors[fieldName] = 'This field is required';
      showFieldError(field, 'This field is required');
    } else {
      clearFieldError(field);
      
      // Additional validation
      if (field.type === 'email' && !isValidEmail(value)) {
        isValid = false;
        errors[fieldName] = 'Please enter a valid email address';
        showFieldError(field, 'Please enter a valid email address');
      }
      
      if (field.type === 'number' && parseFloat(value) <= 0) {
        isValid = false;
        errors[fieldName] = 'Please enter a valid number greater than 0';
        showFieldError(field, 'Please enter a valid number greater than 0');
      }
    }
  });
  
  return { isValid, errors };
}

function showFieldError(field, message) {
  clearFieldError(field);
  field.classList.add('error');
  const errorEl = document.createElement('span');
  errorEl.className = 'form-error';
  errorEl.textContent = message;
  field.parentElement.appendChild(errorEl);
}

function clearFieldError(field) {
  field.classList.remove('error');
  const errorEl = field.parentElement.querySelector('.form-error');
  if (errorEl) {
    errorEl.remove();
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============================================
// Utility Functions
// ============================================

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================================
// Filter & Search
// ============================================

function filterListings(listings, filters) {
  return listings.filter(listing => {
    // Search text
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const searchableText = [
        listing.title,
        listing.author,
        listing.courseCode,
        listing.category,
        listing.description
      ].join(' ').toLowerCase();
      
      if (!searchableText.includes(searchLower)) {
        return false;
      }
    }
    
    // Type filter
    if (filters.type && filters.type !== 'all' && listing.type !== filters.type) {
      return false;
    }
    
    // Category filter
    if (filters.category && filters.category !== 'all' && listing.category !== filters.category) {
      return false;
    }
    
    // Course code filter
    if (filters.courseCode && filters.courseCode !== 'all' && listing.courseCode !== filters.courseCode) {
      return false;
    }
    
    // Condition filter
    if (filters.condition && filters.condition !== 'all' && listing.condition !== filters.condition) {
      return false;
    }
    
    // Status filter (default to available only)
    if (filters.status && filters.status !== 'all' && listing.status !== filters.status) {
      return false;
    }
    
    return true;
  });
}

function sortListings(listings, sortBy) {
  const sorted = [...listings];
  
  switch (sortBy) {
    case 'newest':
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'oldest':
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      break;
    case 'price-low':
      sorted.sort((a, b) => {
        if (a.type !== 'sell') return 1;
        if (b.type !== 'sell') return -1;
        return (a.price || 0) - (b.price || 0);
      });
      break;
    case 'price-high':
      sorted.sort((a, b) => {
        if (a.type !== 'sell') return -1;
        if (b.type !== 'sell') return 1;
        return (b.price || 0) - (a.price || 0);
      });
      break;
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }
  
  return sorted;
}

// ============================================
// Pagination
// ============================================

function paginateItems(items, page, perPage = 12) {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return {
    items: items.slice(start, end),
    totalPages: Math.ceil(items.length / perPage),
    currentPage: page,
    totalItems: items.length
  };
}

// ============================================
// Export for use in other scripts
// ============================================

window.BookSwap = {
  openModal,
  closeModal,
  validateForm,
  formatDate,
  formatCurrency,
  filterListings,
  sortListings,
  paginateItems,
  debounce,
  updateBadges
};

