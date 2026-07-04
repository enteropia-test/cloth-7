// Responsive Custom Slider Engine (Vanilla JS)

class CustomSlider {
  constructor(container, options = {}) {
    this.container = document.querySelector(container);
    if (!this.container) return;
    
    this.track = this.container.querySelector('.slider-track');
    this.slides = Array.from(this.track.children);
    this.nextBtn = this.container.querySelector('.slider-next');
    this.prevBtn = this.container.querySelector('.slider-prev');
    this.dotsContainer = this.container.querySelector('.slider-dots');
    
    this.itemsPerScreen = options.itemsPerScreen || { xl: 4, lg: 3, md: 2, sm: 1 };
    this.autoplay = options.autoplay !== undefined ? options.autoplay : true;
    this.autoplaySpeed = options.autoplaySpeed || 4000;
    
    this.currentIndex = 0;
    this.visibleItems = 4;
    this.dots = [];
    this.autoplayTimer = null;
    
    this.init();
  }
  
  init() {
    this.updateVisibleItems();
    this.setupDots();
    this.updateSlider();
    
    // Event listeners
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.next();
        this.resetAutoplay();
      });
    }
    
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prev();
        this.resetAutoplay();
      });
    }
    
    window.addEventListener('resize', () => {
      this.updateVisibleItems();
      this.setupDots();
      this.updateSlider();
    });
    
    // Autoplay
    this.startAutoplay();
    
    // Hover pause
    this.container.addEventListener('mouseenter', () => this.stopAutoplay());
    this.container.addEventListener('mouseleave', () => this.startAutoplay());
  }
  
  updateVisibleItems() {
    const width = window.innerWidth;
    if (width >= 1200) {
      this.visibleItems = this.itemsPerScreen.xl;
    } else if (width >= 992) {
      this.visibleItems = this.itemsPerScreen.lg;
    } else if (width >= 768) {
      this.visibleItems = this.itemsPerScreen.md;
    } else {
      this.visibleItems = this.itemsPerScreen.sm;
    }
    
    // Style tracks and slide widths
    const slideWidth = 100 / this.visibleItems;
    this.slides.forEach(slide => {
      slide.style.flex = `0 0 ${slideWidth}%`;
      slide.style.maxWidth = `${slideWidth}%`;
    });
  }
  
  setupDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = '';
    this.dots = [];
    
    const pageCount = Math.max(1, this.slides.length - this.visibleItems + 1);
    
    if (pageCount <= 1) return; // No dots needed if all fit on one screen
    
    for (let i = 0; i < pageCount; i++) {
      const dot = document.createElement('span');
      dot.classList.add('slider-dot');
      if (i === this.currentIndex) dot.classList.add('active');
      
      dot.addEventListener('click', () => {
        this.currentIndex = i;
        this.updateSlider();
        this.resetAutoplay();
      });
      
      this.dotsContainer.appendChild(dot);
      this.dots.push(dot);
    }
  }
  
  updateSlider() {
    const maxIndex = Math.max(0, this.slides.length - this.visibleItems);
    if (this.currentIndex > maxIndex) this.currentIndex = maxIndex;
    
    const translateAmount = this.currentIndex * (100 / this.visibleItems);
    this.track.style.transform = `translateX(-${translateAmount}%)`;
    
    // Update dots
    this.dots.forEach((dot, index) => {
      if (index === this.currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Button states
    if (this.prevBtn) {
      this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.3' : '1';
      this.prevBtn.style.pointerEvents = this.currentIndex === 0 ? 'none' : 'auto';
    }
    
    if (this.nextBtn) {
      this.nextBtn.style.opacity = this.currentIndex === maxIndex ? '0.3' : '1';
      this.nextBtn.style.pointerEvents = this.currentIndex === maxIndex ? 'none' : 'auto';
    }
  }
  
  next() {
    const maxIndex = Math.max(0, this.slides.length - this.visibleItems);
    if (this.currentIndex < maxIndex) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; // Wrap around
    }
    this.updateSlider();
  }
  
  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = Math.max(0, this.slides.length - this.visibleItems); // Wrap to end
    }
    this.updateSlider();
  }
  
  startAutoplay() {
    if (this.autoplay && !this.autoplayTimer) {
      this.autoplayTimer = setInterval(() => {
        this.next();
      }, this.autoplaySpeed);
    }
  }
  
  stopAutoplay() {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }
  
  resetAutoplay() {
    this.stopAutoplay();
    this.startAutoplay();
  }
}

// Infinite Brand Carousel cloned wrapper for seamless loop
function initBrandCarousel() {
  const marquee = document.querySelector('.brand-marquee-inner');
  if (!marquee) return;
  
  const content = marquee.innerHTML;
  // Duplicate content to allow seamless loop scrolling
  marquee.innerHTML = content + content + content;
}

// Initialize sliders after DOM elements are ready
document.addEventListener('DOMContentLoaded', () => {
  // Best Sellers slider (on Home Page)
  if (document.querySelector('#best-sellers-slider')) {
    new CustomSlider('#best-sellers-slider', {
      itemsPerScreen: { xl: 4, lg: 3, md: 2, sm: 1 },
      autoplay: true,
      autoplaySpeed: 4500
    });
  }
  
  // Testimonials slider (on Home Page)
  if (document.querySelector('#reviews-slider')) {
    new CustomSlider('#reviews-slider', {
      itemsPerScreen: { xl: 3, lg: 2, md: 1, sm: 1 },
      autoplay: true,
      autoplaySpeed: 5000
    });
  }
  
  initBrandCarousel();
});

// Export slider class
window.CustomSlider = CustomSlider;
