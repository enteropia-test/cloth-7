// Mock E-commerce Database & Catalog Logic

const PRODUCTS = [
  {
    id: 1,
    name: "Classic Silk Wrap Dress",
    brand: "Dior",
    category: "Women",
    price: 680,
    oldPrice: 850,
    discount: 20,
    rating: 4.8,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    colors: ["#E5E7EB", "#111111", "#C9A227"],
    sizes: ["XS", "S", "M", "L"],
    description: "Tailored from ultra-premium organic mulberry silk, this dress features an elegant wrap silhouette, adjustable waist tie, and a soft flowy hemline. A classic luxury statement for evening wear.",
    specs: {
      "Material": "100% Organic Mulberry Silk",
      "Fit": "Regular Tailored Fit",
      "Care": "Dry clean only",
      "Country": "Italy"
    },
    reviews: [
      { author: "Evelyn R.", rating: 5, comment: "Fabulous drape. The silk feels absolutely divine against the skin.", date: "2026-05-12" },
      { author: "Sofia M.", rating: 4, comment: "Beautiful wrap dress, fits perfectly. The gold detail on the belt is lovely.", date: "2026-06-01" }
    ]
  },
  {
    id: 2,
    name: "Tailored Cashmere Coat",
    brand: "COS",
    category: "Women",
    price: 490,
    oldPrice: null,
    discount: 0,
    rating: 4.9,
    stockStatus: "Low Stock",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
    colors: ["#1F2937", "#111111", "#9CA3AF"],
    sizes: ["S", "M", "L"],
    description: "An elegant winter essential crafted from 100% Mongolian cashmere. Featuring clean minimalist lines, structural shoulder pads, and a premium double-breasted button closure.",
    specs: {
      "Material": "100% Mongolian Cashmere",
      "Fit": "Structured Oversized Fit",
      "Care": "Specialist dry clean only",
      "Country": "Portugal"
    },
    reviews: [
      { author: "Isabella K.", rating: 5, comment: "Super warm and incredibly soft. Classic COS aesthetic.", date: "2026-04-20" }
    ]
  },
  {
    id: 3,
    name: "Minimalist Linen Blazer",
    brand: "Calvin Klein",
    category: "Men",
    price: 320,
    oldPrice: 400,
    discount: 20,
    rating: 4.5,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    colors: ["#F3F4F6", "#1F2937"],
    sizes: ["M", "L", "XL"],
    description: "A summer-ready deconstructed blazer tailored from breathable French linen. Designed with notch lapels, patch pockets, and premium horn buttons.",
    specs: {
      "Material": "100% French Linen",
      "Fit": "Slim Tailored Fit",
      "Care": "Dry clean or hand wash cold",
      "Country": "Spain"
    },
    reviews: [
      { author: "Marcus T.", rating: 4, comment: "Lightweight and perfect for summer business casual.", date: "2026-06-15" }
    ]
  },
  {
    id: 4,
    name: "Monogram leather Tote Bag",
    brand: "Louis Vuitton",
    category: "Accessories",
    price: 1250,
    oldPrice: null,
    discount: 0,
    rating: 5.0,
    stockStatus: "Low Stock",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#C9A227"],
    sizes: ["One Size"],
    description: "Crafted from fine-grain Italian calf leather featuring our hand-embossed signature monogram. Complete with polished brass hardware and a spacious suede-lined interior.",
    specs: {
      "Material": "100% Calf Leather & Brass Hardware",
      "Dimensions": "35cm x 28cm x 15cm",
      "Care": "Wipe with soft leather conditioner",
      "Country": "France"
    },
    reviews: [
      { author: "Diana P.", rating: 5, comment: "An absolute masterpiece. Holds everything beautifully.", date: "2026-05-30" }
    ]
  },
  {
    id: 5,
    name: "Classic Chelsea Leather Boots",
    brand: "Zara",
    category: "Men",
    price: 180,
    oldPrice: 240,
    discount: 25,
    rating: 4.4,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#8B5A2B"],
    sizes: ["40", "41", "42", "43", "44"],
    description: "Sleek Chelsea boots in polished calfskin leather. Featuring elasticated side panels, a rear pull tab, and a durable rubber-injected leather sole for all-day comfort.",
    specs: {
      "Material": "Full-grain Calf Leather",
      "Sole": "Injected Rubber & Leather",
      "Care": "Polish regularly with leather cream",
      "Country": "Portugal"
    },
    reviews: [
      { author: "David G.", rating: 4, comment: "Very comfortable once broken in. Looks great with denim.", date: "2026-05-18" }
    ]
  },
  {
    id: 6,
    name: "Structured Wool Blend Suit",
    brand: "Gucci",
    category: "Men",
    price: 1850,
    oldPrice: null,
    discount: 0,
    rating: 5.0,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#1F2937"],
    sizes: ["48", "50", "52", "54"],
    description: "A formal masterpiece. Made from fine combed wool with subtle satin lapels. An Italian sartorial staple designed to command presence.",
    specs: {
      "Material": "80% Wool, 20% Silk",
      "Fit": "Tailored Slim Fit",
      "Care": "Professional Dry Clean Only",
      "Country": "Italy"
    },
    reviews: [
      { author: "Luigi B.", rating: 5, comment: "Incredible attention to detail. Absolute perfection from Gucci.", date: "2026-06-25" }
    ]
  },
  {
    id: 7,
    name: "Gold-Plated Statement Watch",
    brand: "Calvin Klein",
    category: "Accessories",
    price: 350,
    oldPrice: 420,
    discount: 15,
    rating: 4.6,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=600&q=80",
    colors: ["#C9A227", "#E5E7EB"],
    sizes: ["One Size"],
    description: "A minimalist gold-plated analog watch with a sleek black watch dial and mesh link strap. Features a premium Japanese quartz movement.",
    specs: {
      "Movement": "Japanese Quartz",
      "Plating": "18K Yellow Gold Plating",
      "Water Resistance": "3 ATM (30m)",
      "Warranty": "2 Years"
    },
    reviews: [
      { author: "Liam S.", rating: 5, comment: "Matches everything. Looks more expensive than it is.", date: "2026-06-08" }
    ]
  },
  {
    id: 8,
    name: "Luxury Silk Printed Scarf",
    brand: "Dior",
    category: "Accessories",
    price: 280,
    oldPrice: null,
    discount: 0,
    rating: 4.7,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    colors: ["#E5E7EB", "#C9A227", "#111111"],
    sizes: ["One Size"],
    description: "Beautifully printed square silk scarf. Features hand-rolled edges and a custom illustration drawn exclusively in the Dior Paris atelier.",
    specs: {
      "Material": "100% Silk Twill",
      "Dimensions": "90cm x 90cm",
      "Care": "Dry clean only",
      "Country": "France"
    },
    reviews: [
      { author: "Sophie L.", rating: 4, comment: "Exquisite printing quality. Can be styled in so many ways.", date: "2026-04-29" }
    ]
  },
  {
    id: 9,
    name: "Kids Cashmere Knit Sweater",
    brand: "Zara",
    category: "Kids",
    price: 95,
    oldPrice: 120,
    discount: 20,
    rating: 4.5,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
    colors: ["#9CA3AF", "#F3F4F6"],
    sizes: ["2Y", "4Y", "6Y", "8Y"],
    description: "Keep them warm in ultimate luxury. Crafted from premium organic cashmere blend, designed with elastic rib cuffs and necklines to ensure comfort.",
    specs: {
      "Material": "70% Cotton, 30% Cashmere",
      "Weight": "Light-medium",
      "Care": "Gentle hand wash",
      "Country": "Turkey"
    },
    reviews: [
      { author: "Emily J.", rating: 5, comment: "Super soft. Doesn't irritate my daughter's skin.", date: "2026-05-02" }
    ]
  },
  {
    id: 10,
    name: "Retro Luxury Sneakers",
    brand: "Nike",
    category: "Accessories",
    price: 220,
    oldPrice: null,
    discount: 0,
    rating: 4.8,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    colors: ["#EF4444", "#111111", "#FFFFFF"],
    sizes: ["39", "40", "41", "42", "43"],
    description: "Premium leather retro sneakers with suede overlays. Highlighted with iconic accent trims and cushioned footbeds for supreme street style comfort.",
    specs: {
      "Material": "Premium Cow Leather & Suede",
      "Insole": "OrthoLite Comfort Foam",
      "Sole": "100% Vulcanized Rubber",
      "Country": "Vietnam"
    },
    reviews: [
      { author: "John K.", rating: 5, comment: "Outstanding sneaker design. The red pops beautifully.", date: "2026-06-18" }
    ]
  },
  {
    id: 11,
    name: "Minimalist Ribbed Cardigan",
    brand: "COS",
    category: "Women",
    price: 160,
    oldPrice: 190,
    discount: 15,
    rating: 4.6,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#E5E7EB"],
    sizes: ["XS", "S", "M", "L"],
    description: "Knitted from soft, structured merino wool blend. Features a ribbed texture throughout, deep V-neck, and tortoiseshell-effect buttons.",
    specs: {
      "Material": "80% Merino Wool, 20% Recycled Nylon",
      "Weight": "Medium",
      "Care": "Hand wash dry flat",
      "Country": "China"
    },
    reviews: [
      { author: "Marie P.", rating: 4, comment: "Very flattering fit. A clean basic for winter.", date: "2026-05-24" }
    ]
  },
  {
    id: 12,
    name: "Structured Cotton Trench Coat",
    brand: "Dior",
    category: "Women",
    price: 980,
    oldPrice: null,
    discount: 0,
    rating: 4.9,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    colors: ["#C9A227", "#111111"],
    sizes: ["S", "M", "L"],
    description: "The ultimate layering piece. Tailored from water-resistant combed gabardine. Features custom horn buckle belts and monogram-printed linings.",
    specs: {
      "Material": "100% Water-Resistant Gabardine Cotton",
      "Lining": "Viscose Custom Print",
      "Care": "Dry clean only",
      "Country": "France"
    },
    reviews: [
      { author: "Claire D.", rating: 5, comment: "Stunning craftsmanship. The lining is a beautiful surprise.", date: "2026-06-11" }
    ]
  },
  {
    id: 13,
    name: "Classic Tailored Trousers",
    brand: "Calvin Klein",
    category: "Men",
    price: 210,
    oldPrice: 280,
    discount: 25,
    rating: 4.3,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#1F2937"],
    sizes: ["30", "32", "34", "36"],
    description: "Slim-fit trousers tailored from premium stretch wool twill. Finished with blind-hem stitching, side pockets, and double belt loops.",
    specs: {
      "Material": "98% Combed Wool, 2% Elastane",
      "Rise": "Mid-rise Slim",
      "Care": "Dry clean",
      "Country": "Canada"
    },
    reviews: [
      { author: "Robert H.", rating: 4, comment: "Excellent fit. Perfect drape over dress shoes.", date: "2026-05-09" }
    ]
  },
  {
    id: 14,
    name: "Kids Luxury Knit Dress",
    brand: "Zara",
    category: "Kids",
    price: 85,
    oldPrice: null,
    discount: 0,
    rating: 4.4,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
    colors: ["#E5E7EB", "#C9A227"],
    sizes: ["4Y", "6Y", "8Y"],
    description: "Adorable knitted dress in fine merino blend. Soft, stretchy, and featuring cute gold scalloped edges.",
    specs: {
      "Material": "80% Merino Wool, 20% Cotton",
      "Fit": "A-line comfort stretch",
      "Care": "Hand wash cold",
      "Country": "Turkey"
    },
    reviews: [
      { author: "Alice M.", rating: 4, comment: "Very cute and soft dress. My daughter loves it.", date: "2026-05-14" }
    ]
  },
  {
    id: 15,
    name: "Oversized Minimalist Tee",
    brand: "COS",
    category: "Men",
    price: 65,
    oldPrice: 85,
    discount: 23,
    rating: 4.7,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#FFFFFF", "#E5E7EB"],
    sizes: ["S", "M", "L", "XL"],
    description: "Crafted from heavy organic cotton jersey. Cut in a contemporary oversized boxy fit with dropped shoulders and ribbed mock neck.",
    specs: {
      "Material": "100% Heavyweight Organic Cotton",
      "Weight": "280 GSM",
      "Care": "Machine wash warm",
      "Country": "Portugal"
    },
    reviews: [
      { author: "Jared P.", rating: 5, comment: "Best heavy tee I own. Structured, neck stays tight.", date: "2026-06-03" }
    ]
  },
  {
    id: 16,
    name: "Luxury Calfskin Belt",
    brand: "Gucci",
    category: "Accessories",
    price: 390,
    oldPrice: null,
    discount: 0,
    rating: 4.9,
    stockStatus: "In Stock",
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#8B5A2B"],
    sizes: ["85", "90", "95", "100"],
    description: "Exquisite calfskin belt featuring gold-toned double G buckle. The perfect premium accent piece for denim or dress trousers.",
    specs: {
      "Material": "100% Full-grain Calf Leather",
      "Hardware": "Gold-toned brass finish",
      "Width": "3.5cm",
      "Country": "Italy"
    },
    reviews: [
      { author: "Marco R.", rating: 5, comment: "Timeless accessory. Gucci calfskin is incredibly durable.", date: "2026-06-20" }
    ]
  }
];

