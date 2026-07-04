// Cart Management & Calculations

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.cart-page-wrapper')) {
    renderCartPage();
  }
  if (document.querySelector('.checkout-steps-wrapper')) {
    initCheckoutPage();
  }
});

// Get Cart Items
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save Cart Items
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  if (window.syncCartBadge) window.syncCartBadge();
}

// Add Item from Product Detail Page
function addToCart(product, quantity, color, size) {
  let cart = getCart();
  const existingIndex = cart.findIndex(item => 
    item.id === product.id && 
    item.color === color && 
    item.size === size
  );
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      brand: product.brand,
      image: product.image,
      color: color,
      size: size,
      quantity: quantity
    });
  }
  
  saveCart(cart);
  showToast(`"${product.name}" added to cart!`, 'success');
}

// Update Cart Quantity
function updateCartItemQty(id, color, size, change) {
  let cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === id && item.color === color && item.size === size);
  
  if (itemIndex > -1) {
    cart[itemIndex].quantity += change;
    
    // Remove item if quantity drops to 0
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
      showToast("Item removed from cart.", "danger");
    } else {
      showToast("Cart updated.", "success");
    }
    
    saveCart(cart);
    
    if (document.querySelector('.cart-page-wrapper')) {
      renderCartPage();
    } else if (typeof renderCheckoutSummary === 'function') {
      renderCheckoutSummary();
    }
  }
}

// Remove from Cart
function removeCartItem(id, color, size) {
  let cart = getCart();
  const filteredCart = cart.filter(item => !(item.id === id && item.color === color && item.size === size));
  
  saveCart(filteredCart);
  showToast("Item removed from cart.", "danger");
  
  if (document.querySelector('.cart-page-wrapper')) {
    renderCartPage();
  }
}

// Calculate Cart Totals
function calculateCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Coupon logic
  let discount = 0;
  const appliedCoupon = localStorage.getItem('appliedCoupon');
  if (appliedCoupon === 'LUXURY20') {
    discount = subtotal * 0.20; // 20% off
  } else if (appliedCoupon === 'GOLD50') {
    discount = Math.min(subtotal, 50); // Flat $50 off
  }
  
  const discountableSubtotal = subtotal - discount;
  const tax = discountableSubtotal * 0.08; // 8% Tax
  
  // Shipping: Free over $300, else $15
  let shipping = 15;
  if (subtotal === 0) {
    shipping = 0;
  } else if (subtotal > 300) {
    shipping = 0;
  }
  
  const total = discountableSubtotal + tax + shipping;
  
  return {
    subtotal: subtotal.toFixed(2),
    discount: discount.toFixed(2),
    shipping: shipping.toFixed(2),
    tax: tax.toFixed(2),
    total: total.toFixed(2)
  };
}

