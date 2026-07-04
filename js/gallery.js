// Product Gallery, Lens Zoom and Lightbox Engine

document.addEventListener('DOMContentLoaded', () => {
  initProductGallery();
});

function initProductGallery() {
  const gallery = document.querySelector('.product-gallery-wrapper');
  if (!gallery) return;
  
  const mainImg = gallery.querySelector('.product-main-img');
  const thumbs = gallery.querySelectorAll('.product-thumb');
  const zoomWindow = gallery.querySelector('.product-main-img-wrapper');
  
  if (!mainImg || !thumbs || !zoomWindow) return;
  
  // 1. Thumbnail Swapping
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active state
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      
      // Swap source
      const newSrc = thumb.getAttribute('data-large');
      mainImg.setAttribute('src', newSrc);
      mainImg.setAttribute('data-zoom', newSrc);
    });
  });
  
  // 2. High-precision Hover Zoom (Editorial lens-free zoom)
  zoomWindow.addEventListener('mousemove', (e) => {
    const rect = zoomWindow.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within container
    const y = e.clientY - rect.top;  // y coordinate within container
    
    // Convert to percentages
    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;
    
    mainImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    mainImg.style.transform = 'scale(2)';
  });
  
  zoomWindow.addEventListener('mouseleave', () => {
    mainImg.style.transform = 'scale(1)';
    mainImg.style.transformOrigin = 'center center';
  });
  
  // 3. Lightbox Overlay Trigger
  zoomWindow.addEventListener('click', () => {
    const currentSrc = mainImg.getAttribute('src');
    openLightbox(currentSrc);
  });
}

// Lightbox Creator and Controller
function openLightbox(src) {
  let lightbox = document.querySelector('#lightbox-overlay');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox-overlay';
    lightbox.className = 'lightbox-modal';
    
    lightbox.innerHTML = `
      <div class="lightbox-overlay-bg" onclick="closeLightbox()"></div>
      <span class="lightbox-close" onclick="closeLightbox()"><i class="ri-close-line"></i></span>
      <div class="lightbox-content">
        <img id="lightbox-image" src="" alt="Lightbox View">
      </div>
    `;
    
    document.body.appendChild(lightbox);
    
    // Add lightbox styles dynamically to body if not defined
    const style = document.createElement('style');
    style.textContent = `
      .lightbox-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1200;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
      }
      .lightbox-modal.active {
        opacity: 1;
        visibility: visible;
      }
      .lightbox-overlay-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
      }
      .lightbox-close {
        position: absolute;
        top: 40px;
        right: 40px;
        color: #FFFFFF;
        font-size: 2.2rem;
        cursor: pointer;
        z-index: 10;
        transition: color 0.3s;
      }
      .lightbox-close:hover {
        color: var(--accent);
      }
      .lightbox-content {
        position: relative;
        max-width: 90vw;
        max-height: 85vh;
        z-index: 2;
        transform: scale(0.9);
        transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
      }
      .lightbox-modal.active .lightbox-content {
        transform: scale(1);
      }
      .lightbox-content img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: var(--radius-sm);
        box-shadow: 0 10px 40px rgba(0,0,0,0.8);
      }
    `;
    document.head.appendChild(style);
  }
  
  const img = lightbox.querySelector('#lightbox-image');
  img.setAttribute('src', src);
  
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.querySelector('#lightbox-overlay');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Global exports
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.initProductGallery = initProductGallery;