// Helper to render HTML card template
function createProductCardHTML(product) {
  const isWishlisted = isItemWishlisted(product.id);
  const heartIconClass = isWishlisted ? 'ri-heart-fill' : 'ri-heart-line';
  const heartActiveColor = isWishlisted ? 'style="color: var(--danger);"' : '';
  const discountBadge = product.discount > 0 ? `<div class="product-badge">-${product.discount}%</div>` : '';
  const oldPriceHTML = product.oldPrice ? `<span class="product-oldprice">$${product.oldPrice}</span>` : '';
  
  // Render stars
  let starsHTML = '';
  const fullStars = Math.floor(product.rating);
  for (let i = 1; i <= 5; i++) {
    starsHTML += `<i class="ri-star-line ${i <= fullStars ? 'active' : ''}"></i>`;
  }

  return `
    <div class="product-card reveal reveal-up reveal-zoom" data-id="${product.id}">
      <div class="product-image-container hover-zoom-wrapper">
        ${discountBadge}
        <a href="product.html?id=${product.id}">
          <img class="product-img product-img-primary" src="${product.image}" alt="${product.name}" loading="lazy">
          <img class="product-img product-img-hover" src="${product.hoverImage || product.image}" alt="${product.name}" loading="lazy">
        </a>
        <div class="product-actions-overlay">
          <button class="action-circle-btn quickview-btn" onclick="openQuickView(${product.id})" title="Quick View">
            <i class="ri-eye-line"></i>
          </button>
          <button class="action-circle-btn cart-add-btn ripple" onclick="quickAddToCart(this, ${product.id})" title="Add to Cart">
            <i class="ri-shopping-bag-line"></i>
          </button>
        </div>
        <button class="wishlist-toggle-btn clickable" onclick="toggleProductWishlist(this, ${product.id})" title="Add to Wishlist">
          <i class="${heartIconClass}" ${heartActiveColor}></i>
        </button>
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h4 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h4>
        <div class="product-meta">
          <div class="stars">${starsHTML}</div>
          <div class="product-price-wrapper">
            <span class="product-price">$${product.price}</span>
            ${oldPriceHTML}
          </div>
        </div>
      </div>
    </div>
  `;
}