// Render Cart Page (cart.html)
function renderCartPage() {
  const cartTableBody = document.querySelector('#cart-table-body');
  const summaryBox = document.querySelector('#cart-summary-box');
  const cart = getCart();
  
  if (!cartTableBody) return;
  
  if (cart.length === 0) {
    cartTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 60px 0;">
          <i class="ri-shopping-bag-line" style="font-size: 3rem; color: var(--accent); margin-bottom: 15px; display: block;"></i>
          <h3 style="font-family: var(--font-body); font-weight: 500; font-size: 1.2rem; margin-bottom: 20px;">Your cart is currently empty.</h3>
          <a href="shop.html" class="btn btn-primary">Return to Shop</a>
        </td>
      </tr>
    `;
    if (summaryBox) summaryBox.style.display = 'none';
    return;
  }
  
  if (summaryBox) summaryBox.style.display = 'block';
  
  cartTableBody.innerHTML = cart.map(item => `
    <tr>
      <td class="cart-product-cell">
        <a href="product.html?id=${item.id}">
          <img src="${item.image}" alt="${item.name}">
        </a>
        <div>
          <h5><a href="product.html?id=${item.id}">${item.name}</a></h5>
          <span>Brand: ${item.brand}</span>
          <div class="cart-item-attributes">
            <span class="attr-pill">Size: ${item.size}</span>
            <span class="attr-pill">Color: <span class="color-dot" style="background-color: ${item.color}"></span></span>
          </div>
        </div>
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <div class="quantity-control" style="width: fit-content;">
          <button class="qty-btn" onclick="updateCartItemQty(${item.id}, '${item.color}', '${item.size}', -1)">-</button>
          <input type="number" class="qty-input" value="${item.quantity}" readonly>
          <button class="qty-btn" onclick="updateCartItemQty(${item.id}, '${item.color}', '${item.size}', 1)">+</button>
        </div>
      </td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button class="cart-delete-btn" onclick="removeCartItem(${item.id}, '${item.color}', '${item.size}')">
          <i class="ri-delete-bin-line"></i>
        </button>
      </td>
    </tr>
  `).join('');
  
  renderCartSummary();
}

function renderCartSummary() {
  const totals = calculateCartTotals();
  const summaryBox = document.querySelector('#cart-summary-box');
  if (!summaryBox) return;
  
  const couponText = localStorage.getItem('appliedCoupon') || '';
  
  summaryBox.innerHTML = `
    <h4>Order Summary</h4>
    <div class="summary-line">
      <span>Subtotal</span>
      <span>$${totals.subtotal}</span>
    </div>
    ${parseFloat(totals.discount) > 0 ? `
      <div class="summary-line discount">
        <span>Discount (${couponText})</span>
        <span>-$${totals.discount}</span>
      </div>
    ` : ''}
    <div class="summary-line">
      <span>Estimated Shipping</span>
      <span>${parseFloat(totals.shipping) === 0 ? 'FREE' : `$${totals.shipping}`}</span>
    </div>
    <div class="summary-line">
      <span>Sales Tax (8%)</span>
      <span>$${totals.tax}</span>
    </div>
    <hr class="summary-divider">
    <div class="summary-line total">
      <span>Grand Total</span>
      <span>$${totals.total}</span>
    </div>
    
    <div class="coupon-wrapper">
      <input type="text" id="coupon-code" placeholder="Enter Coupon Code (LUXURY20)" value="${couponText}">
      <button class="btn btn-outline" onclick="applyCouponCode()">Apply</button>
    </div>
    
    <a href="checkout.html" class="btn btn-primary ripple" style="width: 100%; margin-top: 20px;">Proceed to Checkout</a>
  `;
}

function applyCouponCode() {
  const input = document.querySelector('#coupon-code');
  if (!input) return;
  
  const code = input.value.trim().toUpperCase();
  if (code === 'LUXURY20' || code === 'GOLD50') {
    localStorage.setItem('appliedCoupon', code);
    showToast(`Coupon "${code}" applied successfully!`, 'success');
  } else if (code === '') {
    localStorage.removeItem('appliedCoupon');
    showToast("Coupon removed.", "success");
  } else {
    showToast("Invalid coupon code.", "danger");
    return;
  }
  
  renderCartPage();
}

// ----------------------------------------------------
// Multi-step Checkout Logic
// ----------------------------------------------------
let checkoutStep = 1;

function initCheckoutPage() {
  renderCheckoutSummary();
  showCheckoutStep(1);
}

function renderCheckoutSummary() {
  const container = document.querySelector('#checkout-summary-items');
  if (!container) return;
  
  const cart = getCart();
  const totals = calculateCartTotals();
  
  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="checkout-item-info">
        <h5>${item.name}</h5>
        <span>Size: ${item.size} | Qty: ${item.quantity}</span>
      </div>
      <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  `).join('');
  
  const orderCalculations = document.querySelector('#checkout-calculations');
  if (orderCalculations) {
    const couponText = localStorage.getItem('appliedCoupon') || '';
    orderCalculations.innerHTML = `
      <div class="summary-line"><span>Subtotal</span><span>$${totals.subtotal}</span></div>
      ${parseFloat(totals.discount) > 0 ? `<div class="summary-line discount"><span>Discount (${couponText})</span><span>-$${totals.discount}</span></div>` : ''}
      <div class="summary-line"><span>Shipping</span><span>${parseFloat(totals.shipping) === 0 ? 'FREE' : `$${totals.shipping}`}</span></div>
      <div class="summary-line"><span>Tax (8%)</span><span>$${totals.tax}</span></div>
      <hr class="summary-divider">
      <div class="summary-line total"><span>Total</span><span>$${totals.total}</span></div>
    `;
  }
}

function showCheckoutStep(step) {
  checkoutStep = step;
  
  // Hide all step contents
  const sections = document.querySelectorAll('.checkout-step-section');
  sections.forEach(s => s.classList.remove('active'));
  
  // Show target step content
  const activeSection = document.querySelector(`#checkout-step-${step}`);
  if (activeSection) activeSection.classList.add('active');
  
  // Update wizard headers
  const headers = document.querySelectorAll('.step-header-item');
  headers.forEach((h, index) => {
    if (index + 1 < step) {
      h.className = 'step-header-item completed';
    } else if (index + 1 === step) {
      h.className = 'step-header-item active';
    } else {
      h.className = 'step-header-item';
    }
  });
}

function checkoutNextStep() {
  if (checkoutStep === 1) {
    // Validate shipping form
    const form = document.querySelector('#shipping-form');
    if (form && !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    showCheckoutStep(2);
  } else if (checkoutStep === 2) {
    // Validate billing/payment form
    const form = document.querySelector('#payment-form');
    if (form && !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    showCheckoutStep(3);
  } else if (checkoutStep === 3) {
    // Finalize order
    localStorage.removeItem('cart');
    localStorage.removeItem('appliedCoupon');
    if (window.syncCartBadge) window.syncCartBadge();
    showCheckoutStep(4);
  }
}

function checkoutPrevStep() {
  if (checkoutStep > 1) {
    showCheckoutStep(checkoutStep - 1);
  }
}

// Global Exports
window.getCart = getCart;
window.addToCart = addToCart;
window.updateCartItemQty = updateCartItemQty;
window.removeCartItem = removeCartItem;
window.calculateCartTotals = calculateCartTotals;
window.renderCartPage = renderCartPage;
window.applyCouponCode = applyCouponCode;
window.checkoutNextStep = checkoutNextStep;
window.checkoutPrevStep = checkoutPrevStep;
