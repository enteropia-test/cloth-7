// Wishlist rendering and controls

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.wishlist-grid')) {
    renderWishlistPage();
  }
});

function renderWishlistPage() {
  const container = document.querySelector('.wishlist-grid');
  if (!container) return;
  
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  
  if (wishlist.length === 0) {
    container.style.display = 'block';
    container.innerHTML = `
      <div style="text-align: center; padding: 80px 0; width: 100%;">
        <i class="ri-heart-line" style="font-size: 3rem; color: var(--accent); margin-bottom: 15px; display: block;"></i>
        <h3 style="font-family: var(--font-body); font-weight: 500; font-size: 1.2rem; margin-bottom: 20px;">Your wishlist is currently empty.</h3>
        <a href="shop.html" class="btn btn-primary">Discover Trends</a>
      </div>
    `;
    return;
  }
  
  container.style.display = 'grid';
  container.innerHTML = wishlist.map(product => {
    // Generate card markup
    return createProductCardHTML(product);
  }).join('');
  
  // Re-run animation reveal checks for newly added items
  if (typeof initScrollReveal === 'function') {
    initScrollReveal();
  }
}

// Export render function globally
window.renderWishlistPage = renderWishlistPage;