// Check Wishlist Status
function isItemWishlisted(id) {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  return wishlist.some(item => item.id === id);
}

// Add to wishlist toggle
function toggleProductWishlist(btn, id) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const foundIndex = wishlist.findIndex(item => item.id === id);
  const icon = btn.querySelector('i');
  
  if (foundIndex > -1) {
    wishlist.splice(foundIndex, 1);
    icon.className = 'ri-heart-line';
    icon.style.color = '';
    showToast("Removed from wishlist.", "danger");
  } else {
    const product = PRODUCTS.find(p => p.id === id);
    wishlist.push(product);
    icon.className = 'ri-heart-fill';
    icon.style.color = 'var(--danger)';
    showToast("Added to wishlist.", "success");
  }
  
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  if (window.syncWishlistBadge) window.syncWishlistBadge();
  if (typeof renderWishlistPage === 'function') renderWishlistPage();
}

// Quick Add to Cart
function quickAddToCart(btn, id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      brand: product.brand,
      image: product.image,
      color: product.colors[0], // default
      size: product.sizes[0], // default
      quantity: 1
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  if (window.syncCartBadge) window.syncCartBadge();
  
  // Play particle fly animation
  if (window.playAddToCartAnim) {
    window.playAddToCartAnim(btn, '#cart-badge');
  }
  
  showToast(`"${product.name}" added to cart!`, 'success');
}

