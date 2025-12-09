/**
 * AI Drug Repurposing Platform
 * Main Application JavaScript
 */

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      mainNav.classList.toggle('header__nav--open');
      
      // Toggle aria-expanded
      const isExpanded = mainNav.classList.contains('header__nav--open');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });
  }
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.header__container') && mainNav) {
      mainNav.classList.remove('header__nav--open');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
  
  // Theme toggle (if implemented)
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
});

// Utility functions
const utils = {
  // Format date
  formatDate: function(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  },
  
  // Format time
  formatTime: function(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },
  
  // Debounce function
  debounce: function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },
  
  // Show toast notification
  showToast: function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <div class="toast__content">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
      </div>
    `;
    
    // Add styles if not already present
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        .toast {
          position: fixed;
          top: 80px;
          right: 20px;
          background: white;
          padding: 1rem 1.5rem;
          border-radius: 0.75rem;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          z-index: 10000;
          animation: slideInRight 0.3s ease-out;
          border-left: 4px solid;
        }
        .toast--success { border-color: #10B981; }
        .toast--error { border-color: #EF4444; }
        .toast--info { border-color: #3B82F6; }
        .toast__content {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 500;
        }
        .toast--success i { color: #10B981; }
        .toast--error i { color: #EF4444; }
        .toast--info i { color: #3B82F6; }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },
  
  // Generate unique ID
  generateId: function() {
    return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },
  
  // Save to localStorage
  saveToStorage: function(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      return false;
    }
  },
  
  // Load from localStorage
  loadFromStorage: function(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Failed to load from localStorage:', e);
      return defaultValue;
    }
  }
};

// Export utils globally
window.utils = utils;

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#!') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe cards and sections
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.card, .features__card, .info-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    observer.observe(el);
  });
});

// Form validation helper
window.validateForm = function(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  
  const inputs = form.querySelectorAll('[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add('form-input--error');
      
      // Show error message
      let errorMsg = input.parentElement.querySelector('.form-error');
      if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'form-error';
        errorMsg.textContent = 'This field is required';
        input.parentElement.appendChild(errorMsg);
      }
    } else {
      input.classList.remove('form-input--error');
      const errorMsg = input.parentElement.querySelector('.form-error');
      if (errorMsg) errorMsg.remove();
    }
  });
  
  return isValid;
};

// Theme toggle function
window.toggleTheme = function() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  utils.showToast(`Switched to ${newTheme} mode`, 'success');
};

// Console welcome message
console.log('%c🧬 AI Drug Repurposing Platform', 'font-size: 20px; font-weight: bold; color: #0EA5E9;');
console.log('%cBuilt for EY TechAthon 6.0 by Mridul Kalra', 'font-size: 12px; color: #64748B;');
console.log('%cPowered by: GPT-4 • CrewAI • PubMed • ClinicalTrials.gov', 'font-size: 11px; color: #94A3B8;');
