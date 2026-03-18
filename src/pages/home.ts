import { PageContent } from './renderer'
import { navbar, footer } from './components'
import { CATEGORIES, TRUST_MARKERS, SITE_CONFIG } from '../constants'

export function homePage(): PageContent {
  return {
    title: 'Custom Photo Frames Online — Handmade Quality | The Frame House',
    description: 'Shop premium handcrafted photo frames, gallery wall kits, and custom frames online in India. Transform your special moments into timeless art pieces today.',
    keywords: 'custom photo frames online, handmade frames india, gallery wall kits, premium picture frames, supercar wall art, divine deity frames',
    content: `
${navbar()}

<!-- ══════ SECTION 1: HERO ══════ -->
<section class="relative min-h-screen flex items-center overflow-hidden" id="heroSection">
  <div class="absolute inset-0 bg-gradient-to-br from-frame-bg via-frame-surface to-frame-bg"></div>
  <div class="absolute inset-0 opacity-10">
    <div class="absolute top-20 right-20 w-96 h-96 rounded-full bg-frame-accent blur-[150px]"></div>
    <div class="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-frame-accent blur-[120px]"></div>
  </div>
  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
    <div class="space-y-8">
      <div class="inline-flex items-center gap-2 bg-frame-surface border border-frame-border rounded-full px-4 py-1.5">
        <span class="w-2 h-2 rounded-full bg-frame-accent animate-pulse"></span>
        <span class="font-mono text-xs text-frame-accent uppercase tracking-wider">New Collection 2026</span>
      </div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight reveal-text">
        Frame Your<br>
        <span class="text-frame-accent">Memories</span><br>
        Online
      </h1>
      <p class="text-frame-muted text-lg sm:text-xl max-w-lg font-body leading-relaxed reveal-text">
        Premium handcrafted photo frames. Each piece is a masterwork of design, elevating your moments into timeless elegance.
      </p>
      <div class="flex flex-wrap gap-4 reveal-text">
        <a href="/shop" class="navigate btn-magnetic inline-flex items-center gap-3 bg-frame-accent text-frame-bg font-heading font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-frame-accent-light transition-all">
          Shop Collection <i class="fas fa-arrow-right"></i>
        </a>
        <a href="/customise" class="navigate btn-magnetic inline-flex items-center gap-3 border-2 border-frame-accent text-frame-accent font-heading font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-frame-accent hover:text-frame-bg transition-all">
          Custom Frame <i class="fas fa-palette"></i>
        </a>
      </div>
      <div class="flex items-center gap-8 pt-4 reveal-text">
        <div>
          <span class="font-display text-3xl font-bold text-frame-text">${TRUST_MARKERS.happyCustomers}</span>
          <p class="text-frame-muted text-xs font-mono mt-1">Happy Customers</p>
        </div>
        <div class="w-px h-10 bg-frame-border"></div>
        <div>
          <span class="font-display text-3xl font-bold text-frame-text">${TRUST_MARKERS.frameStyles}</span>
          <p class="text-frame-muted text-xs font-mono mt-1">Frame Styles</p>
        </div>
        <div class="w-px h-10 bg-frame-border"></div>
        <div>
          <span class="font-display text-3xl font-bold text-frame-text">${TRUST_MARKERS.rating}</span>
          <p class="text-frame-muted text-xs font-mono mt-1">
            <i class="fas fa-star text-frame-accent text-[10px]"></i> Average Rating
          </p>
        </div>
      </div>
    </div>
    <div class="relative hidden lg:block">
      <div class="relative w-full aspect-[4/5] bg-frame-surface border-8 border-frame-surface-2 rounded-lg shadow-2xl overflow-hidden" id="heroFrame">
        <div class="absolute inset-0 shimmer"></div>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center p-8">
            <i class="fas fa-image text-6xl text-frame-border mb-4"></i>
            <p class="text-frame-muted text-sm font-mono">Your Photo Here</p>
          </div>
        </div>
        <div class="absolute inset-0 border-[12px] border-frame-accent/20 rounded pointer-events-none"></div>
      </div>
      <div class="absolute -bottom-6 -right-6 bg-frame-accent text-frame-bg px-6 py-3 rounded-lg shadow-lg">
        <span class="font-mono text-sm font-bold">From Rs. 299</span>
      </div>
      <div class="absolute -top-4 -left-4 bg-frame-surface border border-frame-border px-4 py-2 rounded-lg">
        <div class="flex items-center gap-2">
          <i class="fas fa-truck text-frame-accent text-xs"></i>
          <span class="text-xs text-frame-muted font-mono">Free Shipping</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════ SECTION 2: CATEGORY SHOWCASE ══════ -->
<section class="py-24 px-4" id="categorySection">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16 reveal-text">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Collections</span>
      <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-black mt-3 tracking-tight">Shop By Style</h2>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4" id="categoryGrid">
      ${CATEGORIES.map(cat => `
      <a href="/shop/${cat.slug}" class="navigate group relative aspect-square bg-frame-surface border border-frame-border rounded-xl overflow-hidden hover:border-frame-accent/50 transition-all duration-300">
        <div class="absolute inset-0 bg-gradient-to-t from-frame-bg/90 to-transparent"></div>
        <div class="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <div class="w-14 h-14 rounded-full bg-frame-accent/10 flex items-center justify-center mb-3 group-hover:bg-frame-accent/20 transition-colors">
            <i class="${cat.icon} text-frame-accent text-xl"></i>
          </div>
          <h3 class="font-heading font-semibold text-sm text-frame-text">${cat.name}</h3>
          <span class="text-[10px] font-mono text-frame-muted mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Explore →</span>
        </div>
      </a>`).join('')}
    </div>
  </div>
</section>

<!-- ══════ SECTION 3: BEST SELLERS MARQUEE ══════ -->
<section class="py-16 border-y border-frame-border overflow-hidden" id="bestSellersSection">
  <div class="text-center mb-12 reveal-text">
    <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Trending Now</span>
    <h2 class="font-display text-4xl sm:text-5xl font-black mt-3">Best Sellers</h2>
  </div>
  <div class="relative overflow-hidden">
    <div class="marquee-track gap-6" id="bestSellersMarquee">
      ${Array.from({length: 8}, (_, i) => `
      <div class="flex-shrink-0 w-72 product-card group cursor-pointer" onclick="navigateTo('/product/best-seller-${i+1}')">
        <div class="relative aspect-[3/4] bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-40 h-52 bg-frame-surface-2 border-4 border-frame-border rounded flex items-center justify-center product-image transition-transform duration-500">
              <i class="fas fa-image text-3xl text-frame-border"></i>
            </div>
          </div>
          ${i < 2 ? '<span class="absolute top-3 left-3 bg-frame-accent text-frame-bg text-[10px] font-mono font-bold px-2 py-1 rounded">BESTSELLER</span>' : ''}
          <div class="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-frame-bg">
            <button class="quick-add w-full bg-frame-accent text-frame-bg text-xs font-heading font-bold py-2 rounded-lg hover:bg-frame-accent-light transition-colors">
              Quick Add <i class="fas fa-plus ml-1"></i>
            </button>
          </div>
        </div>
        <div class="mt-3 px-1">
          <h3 class="font-heading text-sm font-semibold text-frame-text truncate">Premium Frame #${i+1}</h3>
          <div class="flex items-center gap-2 mt-1">
            <span class="font-mono text-sm font-bold text-frame-accent">Rs. ${499 + i * 100}</span>
            <span class="font-mono text-xs text-frame-muted line-through">Rs. ${799 + i * 100}</span>
            <span class="text-[10px] text-green-500 font-bold">${Math.round((1 - (499 + i * 100)/(799 + i * 100)) * 100)}% OFF</span>
          </div>
          <div class="flex items-center gap-1 mt-1">
            ${Array.from({length: 5}, (_, s) => `<i class="fas fa-star text-[10px] ${s < 4 ? 'text-frame-accent' : 'text-frame-border'}"></i>`).join('')}
            <span class="text-[10px] text-frame-muted ml-1">(${12 + i * 3})</span>
          </div>
          <div class="mt-2">
            <span class="text-[10px] font-mono text-red-400 font-bold"><i class="fas fa-fire mr-1"></i>Selling Fast</span>
          </div>
        </div>
      </div>`).join('')}
      ${/* Duplicate for seamless loop */ Array.from({length: 8}, (_, i) => `
      <div class="flex-shrink-0 w-72 product-card group cursor-pointer" onclick="navigateTo('/product/best-seller-${i+1}')">
        <div class="relative aspect-[3/4] bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-40 h-52 bg-frame-surface-2 border-4 border-frame-border rounded flex items-center justify-center product-image transition-transform duration-500">
              <i class="fas fa-image text-3xl text-frame-border"></i>
            </div>
          </div>
          <div class="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-frame-bg">
            <button class="quick-add w-full bg-frame-accent text-frame-bg text-xs font-heading font-bold py-2 rounded-lg">Quick Add</button>
          </div>
        </div>
        <div class="mt-3 px-1">
          <h3 class="font-heading text-sm font-semibold text-frame-text truncate">Premium Frame #${i+1}</h3>
          <span class="font-mono text-sm font-bold text-frame-accent">Rs. ${499 + i * 100}</span>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>

<!-- ══════ SECTION 4: CUSTOMISATION USP BANNER ══════ -->
<section class="py-24 px-4 relative overflow-hidden" id="customiseSection">
  <div class="absolute inset-0 bg-gradient-to-r from-frame-accent/5 to-transparent"></div>
  <div class="max-w-7xl mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
    <div class="space-y-6 reveal-text">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Made For You</span>
      <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
        Custom Frames<br><span class="text-frame-accent">Handcrafted</span> for You
      </h2>
      <p class="text-frame-muted text-lg leading-relaxed max-w-lg">
        Upload your photo, choose a frame style and size, preview it live, and order — all in 4 simple steps. Every custom frame is handcrafted with surgical precision.
      </p>
      <div class="grid grid-cols-2 gap-4 py-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-upload text-frame-accent"></i>
          </div>
          <div>
            <h4 class="font-heading text-sm font-semibold text-frame-text">Upload Photo</h4>
            <p class="text-xs text-frame-muted mt-0.5">JPG, PNG, WebP up to 10MB</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-palette text-frame-accent"></i>
          </div>
          <div>
            <h4 class="font-heading text-sm font-semibold text-frame-text">Choose Style</h4>
            <p class="text-xs text-frame-muted mt-0.5">20+ frame styles available</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-eye text-frame-accent"></i>
          </div>
          <div>
            <h4 class="font-heading text-sm font-semibold text-frame-text">Live Preview</h4>
            <p class="text-xs text-frame-muted mt-0.5">See before you order</p>
          </div>
        </div>
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-lg bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-truck text-frame-accent"></i>
          </div>
          <div>
            <h4 class="font-heading text-sm font-semibold text-frame-text">Free Delivery</h4>
            <p class="text-xs text-frame-muted mt-0.5">On orders above Rs. 999</p>
          </div>
        </div>
      </div>
      <a href="/customise" class="navigate btn-magnetic inline-flex items-center gap-3 bg-frame-accent text-frame-bg font-heading font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg">
        Start Customising <i class="fas fa-arrow-right"></i>
      </a>
    </div>
    <div class="relative hidden lg:block">
      <div class="relative w-full aspect-square bg-frame-surface border border-frame-border rounded-2xl overflow-hidden p-8">
        <div class="grid grid-cols-2 gap-4 h-full">
          <div class="bg-frame-surface-2 rounded-lg border-4 border-frame-accent/30 flex items-center justify-center">
            <i class="fas fa-image text-4xl text-frame-accent/30"></i>
          </div>
          <div class="bg-frame-surface-2 rounded-lg border-4 border-frame-border flex items-center justify-center">
            <i class="fas fa-image text-4xl text-frame-border"></i>
          </div>
          <div class="bg-frame-surface-2 rounded-lg border-4 border-frame-border flex items-center justify-center">
            <i class="fas fa-image text-4xl text-frame-border"></i>
          </div>
          <div class="bg-frame-surface-2 rounded-lg border-4 border-frame-accent/30 flex items-center justify-center">
            <i class="fas fa-image text-4xl text-frame-accent/30"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════ SECTION 5: FEATURED COLLECTION ══════ -->
<section class="py-24 px-4" id="featuredSection">
  <div class="max-w-7xl mx-auto">
    <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12">
      <div class="reveal-text">
        <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Curated</span>
        <h2 class="font-display text-4xl sm:text-5xl font-black mt-3">Featured Collection</h2>
      </div>
      <a href="/shop" class="navigate font-heading text-sm text-frame-accent hover:text-frame-accent-light transition-colors mt-4 sm:mt-0">
        View All <i class="fas fa-arrow-right ml-1"></i>
      </a>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="featuredGrid">
      ${Array.from({length: 4}, (_, i) => {
        const names = ['Rosewood Classic', 'Nordic White', 'Brass Vintage', 'Shadow Box']
        const prices = [799, 599, 1299, 899]
        return `
      <div class="product-card group cursor-pointer" onclick="navigateTo('/product/featured-${i+1}')">
        <div class="relative aspect-[3/4] bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center product-image transition-transform duration-500">
            <div class="w-32 h-44 bg-frame-surface-2 border-4 border-frame-border rounded flex items-center justify-center">
              <i class="fas fa-image text-3xl text-frame-border"></i>
            </div>
          </div>
          <div class="absolute top-3 right-3">
            <button class="w-8 h-8 rounded-full bg-frame-bg/50 flex items-center justify-center text-frame-muted hover:text-red-400 transition-colors" onclick="event.stopPropagation(); toggleWishlistItem('featured-${i+1}')">
              <i class="far fa-heart text-sm"></i>
            </button>
          </div>
          <div class="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-frame-bg">
            <button class="quick-add w-full bg-frame-accent text-frame-bg text-xs font-heading font-bold py-2.5 rounded-lg hover:bg-frame-accent-light transition-colors" onclick="event.stopPropagation(); addToCart('featured-${i+1}')">
              Add to Cart <i class="fas fa-shopping-bag ml-1"></i>
            </button>
          </div>
        </div>
        <div class="mt-3 px-1">
          <h3 class="font-heading text-sm font-semibold text-frame-text">${names[i]}</h3>
          <div class="flex items-center gap-2 mt-1">
            <span class="font-mono text-sm font-bold text-frame-accent">Rs. ${prices[i]}</span>
          </div>
          <div class="flex items-center gap-1 mt-1">
            ${Array.from({length: 5}, (_, s) => `<i class="fas fa-star text-[10px] ${s < 5 ? 'text-frame-accent' : 'text-frame-border'}"></i>`).join('')}
            <span class="text-[10px] text-frame-muted ml-1">(${20 + i * 8})</span>
          </div>
        </div>
      </div>`
      }).join('')}
    </div>
  </div>
</section>

<!-- ══════ SECTION 6: LEAD MAGNET ══════ -->
<section class="py-24 px-4 bg-frame-surface relative overflow-hidden" id="leadMagnetSection">
  <div class="absolute top-0 right-0 w-96 h-96 bg-frame-accent/5 rounded-full blur-3xl -mr-48 -mt-24"></div>
  <div class="absolute bottom-0 left-0 w-72 h-72 bg-frame-accent/5 rounded-full blur-3xl -ml-36 -mb-18"></div>
  
  <div class="max-w-3xl mx-auto text-center relative z-10 reveal-text">
    <div class="w-16 h-16 rounded-2xl bg-frame-accent/10 flex items-center justify-center mx-auto mb-6">
      <i class="fas fa-envelope-open-text text-frame-accent text-2xl"></i>
    </div>
    <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em] font-bold">VIP Invitation</span>
    <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-black mt-3 mb-6">Get 15% Off Your First Order</h2>
    <p class="text-frame-muted text-lg mb-10 max-w-xl mx-auto leading-relaxed">
      Join <span class="text-frame-text font-bold">2,450+ happy decorators</span>. Get exclusive styling tips, early access to new collections, and a special welcome discount.
    </p>
    <form class="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-frame-bg p-2 rounded-xl border border-frame-border shadow-2xl" id="leadForm" onsubmit="return handleLeadCapture(event)">
      <input type="email" name="email" placeholder="Enter your email" required
        class="flex-1 bg-transparent border-none rounded-lg px-4 py-3 text-sm text-frame-text placeholder-frame-muted font-body focus:ring-0">
      <button type="submit" class="btn-magnetic bg-frame-accent text-frame-bg font-heading font-black text-sm uppercase px-8 py-3.5 rounded-lg hover:bg-frame-accent-light transition-all whitespace-nowrap">
        Claim 15% Discount
      </button>
    </form>
    <div class="flex items-center justify-center gap-6 mt-8">
      <p class="text-[10px] text-frame-muted flex items-center gap-2"><i class="fas fa-check text-green-500"></i> No Spam</p>
      <p class="text-[10px] text-frame-muted flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Instant Delivery</p>
      <p class="text-[10px] text-frame-muted flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Unsubscribe Anytime</p>
    </div>
  </div>
</section>

<!-- ══════ SECTION 7: SOCIAL PROOF / REVIEWS ══════ -->
<section class="py-24 px-4" id="reviewsSection">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16 reveal-text">
      <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Happy Customers</span>
      <h2 class="font-display text-4xl sm:text-5xl font-black mt-3">What They Say</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${[
        {name: 'Priya Sharma', text: 'Absolutely stunning quality! The Rosewood Classic frame makes my wedding photo look like a museum piece. Delivery was super fast.', rating: 5, city: 'Mumbai'},
        {name: 'Rahul Mehta', text: 'Ordered the Gallery Wall set — transformed our living room completely. The attention to detail in each frame is incredible.', rating: 5, city: 'Delhi'},
        {name: 'Anita Desai', text: 'The custom frame builder is so easy to use. Uploaded my son\'s painting and it looks professionally mounted. Will order again!', rating: 5, city: 'Bangalore'}
      ].map(review => `
      <div class="bg-frame-surface border border-frame-border rounded-xl p-6 hover:border-frame-accent/30 transition-colors">
        <div class="flex items-center gap-1 mb-4">
          ${Array.from({length: review.rating}, () => '<i class="fas fa-star text-frame-accent text-sm"></i>').join('')}
        </div>
        <p class="text-frame-muted text-sm leading-relaxed mb-6">"${review.text}"</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-frame-accent/10 flex items-center justify-center">
            <span class="font-heading font-bold text-frame-accent text-sm">${review.name.charAt(0)}</span>
          </div>
          <div>
            <p class="font-heading text-sm font-semibold text-frame-text">${review.name}</p>
            <p class="text-xs text-frame-muted">${review.city} <i class="fas fa-check-circle text-green-500 ml-1"></i> Verified</p>
          </div>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>

<!-- ══════ SECTION 8: USP STRIP ══════ -->
<section class="py-12 border-y border-frame-border bg-frame-surface">
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-xl bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
        <i class="fas fa-truck text-frame-accent text-lg"></i>
      </div>
      <div>
        <h4 class="font-heading text-sm font-semibold text-frame-text">Free Shipping</h4>
        <p class="text-xs text-frame-muted">Above Rs. 999</p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-xl bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
        <i class="fas fa-hand-holding-heart text-frame-accent text-lg"></i>
      </div>
      <div>
        <h4 class="font-heading text-sm font-semibold text-frame-text">Handcrafted</h4>
        <p class="text-xs text-frame-muted">Made with love</p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-xl bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
        <i class="fas fa-undo text-frame-accent text-lg"></i>
      </div>
      <div>
        <h4 class="font-heading text-sm font-semibold text-frame-text">Easy Returns</h4>
        <p class="text-xs text-frame-muted">7-day policy</p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-xl bg-frame-accent/10 flex items-center justify-center flex-shrink-0">
        <i class="fas fa-shield-alt text-frame-accent text-lg"></i>
      </div>
      <div>
        <h4 class="font-heading text-sm font-semibold text-frame-text">Secure Checkout</h4>
        <p class="text-xs text-frame-muted">UPI, Cards, COD</p>
      </div>
    </div>
  </div>
</section>

<!-- ══════ SECTION 9: BLOG PREVIEW ══════ -->
<section class="py-24 px-4" id="blogPreviewSection">
  <div class="max-w-7xl mx-auto">
    <div class="flex items-end justify-between mb-12">
      <div class="reveal-text">
        <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">Journal</span>
        <h2 class="font-display text-4xl sm:text-5xl font-black mt-3">Frame Stories</h2>
      </div>
      <a href="/blog" class="navigate font-heading text-sm text-frame-accent">View All <i class="fas fa-arrow-right ml-1"></i></a>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${[
        {title: '10 Ways to Style a Gallery Wall', excerpt: 'Transform any blank wall into a curated masterpiece with these designer tips...', tag: 'Styling'},
        {title: 'The Art of Choosing the Right Frame', excerpt: 'Not all frames are created equal. Here is how to match your frame to your photo...', tag: 'Guide'},
        {title: 'Behind the Craft: Our Workshop', excerpt: 'Take a peek inside our workshop where every frame is handcrafted with care...', tag: 'Behind Scenes'}
      ].map((post, i) => `
      <article class="group cursor-pointer" onclick="navigateTo('/blog/post-${i+1}')">
        <div class="aspect-video bg-frame-surface border border-frame-border rounded-xl overflow-hidden mb-4">
          <div class="w-full h-full flex items-center justify-center bg-frame-surface-2 group-hover:bg-frame-surface transition-colors">
            <i class="fas fa-newspaper text-3xl text-frame-border"></i>
          </div>
        </div>
        <span class="font-mono text-[10px] text-frame-accent uppercase tracking-wider">${post.tag}</span>
        <h3 class="font-heading text-lg font-semibold text-frame-text mt-2 group-hover:text-frame-accent transition-colors">${post.title}</h3>
        <p class="text-frame-muted text-sm mt-2 line-clamp-2">${post.excerpt}</p>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- ══════ SECTION 10: INSTAGRAM / SOCIAL PROOF ══════ -->
<section class="py-16 border-t border-frame-border">
  <div class="text-center mb-8 reveal-text">
    <span class="font-mono text-xs text-frame-accent uppercase tracking-[0.3em]">#FrameStoreHome</span>
    <h2 class="font-display text-3xl font-black mt-3">Follow Us On Instagram</h2>
  </div>
  <div class="grid grid-cols-3 md:grid-cols-6 gap-1">
    ${Array.from({length: 6}, (_, i) => `
    <div class="aspect-square bg-frame-surface border border-frame-border flex items-center justify-center hover:border-frame-accent/30 transition-colors cursor-pointer group">
      <i class="fab fa-instagram text-2xl text-frame-border group-hover:text-frame-accent transition-colors"></i>
    </div>`).join('')}
  </div>
</section>

<!-- ══════ SECTION 11: CTA BANNER ══════ -->
<section class="py-24 px-4 bg-gradient-to-r from-frame-accent/10 via-frame-surface to-frame-accent/10">
  <div class="max-w-4xl mx-auto text-center reveal-text">
    <h2 class="font-display text-4xl sm:text-5xl lg:text-6xl font-black">
      Ready to Frame<br><span class="text-frame-accent">Your Story?</span>
    </h2>
    <p class="text-frame-muted text-lg mt-4 mb-8 max-w-xl mx-auto">
      Every memory deserves a beautiful frame. Start shopping or build your own custom frame today.
    </p>
    <div class="flex flex-wrap justify-center gap-4">
      <a href="/shop" class="navigate btn-magnetic bg-frame-accent text-frame-bg font-heading font-bold text-sm uppercase tracking-wider px-10 py-4 rounded-lg">
        Shop Now <i class="fas fa-arrow-right ml-2"></i>
      </a>
      <a href="/contact" class="navigate btn-magnetic border-2 border-frame-border text-frame-text font-heading font-bold text-sm uppercase tracking-wider px-10 py-4 rounded-lg hover:border-frame-accent transition-colors">
        Get in Touch
      </a>
    </div>
  </div>
</section>

${footer()}
`
  }
}