// Quick View Modal
function openQuickView(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  
  let modal = document.querySelector('#quickview-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'quickview-modal';
    modal.className = 'modal';
    document.body.appendChild(modal);
  }
  
  // Render options lists
  const colorsHTML = product.colors.map((c, i) => 
    `<div class="color-option ${i === 0 ? 'active' : ''}" style="background-color: ${c}" data-color="${c}"></div>`
  ).join('');
  
  const sizesHTML = product.sizes.map((s, i) => 
    `<div class="size-option ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</div>`
  ).join('');

  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-container">
      <span class="modal-close" onclick="closeModal('#quickview-modal')"><i class="ri-close-line"></i></span>
      <div class="quickview-grid">
        <div class="quickview-gallery">
          <img class="quickview-img" src="${product.image}" alt="${product.name}">
        </div>
        <div class="quickview-info">
          <span class="quickview-brand">${product.brand}</span>
          <h2 class="quickview-title">${product.name}</h2>
          <div class="quickview-price-wrapper">
            <span class="quickview-price">$${product.price}</span>
            ${product.oldPrice ? `<span class="quickview-oldprice">$${product.oldPrice}</span>` : ''}
          </div>
          <p class="quickview-description">${product.description}</p>
          
          <div class="quickview-options">
            <div class="quickview-option-title">Color</div>
            <div class="quickview-colors">${colorsHTML}</div>
            
            <div class="quickview-option-title" style="margin-top:15px;">Size</div>
            <div class="quickview-sizes">${sizesHTML}</div>
          </div>
          
          <div class="quickview-actions">
            <div class="quantity-control">
              <button class="qty-btn" onclick="updateQuickQty(-1)">-</button>
              <input type="number" class="qty-input" id="quick-qty" value="1" min="1">
              <button class="qty-btn" onclick="updateQuickQty(1)">+</button>
            </div>
            <button class="btn btn-primary ripple" style="flex-grow:1;" onclick="addQuickViewToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Set active events
  const modalColors = modal.querySelectorAll('.color-option');
  modalColors.forEach(item => {
    item.addEventListener('click', () => {
      modalColors.forEach(c => c.classList.remove('active'));
      item.classList.add('active');
    });
  });
  
  const modalSizes = modal.querySelectorAll('.size-option');
  modalSizes.forEach(item => {
    item.addEventListener('click', () => {
      modalSizes.forEach(s => s.classList.remove('active'));
      item.classList.add('active');
    });
  });
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function updateQuickQty(val) {
  const input = document.querySelector('#quick-qty');
  if (!input) return;
  let cur = parseInt(input.value) || 1;
  cur += val;
  if (cur < 1) cur = 1;
  input.value = cur;
}

function addQuickViewToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  
  const qty = parseInt(document.querySelector('#quick-qty').value) || 1;
  const color = document.querySelector('.color-option.active').getAttribute('data-color');
  const size = document.querySelector('.size-option.active').getAttribute('data-size');
  
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === id && item.color === color && item.size === size);
  
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      brand: product.brand,
      image: product.image,
      color: color,
      size: size,
      quantity: qty
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  if (window.syncCartBadge) window.syncCartBadge();
  closeModal('#quickview-modal');
  showToast(`"${product.name}" added to cart!`, 'success');
}

function closeModal(selector) {
  const modal = document.querySelector(selector);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Global Exports
window.PRODUCTS = PRODUCTS;
window.createProductCardHTML = createProductCardHTML;
window.toggleProductWishlist = toggleProductWishlist;
window.quickAddToCart = quickAddToCart;
window.openQuickView = openQuickView;
window.updateQuickQty = updateQuickQty;
window.addQuickViewToCart = addQuickViewToCart;
window.closeModal = closeModal;
