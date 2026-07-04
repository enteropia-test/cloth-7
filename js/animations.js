// Animations and Scroll Effects Handler

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initParallaxEffects();
  initTiltCards();
});

// 1. Intersection Observer for Scroll Reveals
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.15 // trigger when 15% of element is visible
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once animated, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    revealElements.forEach(element => {
      element.classList.add('revealed');
    });
  }
}

// 2. Parallax mouse tracking on hover
function initParallaxEffects() {
  const parallaxContainers = document.querySelectorAll('.parallax-mouse');
  
  parallaxContainers.forEach(container => {
    const target = container.querySelector('.parallax-target');
    if (!target) return;
    
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element
      
      const moveX = ((x / rect.width) - 0.5) * 30;  // max 15px movement
      const moveY = ((y / rect.height) - 0.5) * 30; // max 15px movement
      
      target.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
    });
    
    container.addEventListener('mouseleave', () => {
      target.style.transform = 'translate(0, 0) scale(1)';
      target.style.transition = 'transform 0.5s ease-out';
    });
    
    container.addEventListener('mouseenter', () => {
      target.style.transition = 'none';
    });
  });
}

// 3. Card 3D tilt effects
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  
  cards.forEach(card => {
    const inner = card.querySelector('.tilt-inner');
    if (!inner) return;
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate rotation based on cursor offset
      const rotateX = ((rect.height / 2) - y) / 15; // Max ~10deg rotation
      const rotateY = (x - (rect.width / 2)) / 15;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      inner.style.transform = `translateZ(40px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      inner.style.transform = 'translateZ(0px)';
      card.style.transition = 'transform 0.5s ease-out';
      inner.style.transition = 'transform 0.5s ease-out';
    });
    
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
      inner.style.transition = 'none';
    });
  });
}

// Floating particle effect for "Add to Cart" animations
function playAddToCartAnim(startElement, endSelector) {
  const endElement = document.querySelector(endSelector);
  if (!startElement || !endElement) return;
  
  const startRect = startElement.getBoundingClientRect();
  const endRect = endElement.getBoundingClientRect();
  
  const particle = document.createElement('div');
  particle.classList.add('cart-particle');
  
  // Set start position
  particle.style.left = `${startRect.left + startRect.width / 2 - 7.5}px`;
  particle.style.top = `${startRect.top + startRect.height / 2 - 7.5}px`;
  document.body.appendChild(particle);
  
  // Animate particle to cart icon coordinates
  setTimeout(() => {
    particle.style.transform = `translate(${endRect.left - startRect.left}px, ${endRect.top - startRect.top}px) scale(0.3)`;
    particle.style.opacity = '0';
  }, 50);
  
  // Cleanup
  setTimeout(() => {
    particle.remove();
  }, 850);
}

// Export particle animation globally
window.playAddToCartAnim = playAddToCartAnim;
