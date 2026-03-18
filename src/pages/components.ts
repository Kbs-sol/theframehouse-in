// ── Shared UI Components ──
import { CATEGORIES, SITE_CONFIG } from '../constants'

export const navbar = () => `
<!-- Announcement Bar -->
<div class="bg-frame-accent text-frame-bg text-center py-2 text-[10px] sm:text-xs font-heading font-black tracking-[0.2em] uppercase overflow-hidden" id="announcementBar">
  <div class="marquee-track flex gap-12 whitespace-nowrap">
    <span>Free Shipping on Orders Above ${SITE_CONFIG.currencySymbol} ${SITE_CONFIG.freeShippingThreshold}</span>
    <span>•</span>
    <span>Premium Handcrafted Quality</span>
    <span>•</span>
    <span>COD Available Nationwide</span>
    <span>•</span>
    <span>Limited Edition Frames Selling Fast</span>
    <span>•</span>
    <!-- Duplicate for loop to ensure seamless transition -->
    <span>Free Shipping on Orders Above Rs. 999</span>
    <span>•</span>
    <span>Premium Handcrafted Quality</span>
    <span>•</span>
    <span>COD Available Nationwide</span>
    <span>•</span>
    <span>Limited Edition Frames Selling Fast</span>
  </div>
</div>

<!-- Navigation -->
<nav class="sticky top-0 z-50 bg-frame-bg/95 backdrop-blur-md border-b border-frame-border" id="mainNav">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 lg:h-20">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-3 navigate" data-page="/">
        <span class="text-2xl">🖼</span>
        <div>
          <span class="font-display text-xl font-bold text-frame-text tracking-tight">FRAME</span>
          <span class="font-display text-xl font-bold text-frame-accent tracking-tight">STORE</span>
          <div class="text-[9px] font-mono text-frame-muted tracking-[0.3em] uppercase -mt-1">Premium Photo Frames</div>
        </div>
      </a>

      <!-- Desktop Menu -->
      <div class="hidden lg:flex items-center gap-8">
        <a href="/shop" class="navigate font-heading text-sm font-medium text-frame-muted hover:text-frame-text transition-colors" data-page="/shop">Shop All</a>
        <div class="relative group">
          <button class="font-heading text-sm font-medium text-frame-muted hover:text-frame-text transition-colors flex items-center gap-1">
            Categories <i class="fas fa-chevron-down text-[10px] transition-transform group-hover:rotate-180"></i>
          </button>
          <div class="absolute top-full left-0 mt-2 w-56 bg-frame-surface border border-frame-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
            ${CATEGORIES.map(cat => `
            <a href="/shop/${cat.slug}" class="navigate block px-4 py-2.5 text-sm text-frame-muted hover:text-frame-text hover:bg-frame-surface-2 transition-colors">${cat.name}</a>`).join('')}
          </div>
        </div>
        <a href="/customise" class="navigate font-heading text-sm font-medium text-frame-accent hover:text-frame-accent-light transition-colors" data-page="/customise">Custom Frames</a>
        <a href="/blog" class="navigate font-heading text-sm font-medium text-frame-muted hover:text-frame-text transition-colors" data-page="/blog">Blog</a>
        <a href="/about" class="navigate font-heading text-sm font-medium text-frame-muted hover:text-frame-text transition-colors" data-page="/about">About</a>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-4">
        <button class="text-frame-muted hover:text-frame-text transition-colors" onclick="toggleSearch()">
          <i class="fas fa-search text-lg"></i>
        </button>
        <a href="/account" class="navigate text-frame-muted hover:text-frame-text transition-colors">
          <i class="fas fa-user text-lg"></i>
        </a>
        <button class="text-frame-muted hover:text-frame-text transition-colors relative" onclick="toggleWishlist()">
          <i class="fas fa-heart text-lg"></i>
          <span class="absolute -top-1 -right-1 bg-frame-accent text-frame-bg text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center wishlist-count hidden">0</span>
        </button>
        <a href="/cart" class="navigate text-frame-muted hover:text-frame-text transition-colors relative">
          <i class="fas fa-shopping-bag text-lg"></i>
          <span class="absolute -top-1 -right-1 bg-frame-accent text-frame-bg text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center cart-count hidden">0</span>
        </a>
        <!-- Mobile Menu Toggle -->
        <button class="lg:hidden text-frame-muted hover:text-frame-text" onclick="toggleMobileMenu()">
          <i class="fas fa-bars text-xl"></i>
        </button>
      </div>
    </div>
  </div>

  <!-- Search Overlay -->
  <div class="hidden" id="searchOverlay">
    <div class="absolute inset-x-0 top-full bg-frame-surface border-b border-frame-border p-4">
      <div class="max-w-2xl mx-auto relative">
        <input type="text" placeholder="Search frames, styles, sizes..." 
          class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-4 py-3 text-frame-text font-body text-sm placeholder-frame-muted"
          id="searchInput" autofocus>
        <i class="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-frame-muted"></i>
      </div>
    </div>
  </div>

  <!-- Mobile Menu -->
  <div class="hidden lg:hidden" id="mobileMenu">
    <div class="bg-frame-surface border-t border-frame-border px-4 py-6 space-y-4">
      <a href="/shop" class="navigate block font-heading text-base text-frame-text py-2">Shop All</a>
      <a href="/shop/classic" class="navigate block font-heading text-sm text-frame-muted py-1 pl-4">Classic Wooden</a>
      <a href="/shop/modern" class="navigate block font-heading text-sm text-frame-muted py-1 pl-4">Modern Minimal</a>
      <a href="/shop/vintage" class="navigate block font-heading text-sm text-frame-muted py-1 pl-4">Vintage Collection</a>
      <a href="/shop/gallery" class="navigate block font-heading text-sm text-frame-muted py-1 pl-4">Gallery Walls</a>
      <a href="/customise" class="navigate block font-heading text-base text-frame-accent py-2">Custom Frames</a>
      <a href="/blog" class="navigate block font-heading text-base text-frame-text py-2">Blog</a>
      <a href="/about" class="navigate block font-heading text-base text-frame-text py-2">About</a>
      <a href="/contact" class="navigate block font-heading text-base text-frame-text py-2">Contact</a>
      <a href="/track-order" class="navigate block font-heading text-base text-frame-text py-2">Track Order</a>
      <hr class="border-frame-border">
      <a href="/account" class="navigate block font-heading text-base text-frame-text py-2"><i class="fas fa-user mr-2"></i>My Account</a>
    </div>
  </div>
</nav>
`

