import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function productPage(slug: string): PageContent {
  return {
    title: 'Product Details',
    content: `
${navbar()}

<section class="py-8 px-4">
  <div class="max-w-7xl mx-auto">
    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-xs text-frame-muted font-mono mb-8">
      <a href="/" class="navigate hover:text-frame-accent">Home</a>
      <i class="fas fa-chevron-right text-[8px]"></i>
      <a href="/shop" class="navigate hover:text-frame-accent">Shop</a>
      <i class="fas fa-chevron-right text-[8px]"></i>
      <span class="text-frame-text" id="pdpBreadcrumb">${slug}</span>
    </div>

    <!-- Product Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16" id="productDetail" data-slug="${slug}">
      <!-- Image Gallery -->
      <div class="space-y-4">
        <div class="relative aspect-square bg-frame-surface border border-frame-border rounded-2xl overflow-hidden" id="mainImage">
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="w-64 h-80 bg-frame-surface-2 border-8 border-frame-border rounded-lg flex items-center justify-center">
              <i class="fas fa-image text-5xl text-frame-border"></i>
            </div>
          </div>
          <button class="absolute top-4 right-4 w-10 h-10 rounded-full bg-frame-bg/70 flex items-center justify-center text-frame-muted hover:text-frame-accent transition-colors" onclick="toggleWishlistItem('${slug}')">
            <i class="far fa-heart text-lg"></i>
          </button>
          <span class="absolute top-4 left-4 bg-frame-accent text-frame-bg text-xs font-mono font-bold px-3 py-1 rounded" id="pdpBadge"></span>
        </div>
        <div class="grid grid-cols-4 gap-3">
          ${Array.from({length: 4}, (_, i) => `
          <button class="aspect-square bg-frame-surface border ${i === 0 ? 'border-frame-accent' : 'border-frame-border'} rounded-lg overflow-hidden hover:border-frame-accent/50 transition-colors" onclick="selectImage(${i})">
            <div class="w-full h-full flex items-center justify-center">
              <i class="fas fa-image text-lg text-frame-border"></i>
            </div>
          </button>`).join('')}
        </div>
      </div>

      <!-- Product Info -->
      <div class="space-y-6">
        <div>
          <span class="font-mono text-xs text-frame-accent uppercase tracking-wider" id="pdpCategory">Classic Collection</span>
          <h1 class="font-display text-3xl sm:text-4xl font-black mt-2" id="pdpTitle">Loading...</h1>
          <div class="flex items-center gap-3 mt-3">
            <div class="flex items-center gap-1" id="pdpRating">
              ${Array.from({length: 5}, (_, s) => `<i class="fas fa-star text-sm ${s < 5 ? 'text-frame-accent' : 'text-frame-border'}"></i>`).join('')}
            </div>
            <span class="text-sm text-frame-muted font-mono" id="pdpReviewCount">(42 reviews)</span>
            <span class="text-frame-border">|</span>
            <span class="text-sm text-green-500 font-mono"><i class="fas fa-check-circle mr-1"></i>In Stock</span>
          </div>
        </div>

        <!-- Price -->
        <div class="flex items-end gap-3">
          <span class="font-display text-3xl font-black text-frame-accent" id="pdpPrice">Rs. 799</span>
          <span class="font-mono text-lg text-frame-muted line-through" id="pdpOriginal">Rs. 1,199</span>
          <span class="bg-green-500/10 text-green-500 text-xs font-mono font-bold px-2 py-1 rounded" id="pdpDiscount">33% OFF</span>
        </div>
        <p class="text-xs text-frame-muted font-mono">Inclusive of all taxes. Free shipping above Rs. 999.</p>

        <!-- Size Selection -->
        <div>
          <h3 class="font-heading text-sm font-semibold text-frame-text mb-3">Select Size</h3>
          <div class="flex flex-wrap gap-2" id="sizeOptions">
            ${['4x6|299', '5x7|399', '6x8|499', '8x10|699', '8x12|799', '10x14|999', '12x16|1299'].map((s, i) => {
              const [size, price] = s.split('|')
              return `
            <button class="px-4 py-2.5 border ${i === 4 ? 'border-frame-accent bg-frame-accent/10 text-frame-accent' : 'border-frame-border text-frame-muted hover:border-frame-accent/50'} rounded-lg text-xs font-mono transition-colors" onclick="selectSize(this, '${size}', ${price})">
              ${size}<br><span class="text-[10px]">Rs. ${price}</span>
            </button>`
            }).join('')}
          </div>
        </div>

        <!-- Frame Style Swatches -->
        <div>
          <h3 class="font-heading text-sm font-semibold text-frame-text mb-3">Frame Style</h3>
          <div class="flex flex-wrap gap-3" id="styleSwatches">
            ${[
              {name: 'Natural Wood', color: '#8B6914'},
              {name: 'Dark Walnut', color: '#3E2723'},
              {name: 'Matte Black', color: '#1A1A1A'},
              {name: 'White', color: '#F5F5F5'},
              {name: 'Gold', color: '#C8A96E'},
              {name: 'Silver', color: '#A0A0A0'}
            ].map((s, i) => `
            <button class="flex flex-col items-center gap-1.5 group" onclick="selectStyle(this, '${s.name}')">
              <div class="w-10 h-10 rounded-full border-2 ${i === 0 ? 'border-frame-accent scale-110' : 'border-frame-border group-hover:border-frame-accent/50'} transition-all" style="background:${s.color}"></div>
              <span class="text-[10px] text-frame-muted group-hover:text-frame-text transition-colors">${s.name}</span>
            </button>`).join('')}
          </div>
        </div>

        <!-- Quantity + Actions -->
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center border border-frame-border rounded-lg overflow-hidden">
            <button class="w-10 h-10 flex items-center justify-center text-frame-muted hover:text-frame-text hover:bg-frame-surface transition-colors" onclick="changeQty(-1)">
              <i class="fas fa-minus text-xs"></i>
            </button>
            <input type="number" value="1" min="1" max="10" class="w-14 h-10 bg-transparent text-center text-sm font-mono text-frame-text border-x border-frame-border" id="qtyInput">
            <button class="w-10 h-10 flex items-center justify-center text-frame-muted hover:text-frame-text hover:bg-frame-surface transition-colors" onclick="changeQty(1)">
              <i class="fas fa-plus text-xs"></i>
            </button>
          </div>
          <button class="btn-magnetic flex-1 bg-frame-accent text-frame-bg font-heading font-bold text-sm py-3 rounded-lg hover:bg-frame-accent-light transition-colors" onclick="addToCartPDP()">
            <i class="fas fa-shopping-bag mr-2"></i>Add to Cart
          </button>
          <button class="btn-magnetic bg-frame-text text-frame-bg font-heading font-bold text-sm py-3 px-6 rounded-lg hover:bg-frame-muted transition-colors" onclick="buyNow()">
            Buy Now
          </button>
        </div>

        <!-- Pincode Check -->
        <div class="bg-frame-surface border border-frame-border rounded-xl p-4">
          <h4 class="font-heading text-sm font-semibold text-frame-text mb-3"><i class="fas fa-map-marker-alt text-frame-accent mr-2"></i>Check Delivery</h4>
          <div class="flex gap-2">
            <input type="text" placeholder="Enter Pincode" maxlength="6" pattern="[0-9]{6}"
              class="flex-1 bg-frame-surface-2 border border-frame-border rounded-lg px-3 py-2 text-sm font-mono text-frame-text placeholder-frame-muted" id="pincodeInput">
            <button class="bg-frame-accent/10 text-frame-accent font-heading font-semibold text-xs px-4 py-2 rounded-lg hover:bg-frame-accent/20 transition-colors" onclick="checkPincode()">
              Check
            </button>
          </div>
          <div class="mt-2 text-xs text-frame-muted hidden" id="pincodeResult"></div>
        </div>

        <!-- Accordion Details -->
        <div class="space-y-0 border border-frame-border rounded-xl overflow-hidden">
          ${[
            {title: 'Product Description', icon: 'fas fa-info-circle', content: 'Premium handcrafted photo frame made from sustainably sourced materials. Features a velvet-lined back panel with an easy-lock mechanism for quick photo changes. Suitable for wall mounting and tabletop display.'},
            {title: 'Dimensions & Weight', icon: 'fas fa-ruler', content: 'Available in multiple sizes. Frame width: 2.5cm. Depth: 1.8cm. Glass: 2mm tempered glass. Weight varies by size (approx. 400g–1.2kg).'},
            {title: 'Shipping & Returns', icon: 'fas fa-truck', content: 'Free shipping on orders above Rs. 999. Standard delivery: 5–7 business days. Express: 2–3 business days. 7-day easy return policy. COD available on eligible pincodes.'},
            {title: 'Care Instructions', icon: 'fas fa-hand-sparkles', content: 'Clean with a soft, dry cloth. Avoid direct sunlight for prolonged periods. Handle with care during photo changes. Do not use chemical cleaners on the frame surface.'}
          ].map((item, i) => `
          <div class="border-b border-frame-border last:border-b-0">
            <button class="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-frame-surface/50 transition-colors" onclick="toggleAccordion(this)">
              <span class="flex items-center gap-3">
                <i class="${item.icon} text-frame-accent text-sm"></i>
                <span class="font-heading text-sm font-semibold text-frame-text">${item.title}</span>
              </span>
              <i class="fas fa-chevron-down text-xs text-frame-muted transition-transform"></i>
            </button>
            <div class="accordion-content ${i === 0 ? 'open' : ''}">
              <div class="px-5 pb-4 text-sm text-frame-muted leading-relaxed">${item.content}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Reviews Section -->
    <div class="mt-20">
      <h2 class="font-display text-3xl font-black mb-8">Customer Reviews</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6" id="productReviews">
        ${Array.from({length: 4}, (_, i) => {
          const reviews = [
            {name: 'Sneha K.', text: 'Absolutely love this frame! The quality is outstanding and it arrived well-packaged.', rating: 5},
            {name: 'Arjun P.', text: 'Beautiful craftsmanship. Looks exactly like the photos. Highly recommend.', rating: 5},
            {name: 'Meera R.', text: 'Good frame, nice finish. Delivery took a bit longer than expected but worth the wait.', rating: 4},
            {name: 'Karan S.', text: 'Excellent build quality. My family photos look amazing in this frame. Will buy more!', rating: 5}
          ]
          const r = reviews[i]
          return `
        <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
          <div class="flex items-center gap-1 mb-2">
            ${Array.from({length: 5}, (_, s) => `<i class="fas fa-star text-xs ${s < r.rating ? 'text-frame-accent' : 'text-frame-border'}"></i>`).join('')}
          </div>
          <p class="text-sm text-frame-muted leading-relaxed mb-4">"${r.text}"</p>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-frame-accent/10 flex items-center justify-center">
                <span class="text-xs font-bold text-frame-accent">${r.name.charAt(0)}</span>
              </div>
              <span class="font-heading text-sm font-semibold text-frame-text">${r.name}</span>
            </div>
            <span class="text-[10px] text-green-500 font-mono"><i class="fas fa-check-circle mr-1"></i>Verified</span>
          </div>
        </div>`
        }).join('')}
      </div>
    </div>

    <!-- Complete The Look (Upsell) -->
    <div class="mt-20">
      <h2 class="font-display text-3xl font-black mb-8">Complete The Look</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="upsellGrid">
        ${Array.from({length: 4}, (_, i) => {
          const names = ['Matching Mini Frame', 'Wall Hook Set', 'Photo Mat Board', 'Frame Cleaning Kit']
          const prices = [299, 149, 199, 129]
          return `
        <div class="product-card group cursor-pointer" onclick="navigateTo('/product/upsell-${i+1}')">
          <div class="relative aspect-square bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
            <div class="absolute inset-0 flex items-center justify-center product-image transition-transform duration-500">
              <i class="fas fa-gift text-3xl text-frame-border"></i>
            </div>
            <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-frame-bg">
              <button class="quick-add w-full bg-frame-accent text-frame-bg text-[10px] font-heading font-bold py-2 rounded-lg" onclick="event.stopPropagation(); addToCart('upsell-${i+1}')">Add</button>
            </div>
          </div>
          <div class="mt-2 px-1">
            <h3 class="font-heading text-xs font-semibold text-frame-text">${names[i]}</h3>
            <span class="font-mono text-xs font-bold text-frame-accent">Rs. ${prices[i]}</span>
          </div>
        </div>`
        }).join('')}
      </div>
    </div>
  </div>
</section>

${footer()}
`
  }
}
