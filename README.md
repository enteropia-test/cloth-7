# AURA - Luxury Modern Fashion & Clothing Website

A world-class e-commerce fashion website showcase inspired by elite global fashion labels (Zara, COS, Dior, Gucci, Calvin Klein). Built entirely from scratch using only pure semantic HTML5, modern CSS3, and Vanilla ES6+ Javascript.

## Features

- **Global Interactivity**: Premium loading animations, custom cursor trackers, dark/light theme triggers, scroll progress lines.
- **Dynamic Catalog Engines**: Fully custom filters sidebar (interactive price ranges, checkboxes, color bubbles, size buttons), multi-option sorting drop-downs, pagination mechanics, keyword search bars, and grid/list layout selectors.
- **Interactive Details**: Multi-image product thumbnail swappers, high-precision mouse zoom, lightbox views, spec sheet tabs, and history-based recently viewed panels.
- **Cart & Checkout Logic**: Local storage-backed cart drawer updates, automatic discount calculations, coupon code checks (`LUXURY20`, `GOLD50`), shipping flat-rates ($15, free over $300), and a multi-step checkout wizard.
- **Responsive Systems**: CSS variables and media query structures designed to adapt to Mobile, Tablet, Laptop, and Desktop screens.

## Project Structure

```
d:/Devprasad\app\cloth-7/
├── index.html          # Homepage with all editorial sections
├── shop.html           # Advanced catalog browser
├── product.html        # Detailed item config and zoom
├── cart.html           # Cart totals and coupons
├── checkout.html       # Secure wizard steps
├── wishlist.html       # Saved favorites grid
├── about.html          # Magazine-style corporate story
├── blog.html           # Lifestyle editorial columns
├── contact.html        # Inquiry forms with validations
├── login.html          # minimal account portals
├── register.html
├── account.html        # User order histories
├── order-tracking.html # Status progress timelines
├── faq.html            # Accordion answers
├── css/
│   ├── style.css       # Core components and header/footer
│   ├── animations.css  # reveals, tilt 3D, particle flies
│   ├── shop.css        # Catalog filters and pagination
│   ├── product.css     # Gallery and sticky buy bars
│   └── responsive.css  # Adaptive queries
├── js/
│   ├── main.js         # loader, cursors, dark-mode, toasts
│   ├── shop.js         # product database, cards renderer, quick-view
│   ├── cart.js         # localStorage operations and checkout calculations
│   ├── wishlist.js     # favorites managers
│   ├── slider.js       # touch slider and brand carousels
│   ├── gallery.js      # zoom and lightbox handlers
│   └── animations.js   # scroll reveals and 3D tilts
└── assets/
    └── images/
        ├── hero/
        │   └── hero_model.png
        └── collections/
            └── lookbook_cover.png
```

## Running Locally

1. Clone or download the workspace directory.
2. Spin up a local static server to prevent CORS issues with relative paths or templates. For example, using Python:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your web browser.