export const footer = () => `
<!-- Footer -->
<footer class="bg-frame-surface border-t border-frame-border mt-20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <!-- Brand -->
      <div>
        <div class="flex items-center gap-3 mb-4">
          <span class="text-2xl">🖼</span>
          <div>
            <span class="font-display text-xl font-bold text-frame-text">FRAME</span>
            <span class="font-display text-xl font-bold text-frame-accent">STORE</span>
          </div>
        </div>
        <p class="text-frame-muted text-sm leading-relaxed mb-6">
          Premium handcrafted photo frames that transform your cherished memories into timeless art pieces.
        </p>
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 rounded-full bg-frame-surface-2 flex items-center justify-center text-frame-muted hover:text-frame-accent hover:bg-frame-accent/10 transition-all">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-frame-surface-2 flex items-center justify-center text-frame-muted hover:text-frame-accent hover:bg-frame-accent/10 transition-all">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-frame-surface-2 flex items-center justify-center text-frame-muted hover:text-frame-accent hover:bg-frame-accent/10 transition-all">
            <i class="fab fa-pinterest-p"></i>
          </a>
          <a href="#" class="w-10 h-10 rounded-full bg-frame-surface-2 flex items-center justify-center text-frame-muted hover:text-frame-accent hover:bg-frame-accent/10 transition-all">
            <i class="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>

      <!-- Shop -->
      <div>
        <h4 class="font-heading font-semibold text-frame-text mb-4 text-sm uppercase tracking-wider">Shop</h4>
        <ul class="space-y-3">
          <li><a href="/shop" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">All Frames</a></li>
          <li><a href="/shop/classic" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Classic Wooden</a></li>
          <li><a href="/shop/modern" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Modern Minimal</a></li>
          <li><a href="/shop/vintage" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Vintage Collection</a></li>
          <li><a href="/shop/gallery" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Gallery Walls</a></li>
          <li><a href="/customise" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Custom Frames</a></li>
        </ul>
      </div>

      <!-- Help -->
      <div>
        <h4 class="font-heading font-semibold text-frame-text mb-4 text-sm uppercase tracking-wider">Help</h4>
        <ul class="space-y-3">
          <li><a href="/track-order" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Track Order</a></li>
          <li><a href="/contact" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">Contact Us</a></li>
          <li><a href="/about" class="navigate text-frame-muted text-sm hover:text-frame-accent transition-colors">About Us</a></li>
          <li><a href="#" class="text-frame-muted text-sm hover:text-frame-accent transition-colors">Shipping Policy</a></li>
          <li>
            <div class="text-frame-muted text-[11px] leading-tight mb-1">
              <span class="text-frame-accent font-bold">Policy:</span> Custom builds are non-returnable. Exchanges only for defects with an unboxing video.
            </div>
            <a href="#" class="navigate text-frame-text text-sm font-bold hover:text-frame-accent transition-colors">Returns & Exchanges</a>
          </li>
          <li><a href="#" class="text-frame-muted text-sm hover:text-frame-accent transition-colors">FAQs</a></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div>
        <h4 class="font-heading font-semibold text-frame-text mb-4 text-sm uppercase tracking-wider">Stay Updated</h4>
        <p class="text-frame-muted text-sm mb-4">Get 10% off your first order + exclusive design tips.</p>
        <form class="space-y-3" onsubmit="return handleFooterNewsletter(event)">
          <input type="email" placeholder="your@email.com" required
            class="w-full bg-frame-surface-2 border border-frame-border rounded-lg px-4 py-2.5 text-sm text-frame-text placeholder-frame-muted">
          <button type="submit" class="w-full btn-magnetic bg-frame-accent text-frame-bg font-heading font-semibold text-sm py-2.5 rounded-lg hover:bg-frame-accent-light transition-colors">
            Subscribe
          </button>
        </form>
        <div class="mt-6 flex items-center gap-3 text-frame-muted text-xs">
          <i class="fas fa-lock"></i>
          <span>Secure payments via Cashfree</span>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-xs text-frame-muted bg-frame-surface-2 px-2 py-1 rounded">UPI</span>
          <span class="text-xs text-frame-muted bg-frame-surface-2 px-2 py-1 rounded">Cards</span>
          <span class="text-xs text-frame-muted bg-frame-surface-2 px-2 py-1 rounded">Net Banking</span>
          <span class="text-xs text-frame-muted bg-frame-surface-2 px-2 py-1 rounded">COD</span>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-frame-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-frame-muted text-xs">&copy; 2026 Frame Store. All rights reserved. Handcrafted with <span class="text-frame-accent">&hearts;</span> in India.</p>
      <div class="flex gap-6 text-xs text-frame-muted">
        <a href="#" class="hover:text-frame-accent transition-colors">Privacy Policy</a>
        <a href="#" class="hover:text-frame-accent transition-colors">Terms of Service</a>
        <a href="#" class="hover:text-frame-accent transition-colors">Sitemap</a>
      </div>
    </div>
  </div>
</footer>
`
