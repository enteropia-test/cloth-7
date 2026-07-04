// Global Main Javascript File

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initStickyHeader();
  initCustomCursor();
  initScrollProgress();
  initThemeToggler();
  initSearchModal();
  initMobileMenu();
  initBackToTop();
  initRippleEffect();
  syncCartBadge();
  syncWishlistBadge();
});

// 1. Loader screen handler
function initLoader() {
  const loader = document.querySelector('.loading-screen');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        document.body.style.overflowY = 'auto';
      }, 600); // Small delay to appreciate loading transition
    });
  }
}

// 2. Sticky Navbar on Scroll
function initStickyHeader() {
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
}

// 3. Custom Cursor Trackers
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  
  const follower = document.createElement('div');
  follower.classList.add('custom-cursor-follower');
  
  document.body.appendChild(cursor);
  document.body.appendChild(follower);
  
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });
  
  // Smooth delay for follower
  function updateFollower() {
    let dx = mouseX - followerX;
    let dy = mouseY - followerY;
    
    followerX += dx * 0.15;
    followerY += dy * 0.15;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(updateFollower);
  }
  updateFollower();
  
  // Custom cursor hover states
  const interactables = 'a, button, input[type="submit"], .color-option, .size-option, .clickable, i';
  
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactables)) {
      document.body.classList.add('hovering');
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactables)) {
      document.body.classList.remove('hovering');
    }
  });
}

// 4. Scroll Progress Indicator
function initScrollProgress() {
  const progressBarContainer = document.createElement('div');
  progressBarContainer.classList.add('scroll-progress-container');
  
  const progressBar = document.createElement('div');
  progressBar.classList.add('scroll-progress-bar');
  
  progressBarContainer.appendChild(progressBar);
  document.body.appendChild(progressBarContainer);
  
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = progress + '%';
    }
  });
}

// 5. Light/Dark Mode toggle
function initThemeToggler() {
  const toggleBtn = document.querySelector('#theme-toggle');
  if (!toggleBtn) return;
  
  // Check localstorage
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    updateThemeIcon(toggleBtn, 'dark');
  }
  
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    let theme = 'light';
    
    if (document.body.classList.contains('dark-theme')) {
      theme = 'dark';
    }
    
    localStorage.setItem('theme', theme);
    updateThemeIcon(toggleBtn, theme);
    showToast(`Switched to ${theme} theme.`, 'success');
  });
}

function updateThemeIcon(btn, theme) {
  const icon = btn.querySelector('i');
  if (!icon) return;
  if (theme === 'dark') {
    icon.className = 'ri-sun-line';
  } else {
    icon.className = 'ri-moon-line';
  }
}

// 6. Search Overlay Drawer
function initSearchModal() {
  const searchBtn = document.querySelector('#search-btn');
  const searchModal = document.querySelector('#search-modal');
  const closeBtn = document.querySelector('#search-close');
  
  if (searchBtn && searchModal && closeBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      searchModal.classList.add('active');
      const input = searchModal.querySelector('input');
      if (input) setTimeout(() => input.focus(), 300);
      document.body.style.overflow = 'hidden';
    });
    
    closeBtn.addEventListener('click', () => {
      searchModal.classList.remove('active');
      document.body.style.overflow = '';
    });
    
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
}

// 7. Mobile Menu Hamburger Drawer
function initMobileMenu() {
  const hamburger = document.querySelector('#hamburger');
  const mobileMenu = document.querySelector('#mobile-menu');
  const mobileClose = document.querySelector('#mobile-menu-close');
  const overlay = document.querySelector('.mobile-menu-overlay');
  
  if (hamburger && mobileMenu && mobileClose && overlay) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    
    const closeMenu = () => {
      mobileMenu.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };
    
    mobileClose.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
  }
}

// 8. Back to Top scroll control
function initBackToTop() {
  const btn = document.querySelector('#back-to-top');
  if (btn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 9. Button Ripple Effects
function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    
    const rect = btn.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple-effect');
    
    // Remove existing ripple
    const ripple = btn.querySelector('.ripple-effect');
    if (ripple) {
      ripple.remove();
    }
    
    btn.appendChild(circle);
  });
}

// 10. Global Toast System
window.showToast = function(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.classList.add('toast-container');
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconClass = 'ri-checkbox-circle-line';
  if (type === 'danger') iconClass = 'ri-error-warning-line';
  
  toast.innerHTML = `
    <i class="${iconClass}" style="color: ${type === 'success' ? 'var(--success)' : 'var(--danger)'}; font-size: 1.2rem;"></i>
    <div class="toast-message">${message}</div>
    <div class="toast-progress">
      <div class="toast-progress-bar"></div>
    </div>
  `;
  
  container.appendChild(toast);
  
  // Remove toast after 4s
  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    toast.style.transition = 'transform 0.5s ease-in';
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
};

// 11. Synchronize navbar badges
function syncCartBadge() {
  const badge = document.querySelector('#cart-badge');
  if (!badge) return;
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

function syncWishlistBadge() {
  const badge = document.querySelector('#wishlist-badge');
  if (!badge) return;
  const wishlistItems = JSON.parse(localStorage.getItem('wishlist')) || [];
  const count = wishlistItems.length;
  
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

// Global Exports
window.syncCartBadge = syncCartBadge;
window.syncWishlistBadge = syncWishlistBadge;
