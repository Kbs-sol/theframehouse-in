import { PageContent } from './renderer'
import { navbar, footer } from './components'

export function shopPage(category?: string): PageContent {
  const categoryTitle = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All'
  
  let seoDesc = 'Discover our curated collection of premium photo frames. Handcrafted elegance for every memory.'
  let seoKeywords = 'photo frames, premium frames, home decor, india'

  if (category === 'supercars') {
    seoDesc = 'Level up your room with our Hypercar & Supercar photo frames. Featuring Lamborghini, Ferrari, JDM, and F1 art for the ultimate car enthusiast.'
    seoKeywords = 'lamborghini frames, supercar wall art, hypercar posters, jdm car frames, f1 art, car decor gen z, luxury auto frames'
  } else if (category === 'divine') {
    seoDesc = 'Bring peace and spirituality to your home with our Divine Photo Frames. Featuring Lord Krishna, Ganesha, Shiva, and sacred Puranic art.'
    seoKeywords = 'radha krishna frames, hindu god photo frames, spiritual home decor, vedic art, shiva wall art, ganeshji frame, purana stories'
  }

  return {
    title: `Shop ${categoryTitle} Frames`,
    description: seoDesc,
    keywords: seoKeywords,
    content: `
${navbar()}

<!-- Shop Hero -->
<section class="pt-8 pb-12 px-4">
  <div class="max-w-7xl mx-auto">
    <div class="flex items-center gap-2 text-xs text-frame-muted font-mono mb-4">
      <a href="/" class="navigate hover:text-frame-accent">Home</a>
      <i class="fas fa-chevron-right text-[8px]"></i>
      <span class="text-frame-text">Shop${category ? ` / ${categoryTitle}` : ''}</span>
    </div>
    <h1 class="font-display text-4xl sm:text-5xl font-black">${category ? categoryTitle + ' Frames' : 'All Frames'}</h1>
    <p class="text-frame-muted text-lg mt-2">${category === 'supercars' ? 'High-performance art for high-performance rooms.' : category === 'divine' ? 'Sacred art to elevate your spiritual space.' : 'Discover our curated collection of premium photo frames'}</p>
  </div>
</section>

<!-- Shop Content -->
<section class="px-4 pb-24">
  <div class="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

    <!-- Filters Sidebar -->
    <aside class="w-full lg:w-64 flex-shrink-0">
      <div class="lg:sticky lg:top-24 space-y-6">
        <!-- Mobile filter toggle -->
        <button class="lg:hidden w-full flex items-center justify-between bg-frame-surface border border-frame-border rounded-lg px-4 py-3" onclick="document.getElementById('filterPanel').classList.toggle('hidden')">
          <span class="font-heading text-sm font-semibold">Filters</span>
          <i class="fas fa-sliders-h text-frame-accent"></i>
        </button>

        <div id="filterPanel" class="hidden lg:block space-y-6">
          <!-- Categories -->
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Category</h3>
            <div class="space-y-2" id="categoryFilters">
              ${['All|all', 'Supercars|supercars', 'Divine Deities|divine', 'Classic Wooden|classic', 'Modern Minimal|modern', 'Vintage|vintage', 'Gallery Walls|gallery', 'Collage|collage', 'Floating|floating'].map(c => {
                const [name, slug] = c.split('|')
                const isActive = (slug === 'all' && !category) || slug === category
                return `
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="category" value="${slug}" ${isActive ? 'checked' : ''} 
                  class="w-4 h-4 accent-[#C8A96E]" onchange="filterByCategory('${slug}')">
                <span class="text-sm ${isActive ? 'text-frame-accent font-semibold' : 'text-frame-muted group-hover:text-frame-text'} transition-colors">${name}</span>
              </label>`
              }).join('')}
            </div>
          </div>

          <!-- Price Range -->
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Price Range</h3>
            <div class="space-y-2">
              ${['Under Rs. 500|0-500', 'Rs. 500 - Rs. 1000|500-1000', 'Rs. 1000 - Rs. 2000|1000-2000', 'Above Rs. 2000|2000-99999'].map(p => {
                const [label, range] = p.split('|')
                return `
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" value="${range}" class="w-4 h-4 accent-[#C8A96E] price-filter" onchange="applyFilters()">
                <span class="text-sm text-frame-muted group-hover:text-frame-text transition-colors">${label}</span>
              </label>`
              }).join('')}
            </div>
          </div>

          <!-- Size -->
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Size</h3>
            <div class="flex flex-wrap gap-2">
              ${['4x6', '5x7', '6x8', '8x10', '8x12', '10x14', '12x16', 'A4', 'A3'].map(size => `
              <button class="px-3 py-1.5 text-xs font-mono border border-frame-border rounded-lg text-frame-muted hover:border-frame-accent hover:text-frame-accent transition-colors size-filter" data-size="${size}" onclick="toggleSizeFilter(this)">${size}</button>
              `).join('')}
            </div>
          </div>

          <!-- Frame Style -->
          <div class="bg-frame-surface border border-frame-border rounded-xl p-5">
            <h3 class="font-heading text-sm font-semibold text-frame-text mb-4">Frame Style</h3>
            <div class="space-y-2">
              ${['Wood', 'Metal', 'Acrylic', 'Bamboo', 'MDF'].map(style => `
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" value="${style.toLowerCase()}" class="w-4 h-4 accent-[#C8A96E] style-filter" onchange="applyFilters()">
                <span class="text-sm text-frame-muted group-hover:text-frame-text transition-colors">${style}</span>
              </label>`).join('')}
            </div>
          </div>

          <button class="w-full text-sm text-frame-accent font-heading font-semibold py-2 hover:text-frame-accent-light transition-colors" onclick="clearAllFilters()">
            <i class="fas fa-times mr-1"></i> Clear All Filters
          </button>
        </div>
      </div>
    </aside>

    <!-- Product Grid -->
    <div class="flex-1">
      <!-- Sort & Count -->
      <div class="flex items-center justify-between mb-6">
        <span class="text-sm text-frame-muted font-mono" id="productCount">Loading products...</span>
        <select class="bg-frame-surface border border-frame-border rounded-lg px-3 py-2 text-sm text-frame-muted font-body" onchange="sortProducts(this.value)" id="sortSelect">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6" id="productGrid">
        ${Array.from({length: 12}, (_, i) => {
          const names = ['Rosewood Classic', 'Nordic White', 'Brass Vintage', 'Shadow Box', 'Walnut Prime', 'Ivory Minimal', 'Bamboo Zen', 'Metro Black', 'Copper Edge', 'Oak Natural', 'Silver Modern', 'Mahogany Royal']
          const prices = [799, 599, 1299, 899, 649, 449, 999, 549, 1099, 749, 899, 1599]
          const cats = ['classic', 'modern', 'vintage', 'modern', 'classic', 'modern', 'floating', 'modern', 'vintage', 'classic', 'modern', 'classic']
          const sale = i % 3 === 0
          const scarcity = (i + 1) % 5 === 0
          return `
        <div class="product-card group cursor-pointer" data-category="${cats[i]}" data-price="${prices[i]}" data-name="${names[i]}" onclick="navigateTo('/product/${names[i].toLowerCase().replace(/ /g, '-')}')">
          <div class="relative aspect-[3/4] bg-frame-surface border border-frame-border rounded-xl overflow-hidden">
            <div class="absolute inset-0 flex items-center justify-center product-image transition-transform duration-500">
              <div class="w-24 h-32 sm:w-32 sm:h-44 bg-frame-surface-2 border-4 border-frame-border rounded flex items-center justify-center">
                <i class="fas fa-image text-2xl sm:text-3xl text-frame-border"></i>
              </div>
            </div>
            ${sale ? '<span class="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded z-10">SALE</span>' : ''}
            ${scarcity ? '<div class="absolute top-2 left-2 z-10"><span class="badge-urgency">ONLY 3 LEFT</span></div>' : ''}
            <div class="absolute top-2 right-2">
              <button class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-frame-bg/50 flex items-center justify-center text-frame-muted hover:text-red-400 transition-colors" onclick="event.stopPropagation(); toggleWishlistItem('product-${i+1}')">
                <i class="far fa-heart text-xs sm:text-sm"></i>
              </button>
            </div>
            <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-frame-bg">
              <button class="quick-add w-full bg-frame-accent text-frame-bg text-[10px] sm:text-xs font-heading font-bold py-2 rounded-lg hover:bg-frame-accent-light transition-colors" onclick="event.stopPropagation(); addToCart('product-${i+1}')">
                Add to Cart
              </button>
            </div>
          </div>
            <h3 class="font-heading text-xs sm:text-sm font-semibold text-frame-text truncate">${names[i]}</h3>
            <div class="flex items-center gap-2 mt-1">
              <span class="font-mono text-xs sm:text-sm font-bold text-frame-accent">Rs. ${sale ? Math.round(prices[i] * 0.8) : prices[i]}</span>
              ${sale ? `<span class="font-mono text-[10px] sm:text-xs text-frame-muted line-through">Rs. ${prices[i]}</span>` : ''}
            </div>
            <div class="flex items-center gap-1 mt-1">
              ${Array.from({length: 5}, (_, s) => `<i class="fas fa-star text-[8px] sm:text-[10px] ${s < 4 + (i % 2) ? 'text-frame-accent' : 'text-frame-border'}"></i>`).join('')}
              <span class="text-[9px] sm:text-[10px] text-frame-muted ml-1">(${8 + i * 4})</span>
            </div>
          </div>
        </div>`
        }).join('')}
      </div>

      <!-- Load More -->
      <div class="text-center mt-12">
        <button class="btn-magnetic border-2 border-frame-border text-frame-muted font-heading font-semibold text-sm px-8 py-3 rounded-lg hover:border-frame-accent hover:text-frame-accent transition-colors" onclick="loadMoreProducts()">
          Load More Products <i class="fas fa-chevron-down ml-2"></i>
        </button>
      </div>
    </div>
  </div>
</section>

${footer()}
`
  }
}
